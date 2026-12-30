// node_modules/.pnpm/@vue+shared@3.5.44/node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var t = process.env.NODE_ENV === "production" ? {} : Object.freeze({}), n = process.env.NODE_ENV === "production" ? [] : Object.freeze([]), r = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), S = (e) => x(e).slice(8, -1), C = (e) => x(e) === "[object Object]", w = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, T = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ee = /* @__PURE__ */ e("bind,cloak,else-if,else,for,html,if,model,on,once,pre,show,slot,text,memo"), te = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, E = /-\w/g, D = te((e) => e.replace(E, (e) => e.slice(1).toUpperCase())), ne = /\B([A-Z])/g, O = te((e) => e.replace(ne, "-$1").toLowerCase()), k = te((e) => e.charAt(0).toUpperCase() + e.slice(1)), A = te((e) => e ? `on${k(e)}` : ""), j = (e, t) => !Object.is(e, t), re = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, M = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, N = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, ie, ae = () => ie ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function oe(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? ue(r) : oe(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var se = /;(?![^(]*\))/g, ce = /:([^]+)/, le = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function ue(e) {
	let t = {};
	return e.replace(le, (e) => e.startsWith("/*") ? "" : e).split(se).forEach((e) => {
		if (e) {
			let n = e.split(ce);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function P(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = P(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var de = "html,body,base,head,link,meta,style,title,address,article,aside,footer,header,hgroup,h1,h2,h3,h4,h5,h6,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,summary,template,blockquote,iframe,tfoot", fe = "svg,animate,animateMotion,animateTransform,circle,clipPath,color-profile,defs,desc,discard,ellipse,feBlend,feColorMatrix,feComponentTransfer,feComposite,feConvolveMatrix,feDiffuseLighting,feDisplacementMap,feDistantLight,feDropShadow,feFlood,feFuncA,feFuncB,feFuncG,feFuncR,feGaussianBlur,feImage,feMerge,feMergeNode,feMorphology,feOffset,fePointLight,feSpecularLighting,feSpotLight,feTile,feTurbulence,filter,foreignObject,g,hatch,hatchpath,image,line,linearGradient,marker,mask,mesh,meshgradient,meshpatch,meshrow,metadata,mpath,path,pattern,polygon,polyline,radialGradient,rect,set,solidcolor,stop,switch,symbol,text,textPath,title,tspan,unknown,use,view", pe = "annotation,annotation-xml,maction,maligngroup,malignmark,math,menclose,merror,mfenced,mfrac,mfraction,mglyph,mi,mlabeledtr,mlongdiv,mmultiscripts,mn,mo,mover,mpadded,mphantom,mprescripts,mroot,mrow,ms,mscarries,mscarry,msgroup,msline,mspace,msqrt,msrow,mstack,mstyle,msub,msubsup,msup,mtable,mtd,mtext,mtr,munder,munderover,none,semantics", me = /* @__PURE__ */ e(de), he = /* @__PURE__ */ e(fe), ge = /* @__PURE__ */ e(pe), _e = /* @__PURE__ */ e("itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly");
function ve(e) {
	return !!e || e === "";
}
function ye(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = Ce(e[i], t[i], n);
	return r;
}
function be(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && Ce(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function xe(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? be(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
		if (i && !a || !i && a || !Ce(e[r], t[r], n)) return !1;
	}
	return String(e) === String(t);
}
function Se(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function Ce(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? Se(e, t, n, ye) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : Se(e, t, n, xe) : String(e) === String(t))));
}
function we(e, t) {
	return e.findIndex((e) => Ce(e, t));
}
var Te = (e) => !!(e && e.__v_isRef === !0), F = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? Te(e) ? F(e.value) : JSON.stringify(e, Ee, 2) : String(e), Ee = (e, t) => Te(t) ? Ee(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[De(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => De(e)) } : _(t) ? De(t) : v(t) && !d(t) && !C(t) ? String(t) : t, De = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e;
// node_modules/.pnpm/@vue+reactivity@3.5.44/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
function Oe(e, ...t) {
	console.warn(`[Vue warn] ${e}`, ...t);
}
var ke, Ae = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && ke && (ke.active ? (this.parent = ke, this.index = (ke.scopes || (ke.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = ke;
			try {
				return ke = this, e();
			} finally {
				ke = t;
			}
		} else process.env.NODE_ENV !== "production" && this._warnOnRun && Oe("cannot run an inactive effect scope.");
	}
	on() {
		++this._on === 1 && (this.prevScope = ke, ke = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (ke === this) ke = this.prevScope;
			else {
				let e = ke;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function je() {
	return ke;
}
var I, Me = /* @__PURE__ */ new WeakSet(), Ne = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, ke && (ke.active ? ke.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Me.has(this) && (Me.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || Le(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, Xe(this), Be(this);
		let e = I, t = Ke;
		I = this, Ke = !0;
		try {
			return this.fn();
		} finally {
			process.env.NODE_ENV !== "production" && I !== this && Oe("Active effect was not restored correctly - this is likely a Vue internal bug."), Ve(this), I = e, Ke = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) We(e);
			this.deps = this.depsTail = void 0, Xe(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Me.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		He(this) && this.run();
	}
	get dirty() {
		return He(this);
	}
}, Pe = 0, Fe, Ie;
function Le(e, t = !1) {
	e.flags |= 8, t ? (e.next = Ie, Ie = e) : (e.next = Fe, Fe = e);
}
function Re() {
	Pe++;
}
function ze() {
	if (--Pe > 0) return;
	if (Ie) {
		let e = Ie;
		for (Ie = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Fe;) {
		let t = Fe;
		for (Fe = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function Be(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ve(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), We(r), Ge(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function He(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Ue(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Ue(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ze) || (e.globalVersion = Ze, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !He(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = I, r = Ke;
	I = e, Ke = !0;
	try {
		Be(e);
		let n = e.fn(e._value);
		(t.version === 0 || j(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		I = n, Ke = r, Ve(e), e.flags &= -3;
	}
}
function We(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), process.env.NODE_ENV !== "production" && n.subsHead === e && (n.subsHead = i), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) We(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Ge(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Ke = !0, qe = [];
function Je() {
	qe.push(Ke), Ke = !1;
}
function Ye() {
	let e = qe.pop();
	Ke = e === void 0 || e;
}
function Xe(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = I;
		I = void 0;
		try {
			t();
		} finally {
			I = e;
		}
	}
}
var Ze = 0, Qe = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, $e = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0, process.env.NODE_ENV !== "production" && (this.subsHead = void 0);
	}
	track(e) {
		if (!I || !Ke || I === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== I) t = this.activeLink = new Qe(I, this), I.deps ? (t.prevDep = I.depsTail, I.depsTail.nextDep = t, I.depsTail = t) : I.deps = I.depsTail = t, et(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = I.depsTail, t.nextDep = void 0, I.depsTail.nextDep = t, I.depsTail = t, I.deps === t && (I.deps = e);
		}
		return process.env.NODE_ENV !== "production" && I.onTrack && I.onTrack(s({ effect: I }, e)), t;
	}
	trigger(e) {
		this.version++, Ze++, this.notify(e);
	}
	notify(e) {
		Re();
		try {
			if (process.env.NODE_ENV !== "production") for (let t = this.subsHead; t; t = t.nextSub) t.sub.onTrigger && !(t.sub.flags & 8) && t.sub.onTrigger(s({ effect: t.sub }, e));
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			ze();
		}
	}
};
function et(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) et(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), process.env.NODE_ENV !== "production" && e.dep.subsHead === void 0 && (e.dep.subsHead = e), e.dep.subs = e;
	}
}
var tt = /* @__PURE__ */ new WeakMap(), nt = /* @__PURE__ */ Symbol(process.env.NODE_ENV === "production" ? "" : "Object iterate"), rt = /* @__PURE__ */ Symbol(process.env.NODE_ENV === "production" ? "" : "Map keys iterate"), it = /* @__PURE__ */ Symbol(process.env.NODE_ENV === "production" ? "" : "Array iterate");
function at(e, t, n) {
	if (Ke && I) {
		let r = tt.get(e);
		r || tt.set(e, r = /* @__PURE__ */ new Map());
		let i = r.get(n);
		i || (r.set(n, i = new $e()), i.map = r, i.key = n), process.env.NODE_ENV === "production" ? i.track() : i.track({
			target: e,
			type: t,
			key: n
		});
	}
}
function ot(e, t, n, r, i, a) {
	let o = tt.get(e);
	if (!o) {
		Ze++;
		return;
	}
	let s = (o) => {
		o && (process.env.NODE_ENV === "production" ? o.trigger() : o.trigger({
			target: e,
			type: t,
			key: n,
			newValue: r,
			oldValue: i,
			oldTarget: a
		}));
	};
	if (Re(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && w(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === it || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(it)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(nt)), f(e) && s(o.get(rt)));
				break;
			case "delete":
				i || (s(o.get(nt)), f(e) && s(o.get(rt)));
				break;
			case "set": f(e) && s(o.get(nt));
		}
	}
	ze();
}
function st(e) {
	let t = /* @__PURE__ */ L(e);
	return t === e || (at(t, "iterate", it), /* @__PURE__ */ Zt(e)) ? t : /* @__PURE__ */ Xt(e) ? /* @__PURE__ */ Yt(e) ? t.map((e) => tn(en(e))) : t.map(tn) : t.map(en);
}
function ct(e) {
	return at(e = /* @__PURE__ */ L(e), "iterate", it), e;
}
function lt(e, t) {
	return /* @__PURE__ */ Xt(e) ? tn(/* @__PURE__ */ Yt(e) ? en(t) : t) : en(t);
}
var ut = {
	__proto__: null,
	[Symbol.iterator]() {
		return dt(this, Symbol.iterator, (e) => lt(this, e));
	},
	concat(...e) {
		return st(this).concat(...e.map((e) => d(e) ? st(e) : e));
	},
	entries() {
		return dt(this, "entries", (e) => (e[1] = lt(this, e[1]), e));
	},
	every(e, t) {
		return mt(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return mt(this, "filter", e, t, (e) => e.map((e) => lt(this, e)), arguments);
	},
	find(e, t) {
		return mt(this, "find", e, t, (e) => lt(this, e), arguments);
	},
	findIndex(e, t) {
		return mt(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return mt(this, "findLast", e, t, (e) => lt(this, e), arguments);
	},
	findLastIndex(e, t) {
		return mt(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return mt(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return gt(this, "includes", e);
	},
	indexOf(...e) {
		return gt(this, "indexOf", e);
	},
	join(e) {
		return st(this).join(e);
	},
	lastIndexOf(...e) {
		return gt(this, "lastIndexOf", e);
	},
	map(e, t) {
		return mt(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return _t(this, "pop");
	},
	push(...e) {
		return _t(this, "push", e);
	},
	reduce(e, ...t) {
		return ht(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return ht(this, "reduceRight", e, t);
	},
	shift() {
		return _t(this, "shift");
	},
	some(e, t) {
		return mt(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return _t(this, "splice", e);
	},
	toReversed() {
		return st(this).toReversed();
	},
	toSorted(e) {
		return st(this).toSorted(e);
	},
	toSpliced(...e) {
		return st(this).toSpliced(...e);
	},
	unshift(...e) {
		return _t(this, "unshift", e);
	},
	values() {
		return dt(this, "values", (e) => lt(this, e));
	}
};
function dt(e, t, n) {
	let r = ct(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ Zt(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => ft(a.next(), n), i !== pt[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => ft(a._next(), n);
	}
	return a;
}
function ft(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var pt = Array.prototype;
function mt(e, t, n, r, i, a) {
	let o = ct(e), s = o !== e && !/* @__PURE__ */ Zt(e), c = o[t];
	if (c !== pt[t]) {
		let t = c.apply(e, a);
		return s ? en(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, lt(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function ht(e, t, n, r) {
	let i = ct(e), a = i !== e && !/* @__PURE__ */ Zt(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = lt(e, t)), n.call(this, t, lt(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? lt(e, c) : c;
}
function gt(e, t, n) {
	let r = /* @__PURE__ */ L(e);
	at(r, "iterate", it);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Qt(n[0]) ? (n[0] = /* @__PURE__ */ L(n[0]), r[t](...n)) : i;
}
function _t(e, t, n = []) {
	Je(), Re();
	let r = (/* @__PURE__ */ L(e))[t].apply(e, n);
	return ze(), Ye(), r;
}
var vt = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), yt = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function bt(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ L(this);
	return at(t, "has", e), t.hasOwnProperty(e);
}
var xt = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Ht : Vt : i ? Bt : zt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = ut[t])) return e;
			if (t === "hasOwnProperty") return bt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ nn(e) ? e : n);
		if ((_(t) ? yt.has(t) : vt(t)) || (r || at(e, "get", t), i)) return o;
		if (/* @__PURE__ */ nn(o)) {
			let e = a && w(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ Kt(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ Kt(o) : /* @__PURE__ */ Wt(o) : o;
	}
}, St = class extends xt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && w(t);
		if (!this._isShallow) {
			let r = /* @__PURE__ */ Xt(i);
			if (!/* @__PURE__ */ Zt(n) && !/* @__PURE__ */ Xt(n) && (i = /* @__PURE__ */ L(i), n = /* @__PURE__ */ L(n)), !a && /* @__PURE__ */ nn(i) && !/* @__PURE__ */ nn(n)) return r ? (process.env.NODE_ENV !== "production" && Oe(`Set operation on key "${String(t)}" failed: target is readonly.`, e[t]), !0) : (i.value = n, !0);
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ nn(e) ? e : r);
		return e === /* @__PURE__ */ L(r) && s && (o ? j(n, i) && ot(e, "set", t, n, i) : ot(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && ot(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _(t) && yt.has(t) || at(e, "has", t), n;
	}
	ownKeys(e) {
		return at(e, "iterate", d(e) ? "length" : nt), Reflect.ownKeys(e);
	}
}, Ct = class extends xt {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return process.env.NODE_ENV !== "production" && Oe(`Set operation on key "${String(t)}" failed: target is readonly.`, e), !0;
	}
	deleteProperty(e, t) {
		return process.env.NODE_ENV !== "production" && Oe(`Delete operation on key "${String(t)}" failed: target is readonly.`, e), !0;
	}
}, wt = /* @__PURE__ */ new St(), Tt = /* @__PURE__ */ new Ct(), Et = /* @__PURE__ */ new St(!0), Dt = /* @__PURE__ */ new Ct(!0), Ot = (e) => e, kt = (e) => Reflect.getPrototypeOf(e);
function At(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ L(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? Ot : t ? tn : en;
		return !t && at(a, "iterate", l ? rt : nt), s(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: c ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function jt(e) {
	return function(...t) {
		if (process.env.NODE_ENV !== "production") {
			let n = t[0] ? `on key "${t[0]}" ` : "";
			Oe(`${k(e)} operation ${n}failed: target is readonly.`, /* @__PURE__ */ L(this));
		}
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Mt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ L(r), a = /* @__PURE__ */ L(n);
			e || (j(n, a) && at(i, "get", n), at(i, "get", a));
			let { has: o } = kt(i), s = t ? Ot : e ? tn : en;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && at(/* @__PURE__ */ L(t), "iterate", nt), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ L(n), i = /* @__PURE__ */ L(t);
			return e || (j(t, i) && at(r, "has", t), at(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ L(a), s = t ? Ot : e ? tn : en;
			return !e && at(o, "iterate", nt), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: jt("add"),
		set: jt("set"),
		delete: jt("delete"),
		clear: jt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ L(this), r = kt(n), i = /* @__PURE__ */ L(e), a = !t && !/* @__PURE__ */ Zt(e) && !/* @__PURE__ */ Xt(e) ? i : e;
			return r.has.call(n, a) || j(e, a) && r.has.call(n, e) || j(i, a) && r.has.call(n, i) || (n.add(a), ot(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ Zt(n) || /* @__PURE__ */ Xt(n) || (n = /* @__PURE__ */ L(n));
			let r = /* @__PURE__ */ L(this), { has: i, get: a } = kt(r), o = i.call(r, e);
			o ? process.env.NODE_ENV !== "production" && Rt(r, i, e) : (e = /* @__PURE__ */ L(e), o = i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? j(n, s) && ot(r, "set", e, n, s) : ot(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ L(this), { has: n, get: r } = kt(t), i = n.call(t, e);
			i ? process.env.NODE_ENV !== "production" && Rt(t, n, e) : (e = /* @__PURE__ */ L(e), i = n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && ot(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ L(this), t = e.size !== 0, n = process.env.NODE_ENV === "production" ? void 0 : f(e) ? new Map(e) : new Set(e), r = e.clear();
			return t && ot(e, "clear", void 0, void 0, n), r;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = At(r, e, t);
	}), n;
}
function Nt(e, t) {
	let n = Mt(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var Pt = { get: /* @__PURE__ */ Nt(!1, !1) }, Ft = { get: /* @__PURE__ */ Nt(!1, !0) }, It = { get: /* @__PURE__ */ Nt(!0, !1) }, Lt = { get: /* @__PURE__ */ Nt(!0, !0) };
function Rt(e, t, n) {
	let r = /* @__PURE__ */ L(n);
	if (r !== n && t.call(e, r)) {
		let t = S(e);
		Oe(`Reactive ${t} contains both the raw and reactive versions of the same object${t === "Map" ? " as keys" : ""}, which can lead to inconsistencies. Avoid differentiating between the raw and reactive versions of an object and only use the reactive version if possible.`);
	}
}
var zt = /* @__PURE__ */ new WeakMap(), Bt = /* @__PURE__ */ new WeakMap(), Vt = /* @__PURE__ */ new WeakMap(), Ht = /* @__PURE__ */ new WeakMap();
function Ut(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function Wt(e) {
	return /* @__PURE__ */ Xt(e) ? e : Jt(e, !1, wt, Pt, zt);
}
// @__NO_SIDE_EFFECTS__
function Gt(e) {
	return Jt(e, !1, Et, Ft, Bt);
}
// @__NO_SIDE_EFFECTS__
function Kt(e) {
	return Jt(e, !0, Tt, It, Vt);
}
// @__NO_SIDE_EFFECTS__
function qt(e) {
	return Jt(e, !0, Dt, Lt, Ht);
}
function Jt(e, t, n, r, i) {
	if (!v(e)) return process.env.NODE_ENV !== "production" && Oe(`value cannot be made ${t ? "readonly" : "reactive"}: ${String(e)}`), e;
	if (e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Ut(S(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Yt(e) {
	return /* @__PURE__ */ Xt(e) ? /* @__PURE__ */ Yt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Xt(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function Zt(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Qt(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function L(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ L(t) : e;
}
function $t(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && M(e, "__v_skip", !0), e;
}
var en = (e) => v(e) ? /* @__PURE__ */ Wt(e) : e, tn = (e) => v(e) ? /* @__PURE__ */ Kt(e) : e;
// @__NO_SIDE_EFFECTS__
function nn(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function R(e) {
	return an(e, !1);
}
// @__NO_SIDE_EFFECTS__
function rn(e) {
	return an(e, !0);
}
function an(e, t) {
	return /* @__PURE__ */ nn(e) ? e : new on(e, t);
}
var on = class {
	constructor(e, t) {
		this.dep = new $e(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ L(e), this._value = t ? e : en(e), this.__v_isShallow = t;
	}
	get value() {
		return process.env.NODE_ENV === "production" ? this.dep.track() : this.dep.track({
			target: this,
			type: "get",
			key: "value"
		}), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ Zt(e) || /* @__PURE__ */ Xt(e);
		e = n ? e : /* @__PURE__ */ L(e), j(e, t) && (this._rawValue = e, this._value = n ? e : en(e), process.env.NODE_ENV === "production" ? this.dep.trigger() : this.dep.trigger({
			target: this,
			type: "set",
			key: "value",
			newValue: e,
			oldValue: t
		}));
	}
};
function sn(e) {
	e.dep && (process.env.NODE_ENV === "production" ? e.dep.trigger() : e.dep.trigger({
		target: e,
		type: "set",
		key: "value",
		newValue: e._value
	}));
}
function cn(e) {
	return /* @__PURE__ */ nn(e) ? e.value : e;
}
var ln = {
	get: (e, t, n) => t === "__v_raw" ? e : cn(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ nn(i) && !/* @__PURE__ */ nn(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function un(e) {
	return /* @__PURE__ */ Yt(e) ? e : new Proxy(e, ln);
}
var dn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new $e(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ze - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && I !== this) return Le(this, !0), !0;
		process.env.NODE_ENV;
	}
	get value() {
		let e = process.env.NODE_ENV === "production" ? this.dep.track() : this.dep.track({
			target: this,
			type: "get",
			key: "value"
		});
		return Ue(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter ? this.setter(e) : process.env.NODE_ENV !== "production" && Oe("Write operation failed: computed value is readonly");
	}
};
// @__NO_SIDE_EFFECTS__
function fn(e, t, n = !1) {
	let r, i;
	h(e) ? r = e : (r = e.get, i = e.set);
	let a = new dn(r, i, n);
	return process.env.NODE_ENV !== "production" && t && !n && (a.onTrack = t.onTrack, a.onTrigger = t.onTrigger), a;
}
var pn = {}, mn = /* @__PURE__ */ new WeakMap(), hn = void 0;
function gn(e, t = !1, n = hn) {
	if (n) {
		let t = mn.get(n);
		t || mn.set(n, t = []), t.push(e);
	} else process.env.NODE_ENV !== "production" && !t && Oe("onWatcherCleanup() was called when there was no active watcher to associate with.");
}
function _n(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => {
		(i.onWarn || Oe)("Invalid watch source: ", e, "A watch source can only be a getter/effect function, a ref, a reactive object, or an array of these types.");
	}, m = (e) => o ? e : /* @__PURE__ */ Zt(e) || o === !1 || o === 0 ? vn(e, 1) : vn(e), g, _, v, y, b = !1, x = !1;
	if (/* @__PURE__ */ nn(e) ? (_ = () => e.value, b = /* @__PURE__ */ Zt(e)) : /* @__PURE__ */ Yt(e) ? (_ = () => m(e), b = !0) : d(e) ? (x = !0, b = e.some((e) => /* @__PURE__ */ Yt(e) || /* @__PURE__ */ Zt(e)), _ = () => e.map((e) => {
		if (/* @__PURE__ */ nn(e)) return e.value;
		if (/* @__PURE__ */ Yt(e)) return m(e);
		if (h(e)) return f ? f(e, 2) : e();
		process.env.NODE_ENV !== "production" && p(e);
	})) : h(e) ? _ = n ? f ? () => f(e, 2) : e : () => {
		if (v) {
			Je();
			try {
				v();
			} finally {
				Ye();
			}
		}
		let t = hn;
		hn = g;
		try {
			return f ? f(e, 3, [y]) : e(y);
		} finally {
			hn = t;
		}
	} : (_ = r, process.env.NODE_ENV !== "production" && p(e)), n && o) {
		let e = _, t = o === !0 ? Infinity : o;
		_ = () => vn(e(), t);
	}
	let S = je(), C = () => {
		g.stop(), S && S.active && c(S.effects, g);
	};
	if (s && n) {
		let e = n;
		n = (...t) => {
			try {
				return e(...t);
			} finally {
				C();
			}
		};
	}
	let w = x ? Array(e.length).fill(pn) : pn, T = (e) => {
		if (g.flags & 1 && (g.dirty || e)) {
			if (n) {
				let t = g.run();
				if (e || o || b || (x ? t.some((e, t) => j(e, w[t])) : j(t, w))) {
					let e = hn;
					Je();
					try {
						v && v(), hn = g;
						let e = [
							t,
							w === pn ? void 0 : x && w[0] === pn ? [] : w,
							y
						];
						w = t, f ? f(n, 3, e) : n(...e);
					} finally {
						hn = e, Ye();
					}
				}
			} else g.run();
		}
	};
	return u && u(T), g = new Ne(_), g.scheduler = l ? () => l(T, !1) : T, y = (e) => gn(e, !1, g), v = g.onStop = () => {
		let e = mn.get(g);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			mn.delete(g);
		}
	}, process.env.NODE_ENV !== "production" && (g.onTrack = i.onTrack, g.onTrigger = i.onTrigger), n ? a ? T(!0) : w = g.run() : l ? l(T.bind(null, !0), !0) : g.run(), C.pause = g.pause.bind(g), C.resume = g.resume.bind(g), C.stop = C, C;
}
function vn(e, t = Infinity, n) {
	if (t <= 0 || !v(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ nn(e)) vn(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) vn(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		vn(e, t, n);
	});
	else if (C(e)) {
		for (let r in e) vn(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && vn(e[r], t, n);
	}
	return e;
}
// node_modules/.pnpm/@vue+runtime-core@3.5.44/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var yn = [];
function bn(e) {
	yn.push(e);
}
function xn() {
	yn.pop();
}
var Sn = !1;
function z(e, ...t) {
	if (Sn) return;
	Sn = !0, Je();
	let n = yn.length ? yn[yn.length - 1].component : null, r = n && n.appContext.config.warnHandler, i = Cn();
	if (r) kn(r, n, 11, [
		e + t.map((e) => e.toString?.call(e) ?? JSON.stringify(e)).join(""),
		n && n.proxy,
		i.map(({ vnode: e }) => `at <${ss(n, e.type)}>`).join("\n"),
		i
	]);
	else {
		let n = [`[Vue warn]: ${e}`, ...t];
		i.length && n.push("\n", ...wn(i)), console.warn(...n);
	}
	Ye(), Sn = !1;
}
function Cn() {
	let e = yn[yn.length - 1];
	if (!e) return [];
	let t = [];
	for (; e;) {
		let n = t[0];
		n && n.vnode === e ? n.recurseCount++ : t.push({
			vnode: e,
			recurseCount: 0
		});
		let r = e.component && e.component.parent;
		e = r && r.vnode;
	}
	return t;
}
function wn(e) {
	let t = [];
	return e.forEach((e, n) => {
		t.push(...n === 0 ? [] : ["\n"], ...Tn(e));
	}), t;
}
function Tn({ vnode: e, recurseCount: t }) {
	let n = t > 0 ? `... (${t} recursive calls)` : "", r = e.component ? e.component.parent == null : !1, i = ` at <${ss(e.component, e.type, r)}`, a = ">" + n;
	return e.props ? [
		i,
		...En(e.props),
		a
	] : [i + a];
}
function En(e) {
	let t = [], n = Object.keys(e);
	return n.slice(0, 3).forEach((n) => {
		t.push(...Dn(n, e[n]));
	}), n.length > 3 && t.push(" ..."), t;
}
function Dn(e, t, n) {
	return g(t) ? (t = JSON.stringify(t), n ? t : [`${e}=${t}`]) : typeof t == "number" || typeof t == "boolean" || t == null ? n ? t : [`${e}=${t}`] : /* @__PURE__ */ nn(t) ? (t = Dn(e, /* @__PURE__ */ L(t.value), !0), n ? t : [
		`${e}=Ref<`,
		t,
		">"
	]) : h(t) ? [`${e}=fn${t.name ? `<${t.name}>` : ""}`] : (t = /* @__PURE__ */ L(t), n ? t : [`${e}=`, t]);
}
var On = {
	sp: "serverPrefetch hook",
	bc: "beforeCreate hook",
	c: "created hook",
	bm: "beforeMount hook",
	m: "mounted hook",
	bu: "beforeUpdate hook",
	u: "updated",
	bum: "beforeUnmount hook",
	um: "unmounted hook",
	a: "activated hook",
	da: "deactivated hook",
	ec: "errorCaptured hook",
	rtc: "renderTracked hook",
	rtg: "renderTriggered hook",
	0: "setup function",
	1: "render function",
	2: "watcher getter",
	3: "watcher callback",
	4: "watcher cleanup function",
	5: "native event handler",
	6: "component event handler",
	7: "vnode hook",
	8: "directive hook",
	9: "transition hook",
	10: "app errorHandler",
	11: "app warnHandler",
	12: "ref function",
	13: "async component loader",
	14: "scheduler flush",
	15: "component update",
	16: "app unmount cleanup function"
};
function kn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		jn(e, t, n);
	}
}
function An(e, t, n, r) {
	if (h(e)) {
		let i = kn(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			jn(e, t, n);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(An(e[a], t, n, r));
		return i;
	}
	process.env.NODE_ENV !== "production" && z(`Invalid value type passed to callWithAsyncErrorHandling(): ${typeof e}`);
}
function jn(e, n, r, i = !0) {
	let a = n ? n.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = n && n.appContext.config || t;
	if (n) {
		let t = n.parent, i = n.proxy, a = process.env.NODE_ENV === "production" ? `https://vuejs.org/error-reference/#runtime-${r}` : On[r];
		for (; t;) {
			let n = t.ec;
			if (n) {
				for (let t = 0; t < n.length; t++) if (n[t](e, i, a) === !1) return;
			}
			t = t.parent;
		}
		if (o) {
			Je(), kn(o, null, 10, [
				e,
				i,
				a
			]), Ye();
			return;
		}
	}
	Mn(e, r, a, i, s);
}
function Mn(e, t, n, r = !0, i = !1) {
	if (process.env.NODE_ENV !== "production") {
		let i = On[t];
		if (n && bn(n), z(`Unhandled error${i ? ` during execution of ${i}` : ""}`), n && xn(), r) throw e;
		console.error(e);
	} else if (i) throw e;
	else console.error(e);
}
var Nn = [], Pn = -1, Fn = [], In = null, Ln = 0, Rn = /* @__PURE__ */ Promise.resolve(), zn = null, Bn = 100;
function Vn(e) {
	let t = zn || Rn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Hn(e) {
	let t = Pn + 1, n = Nn.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = Nn[r], a = Xn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function Un(e) {
	if (!(e.flags & 1)) {
		let t = Xn(e), n = Nn[Nn.length - 1];
		!n || !(e.flags & 2) && t >= Xn(n) ? Nn.push(e) : Nn.splice(Hn(t), 0, e), e.flags |= 1, Wn();
	}
}
function Wn() {
	zn ||= Rn.then(Zn);
}
function Gn(e) {
	if (!d(e)) In && e.id === -1 ? In.splice(Ln + 1, 0, e) : e.flags & 1 || (Fn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) Fn.push(e[t]);
	Wn();
}
function Kn(e, t, n, r = Pn + 1) {
	for (process.env.NODE_ENV !== "production" && (n ||= /* @__PURE__ */ new Map()); r < Nn.length; r++) {
		let i = Nn[r];
		if (i && i.flags & 2) {
			if (e && i.id !== e.uid || t !== void 0 && !(i.id >= t) || process.env.NODE_ENV !== "production" && Qn(n, i)) continue;
			Nn.splice(r, 1), r = e ? r - 1 : Pn, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
		}
	}
}
function qn(e, t, n = 0) {
	if (Fn.length) {
		let r = Fn, i = 0;
		if (t) {
			r = [];
			for (let e = 0; e < Fn.length; e++) {
				let a = Fn[e];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? Fn[i++] = a : r.push(a);
			}
		}
		let a = [...new Set(r)].sort((e, t) => Xn(e) - Xn(t));
		if (Fn.length = i, In) {
			for (let e = 0; e < a.length; e++) In.push(a[e]);
			return;
		}
		for (In = a, process.env.NODE_ENV !== "production" && (e ||= /* @__PURE__ */ new Map()), Ln = 0; Ln < In.length; Ln++) {
			let t = In[Ln];
			process.env.NODE_ENV !== "production" && Qn(e, t) || (t.flags & 4 && (t.flags &= -2), t.flags & 8 || t(), t.flags &= -2);
		}
		In = null, Ln = 0;
	}
}
var Jn = !1;
function Yn(e, t) {
	if (Jn) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(Fn);
	e(), Jn = !0;
	try {
		Kn(void 0, t), qn(void 0, n, t);
	} finally {
		Jn = !1;
	}
}
var Xn = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function Zn(e) {
	process.env.NODE_ENV !== "production" && (e ||= /* @__PURE__ */ new Map());
	let t = process.env.NODE_ENV === "production" ? r : (t) => Qn(e, t);
	try {
		for (Pn = 0; Pn < Nn.length; Pn++) {
			let e = Nn[Pn];
			if (e && !(e.flags & 8)) {
				if (process.env.NODE_ENV !== "production" && t(e)) continue;
				e.flags & 4 && (e.flags &= -2), kn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2);
			}
		}
	} finally {
		for (; Pn < Nn.length; Pn++) {
			let e = Nn[Pn];
			e && (e.flags &= -2);
		}
		Pn = -1, Nn.length = 0, qn(e), zn = null, (Nn.length || Fn.length) && Zn(e);
	}
}
function Qn(e, t) {
	let n = e.get(t) || 0;
	if (n > Bn) {
		let e = t.i, n = e && os(e.type);
		return jn(`Maximum recursive updates exceeded${n ? ` in component <${n}>` : ""}. This means you have a reactive effect that is mutating its own dependencies and thus recursively triggering itself. Possible sources include component template, render function, updated hook or watcher source function.`, null, 10), !0;
	}
	return e.set(t, n + 1), !1;
}
var $n = !1, er = (e) => {
	try {
		return $n;
	} finally {
		$n = e;
	}
}, tr = /* @__PURE__ */ new Map();
process.env.NODE_ENV !== "production" && (ae().__VUE_HMR_RUNTIME__ = {
	createRecord: ur(ar),
	rerender: ur(sr),
	reload: ur(cr)
});
var nr = /* @__PURE__ */ new Map();
function rr(e) {
	let t = e.type.__hmrId, n = nr.get(t);
	n ||= (ar(t, e.type), nr.get(t)), n.instances.add(e);
}
function ir(e) {
	nr.get(e.type.__hmrId).instances.delete(e);
}
function ar(e, t) {
	return !nr.has(e) && (nr.set(e, {
		initialDef: or(t),
		instances: /* @__PURE__ */ new Set()
	}), !0);
}
function or(e) {
	return cs(e) ? e.__vccOpts : e;
}
function sr(e, t) {
	let n = nr.get(e);
	n && (n.initialDef.render = t, [...n.instances].forEach((e) => {
		t && (e.render = t, or(e.type).render = t), e.renderCache = [], $n = !0, e.job.flags & 8 || e.update(), $n = !1;
	}));
}
function cr(e, t) {
	let n = nr.get(e);
	if (!n) return;
	t = or(t), lr(n.initialDef, t);
	let r = [...n.instances];
	for (let e = 0; e < r.length; e++) {
		let i = r[e], a = or(i.type), o = tr.get(a);
		o || (a !== n.initialDef && lr(a, t), tr.set(a, o = /* @__PURE__ */ new Set())), o.add(i), i.appContext.propsCache.delete(i.type), i.appContext.emitsCache.delete(i.type), i.appContext.optionsCache.delete(i.type), i.ceReload ? (o.add(i), i.ceReload(t.styles), o.delete(i)) : i.parent ? Un(() => {
			i.job.flags & 8 || ($n = !0, i.parent.update(), $n = !1, o.delete(i));
		}) : i.appContext.reload ? i.appContext.reload() : typeof window < "u" ? window.location.reload() : console.warn("[HMR] Root or manually mounted instance modified. Full reload required."), i.root.ce && i !== i.root && i.root.ce._removeChildStyle(a);
	}
	Gn(() => {
		tr.clear();
	});
}
function lr(e, t) {
	s(e, t);
	for (let n in e) n !== "__file" && !(n in t) && delete e[n];
}
function ur(e) {
	return (t, n) => {
		try {
			return e(t, n);
		} catch (e) {
			console.error(e), console.warn("[HMR] Something went wrong during Vue component hot-reload. Full reload required.");
		}
	};
}
var dr, fr = [], pr = !1;
function mr(e, ...t) {
	dr ? dr.emit(e, ...t) : pr || fr.push({
		event: e,
		args: t
	});
}
function hr(e, t) {
	dr = e, dr ? (dr.enabled = !0, fr.forEach(({ event: e, args: t }) => dr.emit(e, ...t)), fr = []) : typeof window < "u" && window.HTMLElement && !(window.navigator?.userAgent)?.includes("jsdom") ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((e) => {
		hr(e, t);
	}), setTimeout(() => {
		dr || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, pr = !0, fr = []);
	}, 3e3)) : (pr = !0, fr = []);
}
function gr(e, t) {
	mr("app:init", e, t, {
		Fragment: H,
		Text: so,
		Comment: co,
		Static: lo
	});
}
function _r(e) {
	mr("app:unmount", e);
}
var vr = /* @__PURE__ */ Sr("component:added"), yr = /* @__PURE__ */ Sr("component:updated"), br = /* @__PURE__ */ Sr("component:removed"), xr = (e) => {
	dr && typeof dr.cleanupBuffer == "function" && !dr.cleanupBuffer(e) && br(e);
};
// @__NO_SIDE_EFFECTS__
function Sr(e) {
	return (t) => {
		mr(e, t.appContext.app, t.uid, t.parent ? t.parent.uid : void 0, t);
	};
}
var Cr = /* @__PURE__ */ Tr("perf:start"), wr = /* @__PURE__ */ Tr("perf:end");
function Tr(e) {
	return (t, n, r) => {
		mr(e, t.appContext.app, t.uid, t, n, r);
	};
}
function Er(e, t, n) {
	mr("component:emit", e.appContext.app, e, t, n);
}
var Dr = null, Or = null;
function kr(e) {
	let t = Dr;
	return Dr = e, Or = e && e.type.__scopeId || null, t;
}
function Ar(e, t = Dr, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && ho(-1);
		let i = kr(t), a = uo.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = uo.length; e > a; e--) po();
			kr(i), r._d && ho(1);
		}
		return process.env.NODE_ENV !== "production" && yr(t), o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function jr(e) {
	ee(e) && z("Do not use built-in directive ids as custom directive id: " + e);
}
function B(e, n) {
	if (Dr === null) return process.env.NODE_ENV !== "production" && z("withDirectives can only be used inside render functions."), e;
	let r = rs(Dr), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let [a, o, s, c = t] = n[e];
		a && (h(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && vn(o), i.push({
			dir: a,
			instance: r,
			value: o,
			oldValue: void 0,
			arg: s,
			modifiers: c
		}));
	}
	return e;
}
function Mr(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (Je(), An(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), Ye());
	}
}
function Nr(e, t) {
	if (process.env.NODE_ENV !== "production" && (!zo || zo.isMounted) && z("provide() can only be used inside setup()."), zo) {
		let n = zo.provides, r = zo.parent && zo.parent.provides;
		r === n && (n = zo.provides = Object.create(r)), n[e] = t;
	}
}
function Pr(e, t, n = !1) {
	let r = Bo();
	if (r || Xi) {
		let i = Xi ? Xi._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
		process.env.NODE_ENV !== "production" && z(`injection "${String(e)}" not found.`);
	} else process.env.NODE_ENV !== "production" && z("inject() can only be used inside setup() or functional components.");
}
var Fr = /* @__PURE__ */ Symbol.for("v-scx"), Ir = () => {
	{
		let e = Pr(Fr);
		return e || process.env.NODE_ENV !== "production" && z("Server rendering context not provided. Make sure to only call useSSRContext() conditionally in the server build."), e;
	}
};
function Lr(e, t, n) {
	return process.env.NODE_ENV !== "production" && !h(t) && z("`watch(fn, options?)` signature has been moved to a separate API. Use `watchEffect(fn, options?)` instead. `watch` now only supports `watch(source, cb, options?) signature."), Rr(e, t, n);
}
function Rr(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i;
	process.env.NODE_ENV !== "production" && !n && (a !== void 0 && z("watch() \"immediate\" option is only respected when using the watch(source, callback, options?) signature."), o !== void 0 && z("watch() \"deep\" option is only respected when using the watch(source, callback, options?) signature."), l !== void 0 && z("watch() \"once\" option is only respected when using the watch(source, callback, options?) signature."));
	let u = s({}, i);
	process.env.NODE_ENV !== "production" && (u.onWarn = z);
	let d = n && a || !n && c !== "post", f;
	if (Jo) {
		if (c === "sync") {
			let e = Ir();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = zo;
	u.call = (e, t, n) => An(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		e.i = p, Ja(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : Un(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = _n(e, n, u);
	return Jo && (f ? f.push(h) : d && h()), h;
}
function zr(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? Br(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = Uo(this), s = Rr(i, a.bind(r), n);
	return o(), s;
}
function Br(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Vr = /* @__PURE__ */ Symbol("_vte"), Hr = (e) => e.__isTeleport, Ur = /* @__PURE__ */ Symbol("_leaveCb");
function Wr(e) {
	let t = e[0];
	if (e.length > 1) {
		let n = !1;
		for (let r of e) if (r.type !== co) {
			if (process.env.NODE_ENV !== "production" && n) {
				z("<transition> can only be used on a single element or component. Use <transition-group> for lists.");
				break;
			}
			if (t = r, n = !0, process.env.NODE_ENV === "production") break;
		}
	}
	return t;
}
function Gr(e) {
	if (!ni(e)) return Hr(e.type) && e.children ? Wr(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function Kr(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		Kr(Hr(n.type) && Gr(n) || n, t);
	} else if (e.shapeFlag & 128) e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	else if (e.transition = t, e.type === H && d(e.children)) {
		let n = oa(e.children, !1);
		n && Kr(n, t);
	}
}
function qr(e) {
	if (e.component) return qr(e.component.subTree);
	if (e.type === H) {
		let t = d(e.children) && oa(e.children, !1);
		return t ? qr(t) : void 0;
	}
	if (e.type !== co) return e;
}
// @__NO_SIDE_EFFECTS__
function Jr(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function Yr(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
var Xr = /* @__PURE__ */ new WeakSet();
function Zr(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Qr = /* @__PURE__ */ new WeakMap();
function $r(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => $r(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (ti(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && $r(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? rs(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e;
	if (process.env.NODE_ENV !== "production" && !f) {
		z("Missing ref owner context. ref cannot be used on hoisted vnodes. A vnode with ref must be created inside the render function.");
		return;
	}
	let m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ L(v), b = v === t ? i : (e) => process.env.NODE_ENV !== "production" && (u(y, e) && !/* @__PURE__ */ nn(y[e]) && z(`Template ref "${e}" used on a non-ref value. It will not work in the production build.`), Xr.has(y[e])) || Zr(_, e) ? !1 : u(y, e), x = (e, t) => !(process.env.NODE_ENV !== "production" && Xr.has(e) || t && Zr(_, t));
	if (m != null && m !== p) {
		if (ei(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ nn(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) kn(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ nn(p);
		if (t || n) {
			let i = () => {
				if (e.f) {
					let n = t ? b(p) ? v[p] : _[p] : x(p) || !e.k ? p.value : _[e.k];
					if (o) d(n) && c(n, s);
					else if (d(n)) n.includes(s) || n.push(s);
					else if (t) _[p] = [s], b(p) && (v[p] = _[p]);
					else {
						let t = [s];
						x(p, e.k) && (p.value = t), e.k && (_[e.k] = t);
					}
				} else t ? (_[p] = l, b(p) && (v[p] = l)) : n ? (x(p, e.k) && (p.value = l), e.k && (_[e.k] = l)) : process.env.NODE_ENV !== "production" && z("Invalid template ref type:", p, `(${typeof p})`);
			};
			if (l) {
				let t = () => {
					i(), Qr.delete(e);
				};
				t.id = -1, Qr.set(e, t), Ja(t, r);
			} else ei(e), i();
		} else process.env.NODE_ENV !== "production" && z("Invalid template ref type:", p, `(${typeof p})`);
	}
}
function ei(e) {
	let t = Qr.get(e);
	t && (t.flags |= 8, Qr.delete(e));
}
ae().requestIdleCallback, ae().cancelIdleCallback;
var ti = (e) => !!e.type.__asyncLoader, ni = (e) => e.type.__isKeepAlive;
function ri(e, t) {
	ai(e, "a", t);
}
function ii(e, t) {
	ai(e, "da", t);
}
function ai(e, t, n = zo) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (si(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) ni(e.parent.vnode) && oi(r, t, n, e), e = e.parent;
	}
}
function oi(e, t, n, r) {
	let i = si(t, e, r, !0);
	mi(() => {
		c(r[t], i);
	}, n);
}
function si(e, t, n = zo, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Je();
			let i = Uo(n), a = An(t, n, e, r);
			return i(), Ye(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
	process.env.NODE_ENV !== "production" && z(`${A(On[e].replace(/ hook$/, ""))} is called when there is no active component instance to be associated with. Lifecycle injection APIs can only be used during execution of setup(). If you are using async setup(), make sure to register lifecycle hooks before the first await statement.`);
}
var ci = (e) => (t, n = zo) => {
	Jo && e !== "sp" || si(e, (...e) => t(...e), n);
}, li = ci("bm"), ui = ci("m"), di = ci("bu"), fi = ci("u"), pi = ci("bum"), mi = ci("um"), hi = ci("sp"), gi = ci("rtg"), _i = ci("rtc");
function vi(e, t = zo) {
	si("ec", e, t);
}
var yi = /* @__PURE__ */ Symbol.for("v-ndc");
function V(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ Yt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ Zt(e), s = /* @__PURE__ */ Xt(e), e = ct(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? tn(en(e[n])) : en(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) process.env.NODE_ENV !== "production" && z(`The v-for range expects a positive integer value but got ${e}.`), i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (v(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
var bi = (e) => e ? qo(e) ? rs(e) : bi(e.parent) : null, xi = (e) => {
	let t = !1;
	for (;;) {
		if (e.patchFlag > 0 && e.patchFlag & 2048) {
			let n = oa(e.children);
			if (!n) return;
			e = n, t = !0;
			continue;
		}
		let n = e.component;
		if (n && n.subTree) {
			e = n.subTree;
			continue;
		}
		let r = e.suspense;
		if (r && r.activeBranch) e = r.activeBranch;
		else return t ? e.el : void 0;
	}
}, Si = (e) => {
	let t = e.subTree && xi(e.subTree);
	return t === void 0 ? e.vnode.el : t;
}, Ci = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => process.env.NODE_ENV === "production" ? e.vnode.el : Si(e),
	$data: (e) => e.data,
	$props: (e) => process.env.NODE_ENV === "production" ? e.props : /* @__PURE__ */ qt(e.props),
	$attrs: (e) => process.env.NODE_ENV === "production" ? e.attrs : /* @__PURE__ */ qt(e.attrs),
	$slots: (e) => process.env.NODE_ENV === "production" ? e.slots : /* @__PURE__ */ qt(e.slots),
	$refs: (e) => process.env.NODE_ENV === "production" ? e.refs : /* @__PURE__ */ qt(e.refs),
	$parent: (e) => bi(e.parent),
	$root: (e) => bi(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Li(e),
	$forceUpdate: (e) => e.f ||= () => {
		Un(e.update);
	},
	$nextTick: (e) => e.n ||= Vn.bind(e.proxy),
	$watch: (e) => zr.bind(e)
}), wi = (e) => e === "_" || e === "$", Ti = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), Ei = {
	get({ _: e }, n) {
		if (n === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (process.env.NODE_ENV !== "production" && n === "__isVue") return !0;
		if (n[0] !== "$") {
			let e = s[n];
			if (e !== void 0) switch (e) {
				case 1: return i[n];
				case 2: return a[n];
				case 4: return r[n];
				case 3: return o[n];
			}
			else if (Ti(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else Mi && (s[n] = 0);
		}
		let d = Ci[n], f, p;
		if (d) return n === "$attrs" ? (at(e.attrs, "get", ""), process.env.NODE_ENV !== "production" && ra()) : process.env.NODE_ENV !== "production" && n === "$slots" && at(e, "get", n), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
		process.env.NODE_ENV !== "production" && Dr && (!g(n) || n.indexOf("__v") !== 0) && (a !== t && wi(n[0]) && u(a, n) ? z(`Property ${JSON.stringify(n)} must be accessed via $data because it starts with a reserved character ("$" or "_") and is not proxied on the render context.`) : e === Dr && z(`Property ${JSON.stringify(n)} was accessed during render but is not defined on instance.`));
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return Ti(a, n) ? (a[n] = r, !0) : process.env.NODE_ENV !== "production" && a.__isScriptSetup && u(a, n) ? (z(`Cannot mutate <script setup> binding "${n}" from Options API.`), !1) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) ? (process.env.NODE_ENV !== "production" && z(`Attempting to mutate prop "${n}". Props are readonly.`), !1) : n[0] === "$" && n.slice(1) in e ? (process.env.NODE_ENV !== "production" && z(`Attempting to mutate public property "${n}". Properties starting with $ are reserved and readonly.`), !1) : (process.env.NODE_ENV !== "production" && n in e.appContext.config.globalProperties ? Object.defineProperty(o, n, {
			enumerable: !0,
			configurable: !0,
			value: r
		}) : o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || Ti(n, c) || u(o, c) || u(i, c) || u(Ci, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
process.env.NODE_ENV !== "production" && (Ei.ownKeys = (e) => (z("Avoid app logic that relies on enumerating keys on a component instance. The keys will be empty in production mode to avoid performance overhead."), Reflect.ownKeys(e)));
function Di(e) {
	let t = {};
	return Object.defineProperty(t, "_", {
		configurable: !0,
		enumerable: !1,
		get: () => e
	}), Object.keys(Ci).forEach((n) => {
		Object.defineProperty(t, n, {
			configurable: !0,
			enumerable: !1,
			get: () => Ci[n](e),
			set: r
		});
	}), t;
}
function Oi(e) {
	let { ctx: t, propsOptions: [n] } = e;
	n && Object.keys(n).forEach((n) => {
		Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => e.props[n],
			set: r
		});
	});
}
function ki(e) {
	let { ctx: t, setupState: n } = e;
	Object.keys(/* @__PURE__ */ L(n)).forEach((e) => {
		if (!n.__isScriptSetup) {
			if (wi(e[0])) {
				z(`setup() return property ${JSON.stringify(e)} should not start with "$" or "_" which are reserved prefixes for Vue internals.`);
				return;
			}
			Object.defineProperty(t, e, {
				enumerable: !0,
				configurable: !0,
				get: () => n[e],
				set: r
			});
		}
	});
}
function Ai(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function ji() {
	let e = /* @__PURE__ */ Object.create(null);
	return (t, n) => {
		e[n] ? z(`${t} property "${n}" is already defined in ${e[n]}.`) : e[n] = t;
	};
}
var Mi = !0;
function Ni(e) {
	let t = Li(e), n = e.proxy, i = e.ctx;
	Mi = !1, t.beforeCreate && Fi(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: b, deactivated: x, beforeDestroy: S, beforeUnmount: C, destroyed: w, unmounted: T, render: ee, renderTracked: te, renderTriggered: E, errorCaptured: D, serverPrefetch: ne, expose: O, inheritAttrs: k, components: A, directives: j, filters: re } = t, M = process.env.NODE_ENV === "production" ? null : ji();
	if (process.env.NODE_ENV !== "production") {
		let [t] = e.propsOptions;
		if (t) for (let e in t) M("Props", e);
	}
	if (u && Pi(u, i, M), s) for (let e in s) {
		let t = s[e];
		h(t) ? (process.env.NODE_ENV === "production" ? i[e] = t.bind(n) : Object.defineProperty(i, e, {
			value: t.bind(n),
			configurable: !0,
			enumerable: !0,
			writable: !0
		}), process.env.NODE_ENV !== "production" && M("Methods", e)) : process.env.NODE_ENV !== "production" && z(`Method "${e}" has type "${typeof t}" in the component definition. Did you reference the function correctly?`);
	}
	if (a) {
		process.env.NODE_ENV !== "production" && !h(a) && z("The data option must be a function. Plain object usage is no longer supported.");
		let t = a.call(n, n);
		if (process.env.NODE_ENV !== "production" && y(t) && z("data() returned a Promise - note data() cannot be async; If you intend to perform data fetching before component renders, use async setup() + <Suspense>."), !v(t)) process.env.NODE_ENV !== "production" && z("data() should return an object.");
		else if (e.data = /* @__PURE__ */ Wt(t), process.env.NODE_ENV !== "production") for (let e in t) M("Data", e), wi(e[0]) || Object.defineProperty(i, e, {
			configurable: !0,
			enumerable: !0,
			get: () => t[e],
			set: r
		});
	}
	if (Mi = !0, o) for (let e in o) {
		let t = o[e], a = h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : r;
		process.env.NODE_ENV !== "production" && a === r && z(`Computed property "${e}" has no getter.`);
		let s = J({
			get: a,
			set: !h(t) && h(t.set) ? t.set.bind(n) : process.env.NODE_ENV === "production" ? r : () => {
				z(`Write operation failed: computed property "${e}" is readonly.`);
			}
		});
		Object.defineProperty(i, e, {
			enumerable: !0,
			configurable: !0,
			get: () => s.value,
			set: (e) => s.value = e
		}), process.env.NODE_ENV !== "production" && M("Computed", e);
	}
	if (c) for (let e in c) Ii(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			Nr(t, e[t]);
		});
	}
	f && Fi(f, e, "c");
	function N(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (N(li, p), N(ui, m), N(di, g), N(fi, _), N(ri, b), N(ii, x), N(vi, D), N(_i, te), N(gi, E), N(pi, C), N(mi, T), N(hi, ne), d(O)) {
		if (O.length) {
			let t = e.exposed ||= {};
			O.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	ee && e.render === r && (e.render = ee), k != null && (e.inheritAttrs = k), A && (e.components = A), j && (e.directives = j), ne && Yr(e);
}
function Pi(e, t, n = r) {
	d(e) && (e = Hi(e));
	for (let r in e) {
		let i = e[r], a;
		a = v(i) ? "default" in i ? Pr(i.from || r, i.default, !0) : Pr(i.from || r) : Pr(i), /* @__PURE__ */ nn(a) ? Object.defineProperty(t, r, {
			enumerable: !0,
			configurable: !0,
			get: () => a.value,
			set: (e) => a.value = e
		}) : t[r] = a, process.env.NODE_ENV !== "production" && n("Inject", r);
	}
}
function Fi(e, t, n) {
	An(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Ii(e, t, n, r) {
	let i = r.includes(".") ? Br(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) ? Lr(i, n) : process.env.NODE_ENV !== "production" && z(`Invalid watch handler specified by key "${e}"`, n);
	} else if (h(e)) Lr(i, e.bind(n));
	else if (v(e)) {
		if (d(e)) e.forEach((e) => Ii(e, t, n, r));
		else {
			let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
			h(r) ? Lr(i, r, e) : process.env.NODE_ENV !== "production" && z(`Invalid watch handler specified by key "${e.handler}"`, r);
		}
	} else process.env.NODE_ENV !== "production" && z(`Invalid watch option: "${r}"`, e);
}
function Li(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Ri(c, e, o, !0)), Ri(c, t, o)), v(t) && a.set(t, c), c;
}
function Ri(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Ri(e, a, n, !0), i && i.forEach((t) => Ri(e, t, n, !0));
	for (let i in t) if (r && i === "expose") process.env.NODE_ENV !== "production" && z("\"expose\" option is ignored when declared in mixins or extends. It should only be declared in the base component itself.");
	else {
		let r = zi[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var zi = {
	data: Bi,
	props: Gi,
	emits: Gi,
	methods: Wi,
	computed: Wi,
	beforeCreate: Ui,
	created: Ui,
	beforeMount: Ui,
	mounted: Ui,
	beforeUpdate: Ui,
	updated: Ui,
	beforeDestroy: Ui,
	beforeUnmount: Ui,
	destroyed: Ui,
	unmounted: Ui,
	activated: Ui,
	deactivated: Ui,
	errorCaptured: Ui,
	serverPrefetch: Ui,
	components: Wi,
	directives: Wi,
	watch: Ki,
	provide: Bi,
	inject: Vi
};
function Bi(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function Vi(e, t) {
	return Wi(Hi(e), Hi(t));
}
function Hi(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function Ui(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function Wi(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Gi(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), Ai(e), Ai(t ?? {})) : t;
}
function Ki(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = s(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = Ui(e[r], t[r]);
	return n;
}
function qi() {
	return {
		app: null,
		config: {
			isNativeTag: i,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var Ji = 0;
function Yi(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (process.env.NODE_ENV !== "production" && z("root props passed to app.mount() must be an object."), r = null);
		let i = qi(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: Ji++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: us,
			get config() {
				return i.config;
			},
			set config(e) {
				process.env.NODE_ENV !== "production" && z("app.config cannot be replaced. Modify individual options instead.");
			},
			use(e, ...t) {
				return a.has(e) ? process.env.NODE_ENV !== "production" && z("Plugin has already been applied to target app.") : e && h(e.install) ? (a.add(e), e.install(l, ...t)) : h(e) ? (a.add(e), e(l, ...t)) : process.env.NODE_ENV !== "production" && z("A plugin must either be a function or an object with an \"install\" function."), l;
			},
			mixin(e) {
				return i.mixins.includes(e) ? process.env.NODE_ENV !== "production" && z("Mixin has already been applied to target app" + (e.name ? `: ${e.name}` : "")) : i.mixins.push(e), l;
			},
			component(e, t) {
				return process.env.NODE_ENV !== "production" && Ko(e, i.config), t ? (process.env.NODE_ENV !== "production" && i.components[e] && z(`Component "${e}" has already been registered in target app.`), i.components[e] = t, l) : i.components[e];
			},
			directive(e, t) {
				return process.env.NODE_ENV !== "production" && jr(e), t ? (process.env.NODE_ENV !== "production" && i.directives[e] && z(`Directive "${e}" has already been registered in target app.`), i.directives[e] = t, l) : i.directives[e];
			},
			mount(a, o, s) {
				if (c) process.env.NODE_ENV !== "production" && z("App has already been mounted.\nIf you want to remount the same app, move your app creation logic into a factory function and create fresh app instances for each mount - e.g. `const createMyApp = () => createApp(App)`");
				else {
					process.env.NODE_ENV !== "production" && a.__vue_app__ && z("There is already an app instance mounted on the host container.\n If you want to mount another app on the same host container, you need to unmount the previous app by calling `app.unmount()` first.");
					let u = l._ceVNode || wo(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), process.env.NODE_ENV !== "production" && (i.reload = () => {
						let t = Do(u);
						t.el = null, e(t, a, s);
					}), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, process.env.NODE_ENV !== "production" && (l._instance = u.component, gr(l, us)), rs(u.component);
				}
			},
			onUnmount(e) {
				process.env.NODE_ENV !== "production" && typeof e != "function" && z(`Expected function as first argument to app.onUnmount(), but got ${typeof e}`), o.push(e);
			},
			unmount() {
				c ? (An(o, l._instance, 16), e(null, l._container), process.env.NODE_ENV !== "production" && (l._instance = null, _r(l)), delete l._container.__vue_app__) : process.env.NODE_ENV !== "production" && z("Cannot unmount an app that is not mounted.");
			},
			provide(e, t) {
				return process.env.NODE_ENV !== "production" && e in i.provides && (u(i.provides, e) ? z(`App already provides property with key "${String(e)}". It will be overwritten with the new value.`) : z(`App already provides property with key "${String(e)}" inherited from its parent element. It will be overwritten with the new value.`)), i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = Xi;
				Xi = l;
				try {
					return e();
				} finally {
					Xi = t;
				}
			}
		};
		return l;
	};
}
var Xi = null, Zi = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${D(t)}Modifiers`] || e[`${O(t)}Modifiers`];
function Qi(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t;
	if (process.env.NODE_ENV !== "production") {
		let { emitsOptions: t, propsOptions: [i] } = e;
		if (t) {
			if (!(n in t)) i && A(D(n)) in i || z(`Component emitted event "${n}" but it is neither declared in the emits option nor as an "${A(D(n))}" prop.`);
			else {
				let e = t[n];
				h(e) && (e(...r) || z(`Invalid event arguments: event validation failed for event "${n}".`));
			}
		}
	}
	let a = r, o = n.startsWith("update:"), s = o && Zi(i, n.slice(7));
	if (s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = a.map(N))), process.env.NODE_ENV !== "production" && Er(e, n, a), process.env.NODE_ENV !== "production") {
		let t = n.toLowerCase();
		t !== n && i[A(t)] && z(`Event "${t}" is emitted in component ${ss(e, e.type)} but the handler is registered for "${n}". Note that HTML attributes are case-insensitive and you cannot use v-on to listen to camelCase events when using in-DOM templates. You should probably use "${O(n)}" instead of "${n}".`);
	}
	let c, l = i[c = A(n)] || i[c = A(D(n))];
	!l && o && (l = i[c = A(O(n))]), l && An(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, An(u, e, 6, a);
	}
}
var $i = /* @__PURE__ */ new WeakMap();
function ea(e, t, n = !1) {
	let r = n ? $i : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = ea(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function ta(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, O(t)) || u(e, t));
}
var na = !1;
function ra() {
	na = !0;
}
function ia(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [s], slots: c, attrs: l, emit: u, render: d, renderCache: f, props: p, data: m, setupState: h, ctx: g, inheritAttrs: _ } = e, v = kr(e), y, b;
	process.env.NODE_ENV !== "production" && (na = !1);
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = process.env.NODE_ENV !== "production" && h.__isScriptSetup ? new Proxy(e, { get(e, t, n) {
				return z(`Property '${String(t)}' was accessed via 'this'. Avoid using 'this' in templates.`), Reflect.get(e, t, n);
			} }) : e;
			y = Ao(d.call(t, e, f, process.env.NODE_ENV === "production" ? p : /* @__PURE__ */ qt(p), h, m, g)), b = l;
		} else {
			let e = t;
			process.env.NODE_ENV !== "production" && l === p && ra(), y = Ao(e.length > 1 ? e(process.env.NODE_ENV === "production" ? p : /* @__PURE__ */ qt(p), process.env.NODE_ENV === "production" ? {
				attrs: l,
				slots: c,
				emit: u
			} : {
				get attrs() {
					return ra(), /* @__PURE__ */ qt(l);
				},
				slots: c,
				emit: u
			}) : e(process.env.NODE_ENV === "production" ? p : /* @__PURE__ */ qt(p), null)), b = t.props ? l : sa(l);
		}
	} catch (t) {
		uo.length = 0, jn(t, e, 1), y = wo(co);
	}
	let x = y, S;
	if (process.env.NODE_ENV !== "production" && y.patchFlag > 0 && y.patchFlag & 2048 && ([x, S] = aa(y)), b && _ !== !1) {
		let e = Object.keys(b), { shapeFlag: t } = x;
		if (e.length) {
			if (t & 7) s && e.some(o) && (b = ca(b, s)), x = Do(x, b, !1, !0);
			else if (process.env.NODE_ENV !== "production" && !na && x.type !== co) {
				let e = Object.keys(l), t = [], n = [];
				for (let r = 0, i = e.length; r < i; r++) {
					let i = e[r];
					a(i) ? o(i) || t.push(i[2].toLowerCase() + i.slice(3)) : n.push(i);
				}
				n.length && z(`Extraneous non-props attributes (${n.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text or teleport root nodes.`), t.length && z(`Extraneous non-emits event listeners (${t.join(", ")}) were passed to component but could not be automatically inherited because component renders fragment or text root nodes. If the listener is intended to be a component custom event listener only, declare it using the "emits" option.`);
			}
		}
	}
	if (n.dirs && (process.env.NODE_ENV !== "production" && !la(x) && z("Runtime directive used on component with non-element root node. The directives will not function as intended."), x = Do(x, null, !1, !0), x.dirs = x.dirs ? x.dirs.concat(n.dirs) : n.dirs), n.transition) {
		let e = Hr(x.type) && Gr(x) || x;
		process.env.NODE_ENV !== "production" && !la(e) && z("Component inside <Transition> renders non-element root node that cannot be animated."), Kr(e, n.transition);
	}
	return process.env.NODE_ENV !== "production" && S ? S(x) : y = x, kr(v), y;
}
var aa = (e) => {
	let t = e.children, n = e.dynamicChildren, r = oa(t, !1);
	if (!r) return [e, void 0];
	if (process.env.NODE_ENV !== "production" && r.patchFlag > 0 && r.patchFlag & 2048) return aa(r);
	let i = t.indexOf(r), a = n ? n.indexOf(r) : -1;
	return [Ao(r), (r) => {
		t[i] = r, n && (a > -1 ? n[a] = r : r.patchFlag > 0 && (e.dynamicChildren = [...n, r]));
	}];
};
function oa(e, t = !0) {
	let n;
	for (let r = 0; r < e.length; r++) {
		let i = e[r];
		if (vo(i)) {
			if (i.type !== co || i.children === "v-if") {
				if (n) return;
				if (n = i, process.env.NODE_ENV !== "production" && t && n.patchFlag > 0 && n.patchFlag & 2048) return oa(n.children);
			}
		} else return;
	}
	return n;
}
var sa = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, ca = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
}, la = (e) => e.shapeFlag & 7 || e.type === co;
function ua(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (process.env.NODE_ENV !== "production" && (i || s) && $n || t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? da(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (fa(o, r, n) && !ta(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || da(r, o, l) : !!o;
	return !1;
}
function da(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || fa(t, e, a) && !ta(n, a)) return !0;
	}
	return !1;
}
function fa(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !Ce(r, i) : r !== i;
}
function pa({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var ma = {}, ha = () => Object.create(ma), ga = (e) => Object.getPrototypeOf(e) === ma;
function _a(e, t, n, r = !1) {
	let i = {}, a = ha();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), ba(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	process.env.NODE_ENV !== "production" && Ea(t || {}, i, e), e.props = n ? r ? i : /* @__PURE__ */ Gt(i) : e.type.props ? i : a, e.attrs = a;
}
function va(e) {
	for (; e;) {
		if (e.type.__hmrId) return !0;
		e = e.parent;
	}
}
function ya(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ L(i), [c] = e.propsOptions, l = !1;
	if (!(process.env.NODE_ENV !== "production" && va(e)) && (r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (ta(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = D(o);
						i[t] = xa(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		ba(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (u(t, a) || (r = O(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = xa(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
	}
	l && ot(e.attrs, "set", ""), process.env.NODE_ENV !== "production" && Ea(t || {}, i, e);
}
function ba(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (T(t)) continue;
		let l = n[t], d;
		a && u(a, d = D(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : ta(e.emitsOptions, t) || t in i && l === i[t] || (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ L(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = xa(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function xa(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Uo(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === O(n)) && (r = !0));
	}
	return r;
}
var Sa = /* @__PURE__ */ new WeakMap();
function Ca(e, r, i = !1) {
	let a = i ? Sa : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = Ca(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		process.env.NODE_ENV !== "production" && !g(c[e]) && z("props must be strings when using array syntax.", c[e]);
		let n = D(c[e]);
		wa(n) && (l[n] = t);
	}
	else if (c) {
		process.env.NODE_ENV !== "production" && !v(c) && z("invalid props options", c);
		for (let e in c) {
			let t = D(e);
			if (wa(t)) {
				let n = c[e], r = l[t] = d(n) || h(n) ? { type: n } : s({}, n), i = r.type, a = !1, o = !0;
				if (d(i)) for (let e = 0; e < i.length; ++e) {
					let t = i[e], n = h(t) && t.name;
					if (n === "Boolean") {
						a = !0;
						break;
					}
					n === "String" && (o = !1);
				}
				else a = h(i) && i.name === "Boolean";
				r[0] = a, r[1] = o, (a || u(r, "default")) && f.push(t);
			}
		}
	}
	let m = [l, f];
	return v(e) && a.set(e, m), m;
}
function wa(e) {
	return e[0] !== "$" && !T(e) || (process.env.NODE_ENV !== "production" && z(`Invalid prop name: "${e}" is a reserved property.`), !1);
}
function Ta(e) {
	return e === null ? "null" : typeof e == "function" ? e.name || "" : typeof e == "object" && e.constructor && e.constructor.name || "";
}
function Ea(e, t, n) {
	let r = /* @__PURE__ */ L(t), i = n.propsOptions[0], a = Object.keys(e).map((e) => D(e));
	for (let e in i) {
		let t = i[e];
		t != null && Da(e, r[e], t, process.env.NODE_ENV === "production" ? r : /* @__PURE__ */ qt(r), !a.includes(e));
	}
}
function Da(e, t, n, r, i) {
	let { type: a, required: o, validator: s, skipCheck: c } = n;
	if (o && i) z("Missing required prop: \"" + e + "\"");
	else if (t != null || o) {
		if (a != null && a !== !0 && !c) {
			let n = !1, r = d(a) ? a : [a], i = [];
			for (let e = 0; e < r.length && !n; e++) {
				let { valid: a, expectedType: o } = ka(t, r[e]);
				i.push(o || ""), n = a;
			}
			if (!n) {
				z(Aa(e, t, i));
				return;
			}
		}
		s && !s(t, r) && z("Invalid prop: custom validator check failed for prop \"" + e + "\".");
	}
}
var Oa = /* @__PURE__ */ e("String,Number,Boolean,Function,Symbol,BigInt");
function ka(e, t) {
	let n, r = Ta(t);
	if (r === "null") n = e === null;
	else if (Oa(r)) {
		let i = typeof e;
		n = i === r.toLowerCase(), !n && i === "object" && (n = e instanceof t);
	} else n = r === "Object" ? v(e) : r === "Array" ? d(e) : e instanceof t;
	return {
		valid: n,
		expectedType: r
	};
}
function Aa(e, t, n) {
	if (n.length === 0) return `Prop type [] for prop "${e}" won't match anything. Did you mean to use type Array instead?`;
	let r = `Invalid prop: type check failed for prop "${e}". Expected ${n.map(k).join(" | ")}`, i = n[0], a = S(t), o = ja(t, i), s = ja(t, a);
	return n.length === 1 && Ma(i) && Na(i, a) && (r += ` with value ${o}`), r += `, got ${a} `, Ma(a) && (r += `with value ${s}.`), r;
}
function ja(e, t) {
	return _(e) ? e.toString() : t === "String" ? `"${e}"` : t === "Number" ? `${Number(e)}` : `${e}`;
}
function Ma(e) {
	return [
		"string",
		"number",
		"boolean"
	].some((t) => e.toLowerCase() === t);
}
function Na(...e) {
	return e.every((e) => {
		let t = e.toLowerCase();
		return t !== "boolean" && t !== "symbol";
	});
}
var Pa = (e) => e === "_" || e === "_ctx" || e === "$stable", Fa = (e) => d(e) ? e.map(Ao) : [Ao(e)], Ia = (e, t, n) => {
	if (t._n) return t;
	let r = Ar((...r) => (process.env.NODE_ENV !== "production" && zo && !(n === null && Dr) && !(n && n.root !== zo.root) && z(`Slot "${e}" invoked outside of the render function: this will not track dependencies used in the slot. Invoke the slot function inside the render function instead.`), Fa(t(...r))), n);
	return r._c = !1, r;
}, La = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Pa(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = Ia(n, i, r);
		else if (i != null) {
			process.env.NODE_ENV !== "production" && z(`Non-function value encountered for slot "${n}". Prefer function slots for better performance.`);
			let e = Fa(i);
			t[n] = () => e;
		}
	}
}, Ra = (e, t) => {
	process.env.NODE_ENV !== "production" && !ni(e.vnode) && z("Non-function value encountered for default slot. Prefer function slots for better performance.");
	let n = Fa(t);
	e.slots.default = () => n;
}, za = (e, t, n) => {
	for (let r in t) (n || !Pa(r)) && (e[r] = t[r]);
}, Ba = (e, t, n) => {
	let r = e.slots = ha();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (za(r, t, n), n && M(r, "_", e, !0)) : La(t, r);
	} else t && Ra(e, t);
}, Va = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let t = n._;
		t ? process.env.NODE_ENV !== "production" && $n ? (za(a, n, r), ot(e, "set", "$slots")) : r && t === 1 ? o = !1 : za(a, n, r) : (o = !n.$stable, La(n, a)), s = n;
	} else n && (Ra(e, n), s = { default: 1 });
	if (o) for (let e in a) !Pa(e) && s[e] == null && delete a[e];
}, Ha, Ua;
function Wa(e, t) {
	e.appContext.config.performance && Ka() && Ua.mark(`vue-${t}-${e.uid}`), process.env.NODE_ENV !== "production" && Cr(e, t, Ka() ? Ua.now() : Date.now());
}
function Ga(e, t) {
	if (e.appContext.config.performance && Ka()) {
		let n = `vue-${t}-${e.uid}`, r = n + ":end", i = `<${ss(e, e.type)}> ${t}`;
		Ua.mark(r), Ua.measure(i, n, r), Ua.clearMeasures(i), Ua.clearMarks(n), Ua.clearMarks(r);
	}
	process.env.NODE_ENV !== "production" && wr(e, t, Ka() ? Ua.now() : Date.now());
}
function Ka() {
	return Ha === void 0 && (typeof window < "u" && window.performance ? (Ha = !0, Ua = window.performance) : Ha = !1), Ha;
}
function qa() {
	let e = [];
	if (process.env.NODE_ENV !== "production" && e.length) {
		let t = e.length > 1;
		console.warn(`Feature flag${t ? "s" : ""} ${e.join(", ")} ${t ? "are" : "is"} not explicitly defined. You are running the esm-bundler build of Vue, which expects these compile-time feature flags to be globally injected via the bundler config in order to get better tree-shaking in the production bundle.

For more details, see https://link.vuejs.org/feature-flags.`);
	}
}
var Ja = oo;
function Ya(e) {
	return Xa(e);
}
function Xa(e, i) {
	qa();
	let a = ae();
	a.__VUE__ = !0, process.env.NODE_ENV !== "production" && hr(a.__VUE_DEVTOOLS_GLOBAL_HOOK__, a);
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = process.env.NODE_ENV !== "production" && $n ? !1 : !!t.dynamicChildren) => {
		if (e === t) return;
		e && !yo(e, t) && (i = ge(e), de(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case so:
				y(e, t, r, i);
				break;
			case co:
				b(e, t, r, i);
				break;
			case lo:
				e == null ? x(t, r, i, s) : process.env.NODE_ENV !== "production" && S(e, t, r, s);
				break;
			case H:
				A(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? ee(e, t, r, i, a, o, s, c, l) : f & 6 ? j(e, t, r, i, a, o, s, c, l) : f & 64 || f & 128 ? u.process(e, t, r, i, a, o, s, c, l, ve) : process.env.NODE_ENV !== "production" && z("Invalid VNode type:", u, `(${typeof u})`);
		}
		d != null && a ? $r(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && $r(e.ref, null, o, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, S = (e, t, n, r) => {
		if (t.children !== e.children) {
			let i = h(e.anchor);
			w(e), [t.el, t.anchor] = _(t.children, n, i, r);
		} else t.el = e.el, t.anchor = e.anchor;
	}, C = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, w = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, ee = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) te(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), ne(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, te = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && D(e.children, d, null, r, i, Za(e, a), s, u), _ && Mr(e, null, r, "created"), E(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !T(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && Po(f, r, e);
		}
		process.env.NODE_ENV !== "production" && (M(d, "__vnode", e, !0), M(d, "__vueParentComponent", r, !0)), _ && Mr(e, null, r, "beforeMount");
		let v = $a(i, g);
		if (v && g.beforeEnter(d), o(d, t, n), (f = m && m.onVnodeMounted) || v || _) {
			let t = process.env.NODE_ENV !== "production" && $n;
			Ja(() => {
				let n;
				process.env.NODE_ENV !== "production" && (n = er(t));
				try {
					f && Po(f, r, e), v && g.enter(d), _ && Mr(e, null, r, "mounted");
				} finally {
					process.env.NODE_ENV !== "production" && er(n);
				}
			}, i);
		}
	}, E = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (process.env.NODE_ENV !== "production" && n.patchFlag > 0 && n.patchFlag & 2048 && (n = oa(n.children) || n), t === n || ao(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				E(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, D = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? jo(e[l]) : Ao(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, ne = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el;
		process.env.NODE_ENV !== "production" && (l.__vnode = n);
		let { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && Qa(r, !1), (g = h.onVnodeBeforeUpdate) && Po(g, r, n, e), f && Mr(n, e, r, "beforeUpdate"), r && Qa(r, !0), (process.env.NODE_ENV !== "production" && $n || d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length)) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? (O(e.dynamicChildren, d, l, r, i, Za(n, a), o), process.env.NODE_ENV !== "production" && eo(e, n)) : s || ce(e, n, l, null, r, i, Za(n, a), o, !1), u > 0) {
			if (u & 16) k(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && k(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && Ja(() => {
			g && Po(g, r, n, e), f && Mr(n, e, r, "updated");
		}, i);
	}, O = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || io(c), d = u && (c.type === H || !yo(c, l) || c.shapeFlag & 198) ? m(u) : n;
			v(c, l, d, null, r, i, a, o, !0);
		}
	}, k = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !T(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (T(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, A = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		process.env.NODE_ENV !== "production" && ($n || p & 2048) && (p = 0, l = !1, m = null), h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), D(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (O(e.dynamicChildren, m, n, i, a, s, c), process.env.NODE_ENV === "production" ? (t.key != null || i && t === i.subTree) && eo(e, t, !0) : eo(e, t)) : ce(e, t, n, f, i, a, s, c, l);
	}, j = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : N(t, n, r, i, a, o, c) : ie(e, t, c);
	}, N = (e, t, n, r, i, a, o) => {
		let s = e.component = Ro(e, r, i);
		if (process.env.NODE_ENV !== "production" && s.type.__hmrId && rr(s), process.env.NODE_ENV !== "production" && (bn(e), Wa(s, "mount")), ni(e) && (s.ctx.renderer = ve), process.env.NODE_ENV !== "production" && Wa(s, "init"), Yo(s, !1, o), process.env.NODE_ENV !== "production" && Ga(s, "init"), process.env.NODE_ENV !== "production" && $n && (e.el = null), s.asyncDep) {
			if (i && i.registerDep(s, oe, o, a), !e.el) {
				let r = s.subTree = wo(co);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else oe(s, e, t, n, i, a, o);
		process.env.NODE_ENV !== "production" && (xn(), Ga(s, "mount"));
	}, ie = (e, t, n) => {
		let r = t.component = e.component;
		if (ua(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				process.env.NODE_ENV !== "production" && bn(t), t.el = e.el, t.placeholder = e.placeholder, se(r, t, n), process.env.NODE_ENV !== "production" && xn();
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, oe = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = no(e);
					if (n) {
						t && (t.el = c.el, se(e, t, o)), n.asyncDep.then(() => {
							Ja(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				process.env.NODE_ENV !== "production" && bn(t || e.vnode), Qa(e, !1), t ? (t.el = c.el, se(e, t, o)) : t = c, n && re(n), (d = t.props && t.props.onVnodeBeforeUpdate) && Po(d, s, t, c), Qa(e, !0), process.env.NODE_ENV !== "production" && Wa(e, "render");
				let f = ia(e);
				process.env.NODE_ENV !== "production" && Ga(e, "render");
				let p = e.subTree;
				e.subTree = f, process.env.NODE_ENV !== "production" && Wa(e, "patch"), v(p, f, m(p.el), ge(p), e, i, a), process.env.NODE_ENV !== "production" && Ga(e, "patch"), t.el = f.el, u === null && pa(e, f.el), r && Ja(r, i), (d = t.props && t.props.onVnodeUpdated) && Ja(() => Po(d, s, t, c), i), process.env.NODE_ENV !== "production" && yr(e), process.env.NODE_ENV !== "production" && xn();
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = ti(t);
				if (Qa(e, !1), l && re(l), !m && (o = c && c.onVnodeBeforeMount) && Po(o, d, t), Qa(e, !0), s && be) {
					let t = () => {
						process.env.NODE_ENV !== "production" && Wa(e, "render"), e.subTree = ia(e), process.env.NODE_ENV !== "production" && Ga(e, "render"), process.env.NODE_ENV !== "production" && Wa(e, "hydrate"), be(s, e.subTree, e, i, null), process.env.NODE_ENV !== "production" && Ga(e, "hydrate");
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0), process.env.NODE_ENV !== "production" && Wa(e, "render");
					let o = e.subTree = ia(e);
					process.env.NODE_ENV !== "production" && Ga(e, "render"), process.env.NODE_ENV !== "production" && Wa(e, "patch"), v(null, o, n, r, e, i, a), process.env.NODE_ENV !== "production" && Ga(e, "patch"), t.el = o.el;
				}
				if (u && Ja(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					Ja(() => Po(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && ti(d.vnode) && d.vnode.shapeFlag & 256) && e.a && Ja(e.a, i), e.isMounted = !0, process.env.NODE_ENV !== "production" && vr(e), t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Ne(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => Un(u), Qa(e, !0), process.env.NODE_ENV !== "production" && (c.onTrack = e.rtc ? (t) => re(e.rtc, t) : void 0, c.onTrigger = e.rtg ? (t) => re(e.rtg, t) : void 0), l();
	}, se = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, ya(e, t.props, r, n), Va(e, t.children, n), Je(), Kn(e), Ye();
	}, ce = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				ue(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				le(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && he(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? ue(l, d, n, r, i, a, o, s, c) : he(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && D(d, n, r, i, a, o, s, c));
	}, le = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? jo(t[p]) : Ao(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? he(e, a, o, !0, !1, f) : D(t, r, i, a, o, s, c, l, f);
	}, ue = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? jo(t[u]) : Ao(t[u]);
			if (yo(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? jo(t[p]) : Ao(t[p]);
			if (yo(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? jo(t[u]) : Ao(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) de(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? jo(t[u]) : Ao(t[u]);
				e.key != null && (process.env.NODE_ENV !== "production" && g.has(e.key) && z("Duplicate keys found during update:", JSON.stringify(e.key), "Make sure keys are unique."), g.set(e.key, u));
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					de(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && yo(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? de(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let w = x ? to(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || io(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? P(n, r, p, 2) : _--);
			}
		}
	}, P = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) P(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, ve);
		else if (c === H) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) P(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === lo) C(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[Ur] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), Ja(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[Ur];
					a._isLeaving && a[Ur](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, de = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (Je(), $r(s, null, n, e, !0), Ye()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !ti(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Po(_, t, e), u & 6) me(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Mr(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, ve, r) : l && !l.hasOnce && (a !== H || d > 0 && d & 64) ? he(l, t, n, !1, !0) : (a === H && d & 384 || !i && u & 16) && he(c, t, n), r && fe(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && Ja(() => {
			_ && Po(_, t, e), h && Mr(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, fe = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === H;
		if (a && !i) {
			pe(n, r);
			return;
		}
		if (t === lo) {
			w(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? qr(e) : e, c = () => {
			a ? m(n) && pe(n, r) : s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (o && o.shapeFlag & 1 && i && !i.persisted) {
			let { leave: e, delayLeave: t } = i, n = o.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, pe = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, me = (e, t, n) => {
		process.env.NODE_ENV !== "production" && e.type.__hmrId && ir(e);
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		ro(c), ro(l), r && re(r), i.stop(), a ? (a.flags |= 8, de(o, e, t, n)) : e.vnode.el && o && (o.transition = e.vnode.transition, de(o, e, t, n)), s && Ja(s, t), Ja(() => {
			e.isUnmounted = !0;
		}, t), process.env.NODE_ENV !== "production" && xr(e);
	}, he = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) de(e[o], t, n, r, i);
	}, ge = (e) => {
		if (e.shapeFlag & 6) return ge(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Vr];
		return n ? h(n) : t;
	}, _e = (e, t, n) => {
		Yn(() => {
			e == null ? t._vnode && de(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : Lo());
	}, ve = {
		p: v,
		um: de,
		m: P,
		r: fe,
		mt: N,
		mc: D,
		pc: ce,
		pbc: O,
		n: ge,
		o: e
	}, ye, be;
	return i && ([ye, be] = i(ve)), {
		render: _e,
		hydrate: ye,
		createApp: Yi(_e, ye)
	};
}
function Za({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Qa({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function $a(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function eo(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = jo(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && eo(t, a)), a.type === so && (a.patchFlag === -1 && (a = i[e] = jo(a)), a.el = t.el), a.type === co && !a.el && (a.el = t.el), process.env.NODE_ENV !== "production" && a.el && (a.el.__vnode = a);
	}
}
function to(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function no(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : no(t);
}
function ro(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function io(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? io(t.subTree) : null;
}
var ao = (e) => e.__isSuspense;
function oo(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : Gn(e);
}
var H = /* @__PURE__ */ Symbol.for("v-fgt"), so = /* @__PURE__ */ Symbol.for("v-txt"), co = /* @__PURE__ */ Symbol.for("v-cmt"), lo = /* @__PURE__ */ Symbol.for("v-stc"), uo = [], fo = null;
function U(e = !1) {
	uo.push(fo = e ? null : []);
}
function po() {
	uo.pop(), fo = uo[uo.length - 1] || null;
}
var mo = 1;
function ho(e, t = !1) {
	mo += e, e < 0 && fo && t && (fo.hasOnce = !0);
}
function go(e) {
	return e.dynamicChildren = mo > 0 ? fo || n : null, po(), mo > 0 && fo && fo.push(e), e;
}
function W(e, t, n, r, i, a) {
	return go(G(e, t, n, r, i, a, !0));
}
function _o(e, t, n, r, i) {
	return go(wo(e, t, n, r, i, !0));
}
function vo(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function yo(e, t) {
	if (process.env.NODE_ENV !== "production" && t.shapeFlag & 6 && e.component) {
		let n = tr.get(t.type);
		if (n && n.has(e.component)) return e.shapeFlag &= -257, t.shapeFlag &= -513, !1;
	}
	return e.type === t.type && e.key === t.key;
}
var bo = (...e) => To(...e), xo = ({ key: e }) => e ?? null, So = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ nn(e) || h(e) ? {
	i: Dr,
	r: e,
	k: t,
	f: !!n
} : e);
function G(e, t = null, n = null, r = 0, i = null, a = e === H ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && xo(t),
		ref: t && So(t),
		scopeId: Or,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: Dr
	};
	if (s ? (Mo(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), process.env.NODE_ENV !== "production" && c.key !== c.key && z("VNode created with invalid key (NaN). VNode type:", c.type), process.env.NODE_ENV !== "production" && t && c.shapeFlag & 1) {
		let e = t.innerHTML == null ? t.textContent == null ? null : "textContent" : "innerHTML";
		e && Co(c.children) && z(`The \`${e}\` prop on <${c.type}> will override its children. Remove either the \`${e}\` prop or the children.`);
	}
	return mo > 0 && !o && fo && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && fo.push(c), c;
}
function Co(e) {
	return g(e) ? e !== "" : d(e) ? e.length > 0 : !1;
}
var wo = process.env.NODE_ENV === "production" ? To : bo;
function To(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== yi || (process.env.NODE_ENV !== "production" && !e && z(`Invalid vnode type when creating vnode: ${e}.`), e = co), vo(e)) {
		let r = Do(e, t, !0);
		return n && Mo(r, n), mo > 0 && !a && fo && (r.shapeFlag & 6 ? fo[fo.indexOf(e)] = r : fo.push(r)), r.patchFlag = -2, r;
	}
	if (cs(e) && (e = e.__vccOpts), t) {
		t = Eo(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = P(e)), v(n) && (/* @__PURE__ */ Qt(n) && !d(n) && (n = s({}, n)), t.style = oe(n));
	}
	let o = g(e) ? 1 : ao(e) ? 128 : Hr(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return process.env.NODE_ENV !== "production" && o & 4 && /* @__PURE__ */ Qt(e) && (e = /* @__PURE__ */ L(e), z("Vue received a Component that was made a reactive object. This can lead to unnecessary performance overhead and should be avoided by marking the component with `markRaw` or using `shallowRef` instead of `ref`.", "\nComponent that was made reactive: ", e)), G(e, t, n, r, i, o, a, !0);
}
function Eo(e) {
	return e ? /* @__PURE__ */ Qt(e) || ga(e) ? s({}, e) : e : null;
}
function Do(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? No(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && xo(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(So(t)) : [a, So(t)] : So(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: process.env.NODE_ENV !== "production" && o === -1 && d(s) ? s.map(Oo) : s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== H ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && Do(e.ssContent),
		ssFallback: e.ssFallback && Do(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && Kr(u, c.clone(u)), u;
}
function Oo(e) {
	let t = Do(e);
	return d(e.children) && (t.children = e.children.map(Oo)), t;
}
function K(e = " ", t = 0) {
	return wo(so, null, e, t);
}
function ko(e, t) {
	let n = wo(lo, null, e);
	return n.staticCount = t, n;
}
function q(e = "", t = !1) {
	return t ? (U(), _o(co, null, e)) : wo(co, null, e);
}
function Ao(e) {
	return e == null || typeof e == "boolean" ? wo(co) : d(e) ? wo(H, null, e.slice()) : vo(e) ? jo(e) : wo(so, null, String(e));
}
function jo(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Do(e);
}
function Mo(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Mo(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !ga(t) ? t._ctx = Dr : r === 3 && Dr && (Dr.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			Mo(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: Dr
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [K(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function No(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = P([t.class, r.class]));
		else if (e === "style") t.style = oe([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Po(e, t, n, r = null) {
	An(e, t, 7, [n, r]);
}
var Fo = qi(), Io = 0;
function Lo() {
	return Io;
}
function Ro(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || Fo, o = {
		uid: Io++,
		vnode: e,
		type: i,
		parent: n,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new Ae(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: n ? n.provides : Object.create(a.provides),
		ids: n ? n.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: Ca(i, a),
		emitsOptions: ea(i, a),
		emit: null,
		emitted: null,
		propsDefaults: t,
		inheritAttrs: i.inheritAttrs,
		ctx: t,
		data: t,
		props: t,
		attrs: t,
		slots: t,
		refs: t,
		setupState: t,
		setupContext: null,
		suspense: r,
		suspenseId: r ? r.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = process.env.NODE_ENV === "production" ? { _: o } : Di(o), o.root = n ? n.root : o, o.emit = Qi.bind(null, o), e.ce && e.ce(o), o;
}
var zo = null, Bo = () => zo || Dr, Vo, Ho;
{
	let e = ae(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	Vo = t("__VUE_INSTANCE_SETTERS__", (e) => zo = e), Ho = t("__VUE_SSR_SETTERS__", (e) => Jo = e);
}
var Uo = (e) => {
	let t = zo;
	return Vo(e), e.scope.on(), () => {
		e.scope.off(), Vo(t);
	};
}, Wo = () => {
	zo && zo.scope.off(), Vo(null);
}, Go = /* @__PURE__ */ e("slot,component");
function Ko(e, { isNativeTag: t }) {
	(Go(e) || t(e)) && z("Do not use built-in or reserved HTML elements as component id: " + e);
}
function qo(e) {
	return e.vnode.shapeFlag & 4;
}
var Jo = !1;
function Yo(e, t = !1, n = !1) {
	t && Ho(t);
	let { props: r, children: i } = e.vnode, a = qo(e);
	_a(e, r, a, t), Ba(e, i, n || t);
	let o = a ? Xo(e, t) : void 0;
	return t && Ho(!1), o;
}
function Xo(e, t) {
	let n = e.type;
	if (process.env.NODE_ENV !== "production") {
		if (n.name && Ko(n.name, e.appContext.config), n.components) {
			let t = Object.keys(n.components);
			for (let n = 0; n < t.length; n++) Ko(t[n], e.appContext.config);
		}
		if (n.directives) {
			let e = Object.keys(n.directives);
			for (let t = 0; t < e.length; t++) jr(e[t]);
		}
		n.compilerOptions && Qo() && z("\"compilerOptions\" is only supported when using a build of Vue that includes the runtime compiler. Since you are using a runtime-only build, the options should be passed via your build tool config instead.");
	}
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Ei), process.env.NODE_ENV !== "production" && Oi(e);
	let { setup: r } = n;
	if (r) {
		Je();
		let i = e.setupContext = r.length > 1 ? ns(e) : null, a = Uo(e), o = kn(r, e, 0, [process.env.NODE_ENV === "production" ? e.props : /* @__PURE__ */ qt(e.props), i]), s = y(o);
		if (Ye(), a(), (s || e.sp) && !ti(e) && Yr(e), s) {
			if (o.then(Wo, Wo), t) return o.then((n) => {
				Ho(!0);
				try {
					Zo(e, n, t);
				} finally {
					Ho(!1);
				}
			}).catch((t) => {
				jn(t, e, 0);
			});
			e.asyncDep = o, process.env.NODE_ENV !== "production" && !e.suspense && z(`Component <${ss(e, n)}>: setup function returned a promise, but no <Suspense> boundary was found in the parent component tree. A component with async setup() must be nested in a <Suspense> in order to be rendered.`);
		} else Zo(e, o, t);
	} else $o(e, t);
}
function Zo(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) ? (process.env.NODE_ENV !== "production" && vo(t) && z("setup() should not return VNodes directly - return a render function instead."), process.env.NODE_ENV !== "production" && (e.devtoolsRawSetupState = t), e.setupState = un(t), process.env.NODE_ENV !== "production" && ki(e)) : process.env.NODE_ENV !== "production" && t !== void 0 && z(`setup() should return an object. Received: ${t === null ? "null" : typeof t}`), $o(e, n);
}
var Qo = () => !0;
function $o(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
	{
		let t = Uo(e);
		Je();
		try {
			Ni(e);
		} finally {
			Ye(), t();
		}
	}
	process.env.NODE_ENV !== "production" && !i.render && e.render === r && !t && (i.template ? z("Component provided template option but runtime compilation is not supported in this build of Vue. Configure your bundler to alias \"vue\" to \"vue/dist/vue.esm-bundler.js\".") : z("Component is missing template or render function: ", i));
}
var es = process.env.NODE_ENV === "production" ? { get(e, t) {
	return at(e, "get", ""), e[t];
} } : {
	get(e, t) {
		return ra(), at(e, "get", ""), e[t];
	},
	set() {
		return z("setupContext.attrs is readonly."), !1;
	},
	deleteProperty() {
		return z("setupContext.attrs is readonly."), !1;
	}
};
function ts(e) {
	return new Proxy(e.slots, { get(t, n) {
		return at(e, "get", "$slots"), t[n];
	} });
}
function ns(e) {
	let t = (t) => {
		if (process.env.NODE_ENV !== "production" && (e.exposed && z("expose() should be called only once per setup()."), t != null)) {
			let e = typeof t;
			e === "object" && (d(t) ? e = "array" : /* @__PURE__ */ nn(t) && (e = "ref")), e !== "object" && z(`expose() should be passed a plain object, received ${e}.`);
		}
		e.exposed = t || {};
	};
	if (process.env.NODE_ENV !== "production") {
		let n, r;
		return Object.freeze({
			get attrs() {
				return n ||= new Proxy(e.attrs, es);
			},
			get slots() {
				return r ||= ts(e);
			},
			get emit() {
				return (t, ...n) => e.emit(t, ...n);
			},
			expose: t
		});
	}
	return {
		attrs: new Proxy(e.attrs, es),
		slots: e.slots,
		emit: e.emit,
		expose: t
	};
}
function rs(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(un($t(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in Ci) return Ci[n](e);
		},
		has(e, t) {
			return t in e || t in Ci;
		}
	}) : e.proxy;
}
var is = /(?:^|[-_])\w/g, as = (e) => e.replace(is, (e) => e.toUpperCase()).replace(/[-_]/g, "");
function os(e, t = !0) {
	return h(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function ss(e, t, n = !1) {
	let r = os(t);
	if (!r && t.__file) {
		let e = t.__file.match(/([^/\\]+)\.\w+$/);
		e && (r = e[1]);
	}
	if (!r && e) {
		let n = (e) => {
			for (let n in e) if (e[n] === t) return n;
		};
		r = n(e.components) || e.parent && n(e.parent.type.components) || n(e.appContext.components);
	}
	return r ? as(r) : n ? "App" : "Anonymous";
}
function cs(e) {
	return h(e) && "__vccOpts" in e;
}
var J = (e, t) => {
	let n = /* @__PURE__ */ fn(e, t, Jo);
	if (process.env.NODE_ENV !== "production") {
		let e = Bo();
		e && e.appContext.config.warnRecursiveComputed && (n._warnRecursive = !0);
	}
	return n;
};
function ls() {
	if (process.env.NODE_ENV === "production" || typeof window > "u") return;
	let e = { style: "color:#3ba776" }, n = { style: "color:#1677ff" }, r = { style: "color:#f5222d" }, i = { style: "color:#eb2f96" }, a = {
		__vue_custom_formatter: !0,
		header(t) {
			if (!v(t)) return null;
			if (t.__isVue) return [
				"div",
				e,
				"VueInstance"
			];
			if (/* @__PURE__ */ nn(t)) {
				Je();
				let n = t.value;
				return Ye(), [
					"div",
					{},
					[
						"span",
						e,
						p(t)
					],
					"<",
					l(n),
					">"
				];
			}
			return /* @__PURE__ */ Yt(t) ? [
				"div",
				{},
				[
					"span",
					e,
					/* @__PURE__ */ Zt(t) ? "ShallowReactive" : "Reactive"
				],
				"<",
				l(t),
				`>${/* @__PURE__ */ Xt(t) ? " (readonly)" : ""}`
			] : /* @__PURE__ */ Xt(t) ? [
				"div",
				{},
				[
					"span",
					e,
					/* @__PURE__ */ Zt(t) ? "ShallowReadonly" : "Readonly"
				],
				"<",
				l(t),
				">"
			] : null;
		},
		hasBody(e) {
			return e && e.__isVue;
		},
		body(e) {
			if (e && e.__isVue) return [
				"div",
				{},
				...o(e.$)
			];
		}
	};
	function o(e) {
		let n = [];
		e.type.props && e.props && n.push(c("props", /* @__PURE__ */ L(e.props))), e.setupState !== t && n.push(c("setup", e.setupState)), e.data !== t && n.push(c("data", /* @__PURE__ */ L(e.data)));
		let r = u(e, "computed");
		r && n.push(c("computed", r));
		let a = u(e, "inject");
		return a && n.push(c("injected", a)), n.push([
			"div",
			{},
			[
				"span",
				{ style: i.style + ";opacity:0.66" },
				"$ (internal): "
			],
			["object", { object: e }]
		]), n;
	}
	function c(e, t) {
		return t = s({}, t), Object.keys(t).length ? [
			"div",
			{ style: "line-height:1.25em;margin-bottom:0.6em" },
			[
				"div",
				{ style: "color:#476582" },
				e
			],
			[
				"div",
				{ style: "padding-left:1.25em" },
				...Object.keys(t).map((e) => [
					"div",
					{},
					[
						"span",
						i,
						e + ": "
					],
					l(t[e], !1)
				])
			]
		] : ["span", {}];
	}
	function l(e, t = !0) {
		return typeof e == "number" ? [
			"span",
			n,
			e
		] : typeof e == "string" ? [
			"span",
			r,
			JSON.stringify(e)
		] : typeof e == "boolean" ? [
			"span",
			i,
			e
		] : v(e) ? ["object", { object: t ? /* @__PURE__ */ L(e) : e }] : [
			"span",
			r,
			String(e)
		];
	}
	function u(e, t) {
		let n = e.type;
		if (h(n)) return;
		let r = {};
		for (let i in e.ctx) f(n, i, t) && (r[i] = e.ctx[i]);
		return r;
	}
	function f(e, t, n) {
		let r = e[n];
		if (d(r) && r.includes(t) || v(r) && t in r || e.extends && f(e.extends, t, n) || e.mixins && e.mixins.some((e) => f(e, t, n))) return !0;
	}
	function p(e) {
		return /* @__PURE__ */ Zt(e) ? "ShallowRef" : e.effect ? "ComputedRef" : "Ref";
	}
	window.devtoolsFormatters ? window.devtoolsFormatters.push(a) : window.devtoolsFormatters = [a];
}
var us = "3.5.44", ds = process.env.NODE_ENV === "production" ? r : z;
process.env.NODE_ENV, process.env.NODE_ENV;
// node_modules/.pnpm/@vue+runtime-dom@3.5.44/node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var fs = void 0, ps = typeof window < "u" && window.trustedTypes;
if (ps) try {
	fs = /* @__PURE__ */ ps.createPolicy("vue", { createHTML: (e) => e });
} catch (e) {
	process.env.NODE_ENV !== "production" && ds(`Error creating trusted types policy: ${e}`);
}
var ms = fs ? (e) => fs.createHTML(e) : (e) => e, hs = "http://www.w3.org/2000/svg", gs = "http://www.w3.org/1998/Math/MathML", _s = typeof document < "u" ? document : null, vs = _s && /* @__PURE__ */ _s.createElement("template"), ys = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? _s.createElementNS(hs, e) : t === "mathml" ? _s.createElementNS(gs, e) : n ? _s.createElement(e, { is: n }) : _s.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => _s.createTextNode(e),
	createComment: (e) => _s.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => _s.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			vs.innerHTML = ms(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = vs.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, bs = /* @__PURE__ */ Symbol("_vtc");
function xs(e, t, n) {
	let r = e[bs];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Ss = /* @__PURE__ */ Symbol("_vod"), Cs = /* @__PURE__ */ Symbol("_vsh"), ws = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[Ss] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Ts(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), Ts(e, !0), r.enter(e)) : r.leave(e, () => {
			Ts(e, !1);
		}) : Ts(e, t));
	},
	beforeUnmount(e, { value: t }) {
		Ts(e, t);
	}
};
function Ts(e, t) {
	e.style.display = t ? e[Ss] : "none", e[Cs] = !t;
}
var Es = /* @__PURE__ */ Symbol(process.env.NODE_ENV === "production" ? "" : "CSS_VAR_TEXT"), Ds = /(?:^|;)\s*display\s*:/;
function Os(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) {
			if (g(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? js(r, t, "");
			}
			else for (let e in t) n[e] ?? js(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? js(r, i, "") : Fs(e, i, !g(t) && t ? t[i] : void 0, o) || js(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[Es];
			e && (n += ";" + e), r.cssText = n, a = Ds.test(n);
		}
	} else t && e.removeAttribute("style");
	Ss in e && (i && t === n || (e[Ss] = a ? r.display : ""), e[Cs] && (r.display = "none"));
}
var ks = /[^\\];\s*$/, As = /\s*!important$/;
function js(e, t, n) {
	if (d(n)) n.forEach((n) => js(e, t, n));
	else if (n ??= "", process.env.NODE_ENV !== "production" && ks.test(n) && ds(`Unexpected semicolon at the end of '${t}' style value: '${n}'`), t.startsWith("--")) As.test(n) ? e.setProperty(t, n.replace(As, ""), "important") : e.setProperty(t, n);
	else {
		let r = Ps(e, t);
		As.test(n) ? e.setProperty(O(r), n.replace(As, ""), "important") : e[r] = n;
	}
}
var Ms = [
	"Webkit",
	"Moz",
	"ms"
], Ns = {};
function Ps(e, t) {
	let n = Ns[t];
	if (n) return n;
	let r = D(t);
	if (r !== "filter" && r in e) return Ns[t] = r;
	r = k(r);
	for (let n = 0; n < Ms.length; n++) {
		let i = Ms[n] + r;
		if (i in e) return Ns[t] = i;
	}
	return t;
}
function Fs(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var Is = "http://www.w3.org/1999/xlink";
function Ls(e, t, n, r, i, a = _e(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Is, t.slice(6, t.length)) : e.setAttributeNS(Is, t, n) : n == null || a && !ve(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function Rs(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? ms(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = ve(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch (e) {
		process.env.NODE_ENV !== "production" && !o && ds(`Failed setting prop "${t}" on <${a.toLowerCase()}>: value ${n} is invalid.`, e);
	}
	o && e.removeAttribute(i || t);
}
function zs(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Bs(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var Vs = /* @__PURE__ */ Symbol("_vei");
function Hs(e, t, n, r, i = null) {
	let a = e[Vs] || (e[Vs] = {}), o = a[t];
	if (r && o) o.value = process.env.NODE_ENV === "production" ? r : Xs(r, t);
	else {
		let [n, s] = Gs(t);
		r ? zs(e, n, a[t] = Ys(process.env.NODE_ENV === "production" ? r : Xs(r, t), i), s) : o && (Bs(e, n, o, s), a[t] = void 0);
	}
}
var Us = /(Once|Passive|Capture)$/, Ws = /^on:?(?:Once|Passive|Capture)$/;
function Gs(e) {
	let t, n;
	for (; (n = e.match(Us)) && !Ws.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : O(e.slice(2)), t];
}
var Ks = 0, qs = /* @__PURE__ */ Promise.resolve(), Js = () => Ks ||= (qs.then(() => Ks = 0), Date.now());
function Ys(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (d(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && An(e, t, 5, a);
			}
		} else An(r, t, 5, [e]);
	};
	return n.value = e, n.attached = Js(), n;
}
function Xs(e, t) {
	return h(e) || d(e) ? e : (ds(`Wrong type passed as event handler to ${t} - did you forget @ or : in front of your prop?
Expected function or array of functions, received type ${typeof e}.`), r);
}
var Zs = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, Qs = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? xs(e, r, c) : t === "style" ? Os(e, n, r) : a(t) ? o(t) || Hs(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : $s(e, t, r, c)) ? (Rs(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Ls(e, t, r, c, s, t !== "value")) : e._isVueCE && (ec(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? Rs(e, D(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Ls(e, t, r, c));
};
function $s(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && Zs(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return Zs(t) && g(n) ? !1 : t in e;
}
function ec(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = D(t);
	return Array.isArray(n) ? n.some((e) => D(e) === r) : Object.keys(n).some((e) => D(e) === r);
}
var tc = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => re(t, e) : t;
};
function nc(e) {
	e.target.composing = !0;
}
function rc(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var ic = /* @__PURE__ */ Symbol("_assign"), ac = /* @__PURE__ */ Symbol("_initialValue");
function oc(e, t, n) {
	return t && (e = e.trim()), n && (e = N(e)), e;
}
var Y = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[ac] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[ac] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[ic] = tc(i);
		let a = r || i.props && i.props.type === "number";
		zs(e, t ? "change" : "input", (t) => {
			t.target.composing || e[ic](oc(e.value, n, a));
		}), (n || a) && zs(e, "change", () => {
			e.value = oc(e.value, n, a);
		}), t || (zs(e, "compositionstart", nc), zs(e, "compositionend", rc), zs(e, "change", rc));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[ac];
		delete e[ac], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[ic](oc(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[ic] = tc(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? N(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, sc = {
	created(e, { value: t }, n) {
		e.checked = Ce(t, n.props.value), e[ic] = tc(n), zs(e, "change", () => {
			e[ic](dc(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[ic] = tc(r), t !== n && (e.checked = Ce(t, r.props.value));
	}
}, cc = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, zs(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? N(dc(e)) : dc(e)), r = e.multiple, i = r ? p(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? d(i) ? t.slice() : t : i];
			try {
				e[ic](i);
			} finally {
				Vn(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[ic] = tc(r);
	},
	mounted(e, { value: t }) {
		uc(e, t);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[ic] = tc(n);
	},
	updated(e, { value: t }) {
		let n = e._pendingValue;
		e._pendingValue = void 0, n && n[0] === e.multiple && lc(t, n[1], n[0]) || uc(e, t);
	}
};
function lc(e, t, n) {
	if (!n || d(e)) return Ce(e, t);
	if (p(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function uc(e, t) {
	let n = e.multiple, r = d(t);
	if (n && !r && !p(t)) process.env.NODE_ENV !== "production" && ds(`<select multiple v-model> expects an Array or Set value for its binding, but got ${Object.prototype.toString.call(t).slice(8, -1)}.`);
	else {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = dc(a);
			if (n) {
				if (r) {
					let e = typeof o;
					a.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(o)) : we(t, o) > -1;
				} else a.selected = t.has(o);
			} else if (Ce(dc(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function dc(e) {
	return "_value" in e ? e._value : e.value;
}
var fc = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], pc = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => fc.some((n) => e[`${n}Key`] && !t.includes(n))
}, mc = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = pc[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, hc = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, gc = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = O(n.key);
		if (t.some((e) => e === r || hc[e] === r)) return e(n);
	}));
}, _c = /* @__PURE__ */ s({ patchProp: Qs }, ys), vc;
function yc() {
	return vc ||= Ya(_c);
}
var bc = ((...e) => {
	let t = yc().createApp(...e);
	process.env.NODE_ENV !== "production" && (Sc(t), Cc(t));
	let { mount: n } = t;
	return t.mount = (e) => {
		let r = wc(e);
		if (!r) return;
		let i = t._component;
		h(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, xc(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function xc(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Sc(e) {
	Object.defineProperty(e.config, "isNativeTag", {
		value: (e) => me(e) || he(e) || ge(e),
		writable: !1
	});
}
function Cc(e) {
	if (Qo()) {
		let t = e.config.isCustomElement;
		Object.defineProperty(e.config, "isCustomElement", {
			get() {
				return t;
			},
			set() {
				ds("The `isCustomElement` config option is deprecated. Use `compilerOptions.isCustomElement` instead.");
			}
		});
		let n = e.config.compilerOptions, r = "The `compilerOptions` config option is only respected when using a build of Vue.js that includes the runtime compiler (aka \"full build\"). Since you are using the runtime-only build, `compilerOptions` must be passed to `@vue/compiler-dom` in the build setup instead.\n- For vue-loader: pass it via vue-loader's `compilerOptions` loader option.\n- For vue-cli: see https://cli.vuejs.org/guide/webpack.html#modifying-options-of-a-loader\n- For vite: pass it via @vitejs/plugin-vue options. See https://github.com/vitejs/vite-plugin-vue/tree/main/packages/plugin-vue#example-for-passing-options-to-vuecompiler-sfc";
		Object.defineProperty(e.config, "compilerOptions", {
			get() {
				return ds(r), n;
			},
			set() {
				ds(r);
			}
		});
	}
}
function wc(e) {
	if (g(e)) {
		let t = document.querySelector(e);
		return process.env.NODE_ENV !== "production" && !t && ds(`Failed to mount app: mount target selector "${e}" returned null.`), t;
	}
	return process.env.NODE_ENV !== "production" && window.ShadowRoot && e instanceof window.ShadowRoot && e.mode === "closed" && ds("mounting on a ShadowRoot with `{mode: \"closed\"}` may lead to unpredictable bugs"), e;
}
// node_modules/.pnpm/vue@3.5.44_typescript@5.7.3/node_modules/vue/dist/vue.runtime.esm-bundler.js
function Tc() {
	ls();
}
process.env.NODE_ENV !== "production" && Tc();
// src/mock/data.ts
var Ec = [
	{
		area_id: "living_room",
		name: "Living Room"
	},
	{
		area_id: "kitchen",
		name: "Kitchen"
	},
	{
		area_id: "bedroom",
		name: "Bedroom"
	},
	{
		area_id: "office",
		name: "Office"
	},
	{
		area_id: "hallway",
		name: "Hallway"
	}
], Dc = [
	{
		entity_id: "light.living_room_cove",
		name: "Cove LED Strip",
		area_id: "living_room",
		area_name: "Living Room",
		state: "on",
		supported_color_modes: ["color_temp"],
		min_color_temp_kelvin: 2e3,
		max_color_temp_kelvin: 6500
	},
	{
		entity_id: "light.living_room_ceiling",
		name: "Ceiling Downlights",
		area_id: "living_room",
		area_name: "Living Room",
		state: "on",
		supported_color_modes: ["color_temp"],
		min_color_temp_kelvin: 2200,
		max_color_temp_kelvin: 5e3
	},
	{
		entity_id: "light.living_room_floor_lamp",
		name: "Reading Floor Lamp",
		area_id: "living_room",
		area_name: "Living Room",
		state: "on",
		supported_color_modes: ["color_temp"],
		min_color_temp_kelvin: 2e3,
		max_color_temp_kelvin: 4e3
	},
	{
		entity_id: "light.living_room_accent",
		name: "Artwork Spotlight",
		area_id: "living_room",
		area_name: "Living Room",
		state: "off",
		supported_color_modes: ["brightness"],
		min_color_temp_kelvin: 2700,
		max_color_temp_kelvin: 2700
	},
	{
		entity_id: "light.kitchen_spots",
		name: "Main Spotlights",
		area_id: "kitchen",
		area_name: "Kitchen",
		state: "off",
		supported_color_modes: ["color_temp"],
		min_color_temp_kelvin: 2200,
		max_color_temp_kelvin: 5e3
	},
	{
		entity_id: "light.kitchen_counter_strip",
		name: "Counter Under-Cabinet Strip",
		area_id: "kitchen",
		area_name: "Kitchen",
		state: "off",
		supported_color_modes: ["color_temp"],
		min_color_temp_kelvin: 2e3,
		max_color_temp_kelvin: 6500
	},
	{
		entity_id: "light.kitchen_island_pendants",
		name: "Island Pendants",
		area_id: "kitchen",
		area_name: "Kitchen",
		state: "off",
		supported_color_modes: ["color_temp"],
		min_color_temp_kelvin: 1800,
		max_color_temp_kelvin: 4e3
	},
	{
		entity_id: "light.bedroom_pendants",
		name: "Bedside Pendants",
		area_id: "bedroom",
		area_name: "Bedroom",
		state: "off",
		supported_color_modes: ["color_temp"],
		min_color_temp_kelvin: 1800,
		max_color_temp_kelvin: 3500
	},
	{
		entity_id: "light.bedroom_ceiling",
		name: "Main Ceiling Fixture",
		area_id: "bedroom",
		area_name: "Bedroom",
		state: "off",
		supported_color_modes: ["color_temp"],
		min_color_temp_kelvin: 2200,
		max_color_temp_kelvin: 4500
	},
	{
		entity_id: "light.office_desk_lamp",
		name: "Desk Task Lamp",
		area_id: "office",
		area_name: "Office",
		state: "off",
		supported_color_modes: ["color_temp"],
		min_color_temp_kelvin: 2200,
		max_color_temp_kelvin: 6500
	},
	{
		entity_id: "light.office_wall_washers",
		name: "Back Wall Washers",
		area_id: "office",
		area_name: "Office",
		state: "off",
		supported_color_modes: ["color_temp"],
		min_color_temp_kelvin: 2e3,
		max_color_temp_kelvin: 5e3
	},
	{
		entity_id: "light.hallway_nightlight",
		name: "Hallway Recessed Light",
		area_id: "hallway",
		area_name: "Hallway",
		state: "off",
		supported_color_modes: ["color_temp"],
		min_color_temp_kelvin: 1800,
		max_color_temp_kelvin: 3500
	}
], Oc = [
	{
		device_id: "mock_z2m_living_dimmer",
		name: "Living Room Wall Dimmer",
		topic: "zigbee2mqtt/living_room_wall_dimmer",
		manufacturer: "Signify Netherlands B.V.",
		model: "RWL022",
		area_id: "living_room",
		area_name: "Living Room",
		recommended_profile: "hue_dimmer"
	},
	{
		device_id: "mock_z2m_kitchen_remote",
		name: "Kitchen STYRBAR Remote",
		topic: "zigbee2mqtt/kitchen_styrbar_remote",
		manufacturer: "IKEA",
		model: "E2002",
		area_id: "kitchen",
		area_name: "Kitchen",
		recommended_profile: "ikea_styrbar"
	},
	{
		device_id: "mock_z2m_bedroom_dimmer",
		name: "Bedroom Bedside Dimmer",
		topic: "zigbee2mqtt/bedroom_rodret_dimmer",
		manufacturer: "IKEA",
		model: "E2201",
		area_id: "bedroom",
		area_name: "Bedroom",
		recommended_profile: "ikea_2button"
	},
	{
		device_id: "mock_z2m_office_remote",
		name: "Office 5-Button Remote",
		topic: "zigbee2mqtt/office_5button_remote",
		manufacturer: "IKEA",
		model: "E1810",
		area_id: "office",
		area_name: "Office",
		recommended_profile: "ikea_5button"
	},
	{
		device_id: "mock_z2m_hallway_button",
		name: "Hallway Scene Button",
		topic: "zigbee2mqtt/hallway_scene_button",
		manufacturer: "Generic",
		model: "SW-01",
		area_id: "hallway",
		area_name: "Hallway",
		recommended_profile: "custom"
	}
], kc = {
	curves: {
		gu10_warm_glow: {
			name: "gu10_warm_glow",
			lights: ["light.living_room_ceiling", "light.kitchen_spots"],
			points: [
				[1, 2200],
				[40, 2700],
				[100, 4e3]
			]
		},
		cove_ambient_led: {
			name: "cove_ambient_led",
			lights: ["light.living_room_cove", "light.kitchen_counter_strip"],
			points: [
				[1, 2e3],
				[50, 2600],
				[100, 3500]
			]
		},
		reading_warmth: {
			name: "reading_warmth",
			lights: ["light.living_room_floor_lamp"],
			points: [
				[1, 1900],
				[30, 2200],
				[80, 2800],
				[100, 3200]
			]
		}
	},
	brightness_curves: {
		living_room_accent: {
			name: "living_room_accent",
			lights: ["light.living_room_cove"],
			points: [
				[0, 0],
				[50, 100],
				[100, 100]
			]
		},
		living_room_main: {
			name: "living_room_main",
			lights: ["light.living_room_ceiling"],
			points: [
				[0, 0],
				[30, 0],
				[50, 30],
				[100, 100]
			]
		},
		kitchen_task: {
			name: "kitchen_task",
			lights: ["light.kitchen_counter_strip"],
			points: [
				[0, 0],
				[20, 40],
				[60, 90],
				[100, 100]
			]
		}
	},
	programs: [{
		name: "living_room",
		lights: [
			"light.living_room_cove",
			"light.living_room_ceiling",
			"light.living_room_floor_lamp"
		],
		transition_time: 120,
		transition_interval: 60,
		enable_when_light_turn_on: !0,
		disable_when_lights_off: !1,
		allow_turn_on_if_any_on: !0,
		z2m_switches: [{
			topic: "zigbee2mqtt/living_room_wall_dimmer",
			profile: "hue_dimmer",
			name: "Living Room Wall Dimmer",
			device_id: "mock_z2m_living_dimmer",
			step: 10,
			hold_rate: 20,
			min_hold_brightness: 1,
			companion_programs: []
		}],
		schedule: [
			{
				id: "step-1",
				time: "06:30",
				brightness: 15,
				temp: 2200
			},
			{
				id: "step-2",
				time: "09:00",
				brightness: 100,
				temp: 5e3
			},
			{
				id: "step-3",
				time: "16:30",
				brightness: 100,
				temp: 4500
			},
			{
				id: "step-4",
				time: "20:00",
				brightness: 50,
				temp: 2700
			},
			{
				id: "step-5",
				time: "23:30",
				brightness: 10,
				temp: 2e3
			}
		]
	}, {
		name: "kitchen",
		lights: [
			"light.kitchen_spots",
			"light.kitchen_counter_strip",
			"light.kitchen_island_pendants"
		],
		transition_time: 90,
		transition_interval: 60,
		enable_when_light_turn_on: !0,
		disable_when_lights_off: !1,
		allow_turn_on_if_any_on: !0,
		z2m_switches: [{
			topic: "zigbee2mqtt/living_room_wall_dimmer",
			profile: "hue_dimmer",
			name: "Living Room Wall Dimmer",
			device_id: "mock_z2m_living_dimmer",
			step: 10,
			hold_rate: 20,
			min_hold_brightness: 1,
			companion_programs: []
		}],
		schedule: [
			{
				id: "kstep-1",
				time: "06:30",
				brightness: 20,
				temp: 2400
			},
			{
				id: "kstep-2",
				time: "08:30",
				brightness: 100,
				temp: 4500
			},
			{
				id: "kstep-3",
				time: "18:00",
				brightness: 80,
				temp: 3500
			},
			{
				id: "kstep-4",
				time: "22:00",
				brightness: 15,
				temp: 2200
			}
		]
	}]
}, Ac = /* @__PURE__ */ R(!1), jc = /* @__PURE__ */ rn(), Mc = J(() => !!(jc.value?.callWS && jc.value.connected !== !1)), Nc = {
	embedded: Ac,
	connected: Mc,
	setEmbedded(e) {
		Ac.value = e;
	},
	setHass(e) {
		jc.value = e, sn(jc);
	},
	connection() {
		return Mc.value ? jc.value : void 0;
	},
	isConnected() {
		return Mc.value;
	},
	async loadConfig() {
		let e = this.connection();
		if (!e) throw Error("Home Assistant connection is not available");
		let t = await e.callWS({ type: "scheduled_scenes/config/get" });
		if (!t || !Array.isArray(t.programs) || !t.curves || Array.isArray(t.curves) || typeof t.curves != "object" || !t.brightness_curves || Array.isArray(t.brightness_curves) || typeof t.brightness_curves != "object") throw Error("Home Assistant returned an incomplete configuration");
		return t;
	},
	async saveConfig(e) {
		let t = this.connection();
		if (!t) throw Error("Home Assistant connection is not available");
		await t.callWS({
			type: "scheduled_scenes/config/save",
			...e
		});
	},
	async listZ2mSwitches() {
		let e = this.connection();
		if (!e) throw Error("Home Assistant connection is not available");
		let t = await e.callWS({ type: "scheduled_scenes/z2m_switches/list" });
		return Array.isArray(t) ? t : t.switches ?? [];
	}
}, Pc = new class {
	lights = Dc;
	areas = Ec;
	z2mSwitches = Oc;
	revision = /* @__PURE__ */ R(0);
	getAllLights() {
		return this.revision.value, [...this.lights];
	}
	getLight(e) {
		return this.lights.find((t) => t.entity_id === e);
	}
	getAllAreas() {
		return this.revision.value, [...this.areas];
	}
	getLightsByArea(e) {
		return this.lights.filter((t) => t.area_id === e);
	}
	searchLights(e) {
		let t = e.trim().toLowerCase();
		return t ? this.lights.filter((e) => e.entity_id.toLowerCase().includes(t) || e.name.toLowerCase().includes(t) || e.area_name && e.area_name.toLowerCase().includes(t)) : this.getAllLights();
	}
	getFriendlyName(e) {
		return this.getLight(e)?.name || e.replace(/^light\./, "").replace(/_/g, " ");
	}
	getAllZ2mSwitches() {
		return this.revision.value, [...this.z2mSwitches];
	}
	getZ2mSwitchByTopic(e) {
		return this.revision.value, this.z2mSwitches.find((t) => t.topic === e);
	}
	clear() {
		this.lights = [], this.areas = [], this.z2mSwitches = [], this.revision.value += 1;
	}
	async refreshFromHomeAssistant(e = () => !0) {
		let t = Nc.connection();
		if (!t) throw Error("Home Assistant connection is not available");
		let [n, r, i] = await Promise.all([
			Nc.listZ2mSwitches(),
			t.callWS({ type: "config/entity_registry/list" }),
			t.callWS({ type: "config/area_registry/list" })
		]);
		if (!Nc.isConnected() || !e()) throw Error("Home Assistant connection changed while loading");
		let a = new Map(i.map((e) => [e.area_id, e.name])), o = new Map(r.filter((e) => e.area_id).map((e) => [e.entity_id, e.area_id]));
		this.areas = i.map((e) => ({
			area_id: e.area_id,
			name: e.name
		})).sort((e, t) => e.name.localeCompare(t.name)), this.z2mSwitches = n, this.lights = Object.values(t.states).filter((e) => e.entity_id.startsWith("light.")).map((e) => {
			let t = o.get(e.entity_id), n = e.attributes;
			return {
				entity_id: e.entity_id,
				name: String(n.friendly_name ?? e.entity_id),
				area_id: t,
				area_name: t ? a.get(t) ?? t : void 0,
				state: e.state === "on" ? "on" : "off",
				supported_color_modes: n.supported_color_modes,
				min_mireds: n.min_mireds,
				max_mireds: n.max_mireds,
				min_color_temp_kelvin: Number(n.min_color_temp_kelvin ?? 2e3),
				max_color_temp_kelvin: Number(n.max_color_temp_kelvin ?? 6500)
			};
		}), this.revision.value += 1;
	}
}();
// src/utils/solar.ts
function Fc(e, t, n) {
	let r = Math.floor((Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) - Date.UTC(e.getFullYear(), 0, 0)) / 864e5), i = 2 * Math.PI / 365 * (r - 1), a = 229.18 * (75e-6 + .001868 * Math.cos(i) - .032077 * Math.sin(i) - .014615 * Math.cos(2 * i) - .040849 * Math.sin(2 * i));
	return {
		declination: (.006918 - .399912 * Math.cos(i) + .070257 * Math.sin(i) - .006758 * Math.cos(2 * i) + 907e-6 * Math.sin(2 * i) - .002697 * Math.cos(3 * i) + .00148 * Math.sin(3 * i)) * 180 / Math.PI,
		equationOfTime: a
	};
}
function Ic(e, t) {
	return 720 - 4 * t - Fc(e, 0, t).equationOfTime;
}
function Lc(e, t, n, r, i = "rising") {
	let { declination: a } = Fc(e, t, n), o = Math.PI / 180, s = t * o, c = a * o, l = r * o, u = (Math.sin(l) - Math.sin(s) * Math.sin(c)) / (Math.cos(s) * Math.cos(c));
	if (u < -1 || u > 1) return null;
	let d = Math.acos(u) * 180 / Math.PI;
	return Ic(e, n) + (i === "setting" ? 1 : -1) * 4 * d;
}
function Rc(e, t, n, r) {
	let i = e.event ?? "sunrise", a;
	if (a = i === "solar_noon" ? Ic(t, r) : i === "solar_midnight" ? (Ic(t, r) + 720) % 1440 : i === "elevation" ? Lc(t, n, r, e.elevation ?? 0, e.direction ?? "rising") : Lc(t, n, r, i === "dawn" || i === "dusk" ? -6 : -.833, i === "sunset" || i === "dusk" ? "setting" : "rising"), a === null) return null;
	if (e.offset_unit === "angle" && [
		"elevation",
		"sunrise",
		"sunset",
		"dawn",
		"dusk"
	].includes(i)) {
		let o = i === "elevation" ? e.elevation ?? 0 : i === "dawn" || i === "dusk" ? -6 : -.833, s = e.direction ?? (i === "sunset" || i === "dusk" ? "setting" : "rising");
		a = Lc(t, n, r, o + (e.offset_value ?? 0), s);
	} else e.offset_unit !== "angle" && (a += e.offset_value ?? 0);
	return a === null ? null : (Math.round(a) % 1440 + 1440) % 1440;
}
function zc(e, t, n, r) {
	if (e.type !== "sun") return null;
	let i = [];
	for (let a = 0; a < 365; a++) {
		let o = new Date(t.getFullYear(), 0, 1 + a), s = Rc(e, o, n, r);
		s !== null && i.push(((s - o.getTimezoneOffset()) % 1440 + 1440) % 1440);
	}
	return i.length ? [Math.min(...i), Math.max(...i)] : null;
}
// src/utils/interpolator.ts
function Bc(e, t, n, r) {
	let i = e.map((e, i) => {
		let [a, o] = e.time.split(":").map(Number), s = e.dynamic?.type === "sun" ? Rc(e.dynamic, t, n, r) : null, c = s === null ? null : ((s - t.getTimezoneOffset()) % 1440 + 1440) % 1440;
		return {
			step: c === null ? e : {
				...e,
				time: Hc(c)
			},
			minute: c ?? (a || 0) * 60 + (o || 0),
			index: i
		};
	}).sort((e, t) => e.minute - t.minute || (t.step.dynamic?.overlap_priority ?? 0) - (e.step.dynamic?.overlap_priority ?? 0) || Number(!!t.step.dynamic) - Number(!!e.step.dynamic) || e.index - t.index), a = [];
	for (let e of i) {
		let t = a.filter((t) => Math.min(Math.abs(t.minute - e.minute), 1440 - Math.abs(t.minute - e.minute)) <= 1);
		if (t.length === 0) a.push(e);
		else {
			let n = (e) => [
				e.step.dynamic?.overlap_priority ?? 0,
				Number(!!e.step.dynamic),
				-e.index
			], r = [...t, e].sort((e, t) => {
				let r = n(e), i = n(t);
				return i[0] - r[0] || i[1] - r[1] || i[2] - r[2];
			})[0];
			for (let e of t) a.splice(a.indexOf(e), 1);
			a.push(r);
		}
	}
	return a.sort((e, t) => e.minute - t.minute).map((e) => ({
		...e.step,
		time: Hc(e.minute),
		resolvedMinuteOfDay: e.minute
	}));
}
function Vc(e) {
	let [t, n] = e.split(":").map((e) => parseInt(e, 10));
	return (t || 0) * 60 + (n || 0);
}
function Hc(e) {
	let t = (Math.round(e) % 1440 + 1440) % 1440;
	return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function Uc(e, t, n) {
	return Math.round(e + (t - e) * n);
}
function Wc(e, t) {
	if (!e || e.length === 0) return Math.max(0, Math.min(100, Math.round(t)));
	let n = [...e].sort((e, t) => e[0] - t[0]);
	if (t <= n[0][0]) return Math.max(0, Math.min(100, Math.round(n[0][1])));
	if (t >= n[n.length - 1][0]) return Math.max(0, Math.min(100, Math.round(n[n.length - 1][1])));
	for (let e = 0; e < n.length - 1; e++) {
		let [r, i] = n[e], [a, o] = n[e + 1];
		if (t >= r && t <= a) {
			if (a === r) return Math.max(0, Math.min(100, Math.round(i)));
			let e = Uc(i, o, (t - r) / (a - r));
			return Math.max(0, Math.min(100, e));
		}
	}
	return Math.max(0, Math.min(100, Math.round(n[n.length - 1][1])));
}
function Gc(e, t) {
	if (!e || e.length === 0) return 2700;
	let n = [...e].sort((e, t) => e[0] - t[0]);
	if (t <= n[0][0]) return n[0][1];
	if (t >= n[n.length - 1][0]) return n[n.length - 1][1];
	for (let e = 0; e < n.length - 1; e++) {
		let [r, i] = n[e], [a, o] = n[e + 1];
		if (t >= r && t <= a) return a === r ? i : Uc(i, o, (t - r) / (a - r));
	}
	return n[n.length - 1][1];
}
function Kc(e, t) {
	if (!e || e.length === 0) {
		let e = {
			id: "fallback",
			time: "12:00",
			brightness: 50,
			temp: 2700
		};
		return {
			brightness: 50,
			temp: 2700,
			startStep: e,
			endStep: e,
			progress: 0
		};
	}
	if (e.length === 1) {
		let t = e[0];
		return {
			brightness: t.brightness,
			temp: t.temp ?? 2700,
			startStep: t,
			endStep: t,
			progress: 1
		};
	}
	let n = [...e].sort((e, t) => Vc(e.time) - Vc(t.time)), r = n[n.length - 1], i = n[0];
	for (let e = 0; e < n.length; e++) t >= Vc(n[e].time) && (r = n[e], i = n[(e + 1) % n.length]);
	let a = Vc(r.time), o = Vc(i.time) - a;
	o <= 0 && (o += 1440);
	let s = t - a;
	s < 0 && (s += 1440);
	let c = Math.max(0, Math.min(1, s / o));
	return {
		brightness: Uc(r.brightness, i.brightness, c),
		temp: Uc(r.temp ?? 2700, i.temp ?? 2700, c),
		startStep: r,
		endStep: i,
		progress: c
	};
}
function qc(e) {
	let { lightId: t, roomBrightness: n, scheduleTemp: r, brightnessCurves: i, dimToWarmCurves: a } = e, o = n, s = Object.values(i).find((e) => e.lights.includes(t));
	s && (o = Wc(s.points, n));
	let c = r, l = Object.values(a).find((e) => e.lights.includes(t));
	return l && (c = Gc(l.points, o)), {
		brightness: o,
		temp: c
	};
}
// src/services/liveOutputService.ts
var Jc = "scheduled_scenes_ha_conn", Yc = 120, Xc = .15;
function Zc() {
	try {
		let e = localStorage.getItem(Jc);
		if (e) {
			let t = JSON.parse(e);
			return {
				url: typeof t.url == "string" ? t.url : "",
				token: typeof t.token == "string" ? t.token : "",
				resumeOnExit: typeof t.resumeOnExit != "boolean" || t.resumeOnExit
			};
		}
	} catch {}
	return {
		url: "",
		token: "",
		resumeOnExit: !0
	};
}
var Qc = new class {
	connectionConfig = /* @__PURE__ */ Wt(Zc());
	liveStates = /* @__PURE__ */ Wt({});
	dispatchCount = /* @__PURE__ */ R(0);
	lastCommandLog = /* @__PURE__ */ R(null);
	lastError = /* @__PURE__ */ R(null);
	lastSentCache = /* @__PURE__ */ new Map();
	pendingTargets = null;
	throttleTimer = null;
	lastFlushTime = 0;
	pausedPrograms = /* @__PURE__ */ new Set();
	transportMode = J(() => Nc.embedded.value ? "ha_embedded" : this.connectionConfig.url.trim() && this.connectionConfig.token.trim() ? "ha_remote" : "mock");
	saveConnectionConfig(e) {
		e.url !== void 0 && (this.connectionConfig.url = e.url.trim().replace(/\/+$/, "")), e.token !== void 0 && (this.connectionConfig.token = e.token.trim()), e.resumeOnExit !== void 0 && (this.connectionConfig.resumeOnExit = e.resumeOnExit);
		try {
			localStorage.setItem(Jc, JSON.stringify(this.connectionConfig));
		} catch {}
	}
	async startLiveSession(e) {
		this.lastSentCache.clear(), this.lastError.value = null, e && (this.pausedPrograms.add(e), await this.callService("scheduled_scenes", "disable", { entity_id: `switch.schedule_${e}` }), this.recordLog(`Paused schedule_${e} for live preview`));
	}
	async stopLiveSession() {
		if (this.throttleTimer &&= (clearTimeout(this.throttleTimer), null), this.pendingTargets = null, this.lastSentCache.clear(), this.connectionConfig.resumeOnExit && this.pausedPrograms.size > 0) {
			let e = Array.from(this.pausedPrograms);
			this.pausedPrograms.clear();
			for (let t of e) await this.callService("scheduled_scenes", "enable", { entity_id: `switch.schedule_${t}` }), await this.callService("scheduled_scenes", "resume_schedule", { entity_id: `switch.schedule_${t}` }), this.recordLog(`Resumed schedule_${t}`);
		} else this.pausedPrograms.clear();
	}
	syncFixtures(e) {
		this.pendingTargets = e;
		let t = Date.now() - this.lastFlushTime;
		if (t >= Yc && !this.throttleTimer) this.flushTargets();
		else if (!this.throttleTimer) {
			let e = Math.max(16, Yc - t);
			this.throttleTimer = setTimeout(() => {
				this.throttleTimer = null, this.flushTargets();
			}, e);
		}
	}
	async flushTargets() {
		let e = this.pendingTargets;
		if (e) {
			this.pendingTargets = null, this.lastFlushTime = Date.now();
			for (let t of e) {
				let { entityId: e } = t, n = Math.max(0, Math.min(100, Math.round(t.brightnessPct))), r = Pc.getLight(e), i = !r?.supported_color_modes || r.supported_color_modes.includes("color_temp"), a;
				if (n > 0 && t.kelvin !== void 0 && i) {
					let e = r?.min_color_temp_kelvin ?? 1500, n = r?.max_color_temp_kelvin ?? 6500;
					a = Math.max(e, Math.min(n, Math.round(t.kelvin)));
				}
				let o = this.lastSentCache.get(e);
				if (!(o && o.brightnessPct === n && o.kelvin === a)) {
					this.lastSentCache.set(e, {
						brightnessPct: n,
						kelvin: a
					}), this.liveStates[e] = {
						entityId: e,
						brightnessPct: n,
						kelvin: a,
						updatedAt: Date.now(),
						status: "sending"
					};
					try {
						if (n <= 0) await this.callService("light", "turn_off", {
							entity_id: e,
							transition: Xc
						}), this.recordLog(`${e} → OFF`);
						else {
							let t = {
								entity_id: e,
								brightness_pct: n,
								transition: Xc
							};
							a !== void 0 && (t.color_temp_kelvin = a), await this.callService("light", "turn_on", t), this.recordLog(`${e} → ${n}%${a ? ` @ ${a}K` : ""}`);
						}
						r && (r.state = n > 0 ? "on" : "off"), this.dispatchCount.value += 1, this.liveStates[e] = {
							entityId: e,
							brightnessPct: n,
							kelvin: a,
							updatedAt: Date.now(),
							status: "synced"
						};
					} catch (t) {
						this.lastError.value = t?.message || "Failed to dispatch light command", this.liveStates[e] = {
							entityId: e,
							brightnessPct: n,
							kelvin: a,
							updatedAt: Date.now(),
							status: "error"
						};
					}
				}
			}
		}
	}
	async callService(e, t, n) {
		let r = this.transportMode.value;
		if (r === "ha_embedded") {
			let r = Nc.connection();
			if (r) {
				await r.callService(e, t, n);
				return;
			}
			throw Error("Home Assistant connection is not available");
		}
		if (r === "ha_remote") {
			let r = `${this.connectionConfig.url}/api/services/${e}/${t}`, i = await fetch(r, {
				method: "POST",
				headers: {
					Authorization: `Bearer ${this.connectionConfig.token}`,
					"Content-Type": "application/json"
				},
				body: JSON.stringify(n)
			});
			if (!i.ok) throw Error(`HA HTTP ${i.status}: ${i.statusText}`);
		}
	}
	recordLog(e) {
		let t = (/* @__PURE__ */ new Date()).toTimeString().slice(0, 8);
		this.lastCommandLog.value = {
			time: t,
			summary: e
		};
	}
}();
// src/utils/color.ts
function $c(e) {
	let t = Math.max(1e3, Math.min(4e4, e)) / 100, n, r, i;
	return t <= 66 ? n = 255 : (n = 329.698727446 * (t - 60) ** -.1332047592, n = Math.min(255, Math.max(0, n))), t <= 66 ? (r = 99.4708025861 * Math.log(t) - 161.1195681661, r = Math.min(255, Math.max(0, r))) : (r = 288.1221695283 * (t - 60) ** -.0755148492, r = Math.min(255, Math.max(0, r))), t >= 66 ? i = 255 : t <= 19 ? i = 0 : (i = 138.5177312231 * Math.log(t - 10) - 305.0447927307, i = Math.min(255, Math.max(0, i))), {
		r: Math.round(n),
		g: Math.round(r),
		b: Math.round(i)
	};
}
function el(e, t = 1) {
	let { r: n, g: r, b: i } = $c(e);
	return `rgba(${n}, ${r}, ${i}, ${t})`;
}
// src/utils/svg.ts
function tl(e, t) {
	let n = e.getBoundingClientRect();
	if (n.width === 0 || n.height === 0) return {
		x: 0,
		y: 0
	};
	let r = Math.max(0, Math.min(n.width, t.clientX - n.left)), i = Math.max(0, Math.min(n.height, t.clientY - n.top)), a = r / n.width, o = i / n.height, s = e.viewBox.baseVal, c = s && s.width > 0 ? s.width : n.width, l = s && s.height > 0 ? s.height : n.height;
	return {
		x: a * c,
		y: o * l
	};
}
// node_modules/.pnpm/js-yaml@5.5.0/node_modules/js-yaml/dist/js-yaml.mjs
var X = Symbol("NOT_RESOLVED");
function nl(e, t) {
	return {
		tagName: e,
		nodeKind: "scalar",
		implicit: t.implicit ?? !1,
		matchByTagPrefix: t.matchByTagPrefix ?? !1,
		implicitFirstChars: t.implicitFirstChars ?? null,
		resolve: t.resolve,
		identify: t.identify,
		represent: t.represent ?? ((e) => String(e)),
		representTagName: t.representTagName ?? (() => e)
	};
}
function rl(e, t) {
	let n = t.finalize === void 0;
	return {
		tagName: e,
		nodeKind: "sequence",
		implicit: !1,
		matchByTagPrefix: t.matchByTagPrefix ?? !1,
		create: t.create,
		addItem: t.addItem,
		finalize: t.finalize ?? ((e) => e),
		carrierIsResult: n,
		identify: t.identify,
		represent: t.represent ?? ((e) => e),
		representTagName: t.representTagName ?? (() => e)
	};
}
function il(e, t) {
	let n = t.finalize === void 0;
	return {
		tagName: e,
		nodeKind: "mapping",
		implicit: !1,
		matchByTagPrefix: t.matchByTagPrefix ?? !1,
		create: t.create,
		addPair: t.addPair,
		has: t.has,
		keys: t.keys,
		get: t.get,
		finalize: t.finalize ?? ((e) => e),
		carrierIsResult: n,
		identify: t.identify,
		represent: t.represent ?? ((e) => e),
		representTagName: t.representTagName ?? (() => e)
	};
}
var al = nl("tag:yaml.org,2002:str", {
	resolve: (e) => e,
	identify: (e) => typeof e == "string"
}), ol = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], sl = nl("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => ol.indexOf(e) === -1 ? X : null,
	identify: (e) => e === null,
	represent: () => "null"
}), cl = nl("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: ["n"],
	resolve: (e, t) => e === "null" || t && e === "" ? null : X,
	identify: (e) => e === null,
	represent: () => "null"
}), ll = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], ul = nl("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => ll.indexOf(e) === -1 ? X : null,
	identify: (e) => e === null,
	represent: () => "null"
}), dl = [
	"true",
	"True",
	"TRUE"
], fl = [
	"false",
	"False",
	"FALSE"
], pl = nl("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: [
		"t",
		"T",
		"f",
		"F"
	],
	resolve: (e) => dl.indexOf(e) !== -1 || fl.indexOf(e) === -1 && X,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), ml = ["true"], hl = ["false"], gl = nl("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: ["t", "f"],
	resolve: (e) => ml.indexOf(e) !== -1 || hl.indexOf(e) === -1 && X,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), _l = [
	"true",
	"True",
	"TRUE",
	"y",
	"Y",
	"yes",
	"Yes",
	"YES",
	"on",
	"On",
	"ON"
], vl = [
	"false",
	"False",
	"FALSE",
	"n",
	"N",
	"no",
	"No",
	"NO",
	"off",
	"Off",
	"OFF"
], yl = nl("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: [
		"y",
		"Y",
		"n",
		"N",
		"t",
		"T",
		"f",
		"F",
		"o",
		"O"
	],
	resolve: (e) => _l.indexOf(e) !== -1 || vl.indexOf(e) === -1 && X,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), bl = /* @__PURE__ */ RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$"), xl = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function Sl(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function Cl(e, t) {
	if (t) {
		if (!xl.test(e)) return X;
	} else if (!bl.test(e)) return X;
	let n = Sl(e);
	return Number.isFinite(n) ? n : X;
}
var wl = nl("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: Cl,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), Tl = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)$"), El = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function Dl(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function Ol(e, t) {
	if (t) {
		if (!El.test(e)) return X;
	} else if (!Tl.test(e)) return X;
	let n = Dl(e);
	return Number.isFinite(n) ? n : X;
}
var kl = nl("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: Ol,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), Al = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");
function jl(e) {
	let t = e.replace(/_/g, ""), n = 1;
	if ((t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b")) return n * parseInt(t.slice(2), 2);
	if (t.startsWith("0x")) return n * parseInt(t.slice(2), 16);
	if (t.includes(":")) {
		let e = 0;
		for (let n of t.split(":")) e = e * 60 + Number(n);
		return n * e;
	}
	return t !== "0" && t[0] === "0" ? n * parseInt(t, 8) : n * parseInt(t, 10);
}
function Ml(e) {
	if (!Al.test(e)) return X;
	let t = jl(e);
	return Number.isFinite(t) ? t : X;
}
var Nl = nl("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: Ml,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), Pl = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), Fl = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function Il(e) {
	if (!Pl.test(e)) return X;
	let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? Infinity : -Infinity;
	if (t === ".nan") return NaN;
	let r = n * parseFloat(t);
	return Number.isFinite(r) || Fl.test(e) ? r : X;
}
function Ll(e) {
	if (isNaN(e)) return ".nan";
	if (e === Infinity) return ".inf";
	if (e === -Infinity) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var Rl = nl("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: Il,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: Ll
}), zl = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$"), Bl = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function Vl(e, t) {
	if (t) {
		if (!Bl.test(e)) return X;
		let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
		if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? Infinity : -Infinity;
		if (t === ".nan") return NaN;
		let r = n * parseFloat(t);
		return Number.isFinite(r) ? r : X;
	}
	if (!zl.test(e)) return X;
	let n = Number(e);
	return Number.isFinite(n) ? n : X;
}
function Hl(e) {
	if (isNaN(e)) return ".nan";
	if (e === Infinity) return ".inf";
	if (e === -Infinity) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var Ul = nl("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: Vl,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: Hl
}), Wl = /* @__PURE__ */ RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), Gl = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function Kl(e) {
	if (!Wl.test(e)) return X;
	let t = e.toLowerCase().replace(/_/g, ""), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? Infinity : -Infinity;
	if (t === ".nan") return NaN;
	let r = 0;
	if (t.includes(":")) {
		for (let e of t.split(":")) r = r * 60 + Number(e);
		r *= n;
	} else r = n * parseFloat(t);
	return Number.isFinite(r) || Gl.test(e) ? r : X;
}
function ql(e) {
	if (isNaN(e)) return ".nan";
	if (e === Infinity) return ".inf";
	if (e === -Infinity) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var Jl = nl("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: Kl,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: ql
}), Yl = nl("tag:yaml.org,2002:merge", {
	implicit: !0,
	implicitFirstChars: ["<"],
	resolve: (e, t) => e === "<<" || t && e === "" ? "<<" : X,
	identify: () => !1
}), Xl = /^[A-Za-z0-9+/]*={0,2}$/;
function Zl(e) {
	let t = e.replace(/\s/g, "");
	if (t.length % 4 != 0 || !Xl.test(t)) return X;
	let n = atob(t), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return r;
}
function Ql(e) {
	let t = "";
	for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
	return btoa(t);
}
var $l = nl("tag:yaml.org,2002:binary", {
	resolve: Zl,
	identify: (e) => Object.prototype.toString.call(e) === "[object Uint8Array]",
	represent: Ql
}), eu = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), tu = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
function nu(e, t, n, r = 0, i = 0, a = 0, o = 0) {
	let s = new Date(Date.UTC(e, t, n, r, i, a, o));
	return s.setUTCFullYear(e, t, n), s;
}
function ru(e) {
	let t = eu.exec(e);
	if (t === null && (t = tu.exec(e)), t === null) return X;
	let n = +t[1], r = t[2] - 1, i = +t[3];
	if (!t[4]) {
		let e = nu(n, r, i);
		return e.getUTCFullYear() !== n || e.getUTCMonth() !== r || e.getUTCDate() !== i ? X : e;
	}
	let a = +t[4], o = +t[5], s = +t[6], c = 0;
	if (a > 23 || o > 59 || s > 59) return X;
	if (t[7]) {
		let e = t[7].slice(0, 3);
		for (; e.length < 3;) e += "0";
		c = +e;
	}
	let l = nu(n, r, i, a, o, s, c);
	if (l.getUTCFullYear() !== n || l.getUTCMonth() !== r || l.getUTCDate() !== i) return X;
	if (t[9]) {
		let e = +t[10], n = +(t[11] || 0);
		if (e > 23 || n > 59) return X;
		let r = (e * 60 + n) * 6e4;
		l.setTime(l.getTime() - (t[9] === "-" ? -r : r));
	}
	return l;
}
var iu = nl("tag:yaml.org,2002:timestamp", {
	implicit: !0,
	implicitFirstChars: [..."0123456789"],
	resolve: ru,
	identify: (e) => e instanceof Date,
	represent: (e) => e.toISOString()
}), au = rl("tag:yaml.org,2002:seq", {
	create: () => [],
	addItem: (e, t) => {
		e.push(t);
	},
	identify: Array.isArray
});
function ou(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || t === Object.prototype;
}
function su(e, t) {
	let n = {};
	for (let r of t) e[r] !== void 0 && (n[r] = e[r]);
	return n;
}
var cu = rl("tag:yaml.org,2002:omap", {
	create: () => ({
		list: [],
		seen: /* @__PURE__ */ new Set()
	}),
	addItem: (e, t) => {
		let n;
		if (t instanceof Map) {
			if (t.size !== 1) return "cannot resolve an ordered map item";
			n = t.keys().next().value;
		} else if (ou(t)) {
			let e = Object.keys(t);
			if (e.length !== 1) return "cannot resolve an ordered map item";
			n = e[0];
		} else return "cannot resolve an ordered map item";
		return e.seen.has(n) ? "duplicate key in ordered map" : (e.seen.add(n), e.list.push(t), "");
	},
	finalize: (e) => e.list,
	identify: () => !1
}), lu = rl("tag:yaml.org,2002:pairs", {
	create: () => [],
	addItem: (e, t) => {
		if (t instanceof Map) return t.size === 1 ? (e.push(t.entries().next().value), "") : "cannot resolve a pairs item";
		if (Object.prototype.toString.call(t) !== "[object Object]") return "cannot resolve a pairs item";
		let n = t, r = Object.keys(n);
		return r.length === 1 ? (e.push([r[0], n[r[0]]]), "") : "cannot resolve a pairs item";
	},
	identify: () => !1
}), uu = il("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: ou,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	},
	addPair: (e, t, n) => {
		if (typeof t == "object" && t) return "object-based map does not support complex keys";
		let r = String(t);
		return r === "__proto__" ? Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = n, "";
	},
	has: (e, t) => typeof t == "object" && t ? !1 : Object.prototype.hasOwnProperty.call(e, String(t)),
	keys: (e) => Object.keys(e),
	get: (e, t) => {
		let n = String(t);
		return Object.prototype.hasOwnProperty.call(e, n) ? e[n] : null;
	}
}), du = il("tag:yaml.org,2002:set", {
	create: () => /* @__PURE__ */ new Set(),
	identify: (e) => e instanceof Set,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of e) t.set(n, null);
		return t;
	},
	addPair: (e, t, n) => n === null ? (e.add(t), "") : "cannot resolve a set item",
	has: (e, t) => e.has(t),
	keys: (e) => e.keys(),
	get: () => null
});
function fu() {
	return {
		scalar: Object.create(null),
		sequence: Object.create(null),
		mapping: Object.create(null)
	};
}
function pu() {
	return {
		scalar: [],
		sequence: [],
		mapping: []
	};
}
function mu(e) {
	let t = [];
	for (let n of e) {
		let e = t.length;
		for (let r = 0; r < t.length; r++) {
			let i = t[r];
			if (i.nodeKind === n.nodeKind && i.tagName === n.tagName && i.matchByTagPrefix === n.matchByTagPrefix) {
				e = r;
				break;
			}
		}
		t[e] = n;
	}
	return t;
}
var hu = class e {
	tags;
	implicitScalarTags;
	implicitScalarByFirstChar;
	implicitScalarAnyFirstChar;
	defaultScalarTag;
	defaultSequenceTag;
	defaultMappingTag;
	exact;
	prefix;
	constructor(e) {
		let t = mu(e), n = [], r = fu(), i = pu();
		for (let e of t) {
			if (e.nodeKind === "scalar" && e.implicit) {
				if (e.matchByTagPrefix) throw Error("Implicit scalar tags cannot match by tag prefix");
				n.push(e);
			}
			switch (e.nodeKind) {
				case "scalar":
					e.matchByTagPrefix ? i.scalar.push(e) : r.scalar[e.tagName] = e;
					break;
				case "sequence":
					e.matchByTagPrefix ? i.sequence.push(e) : r.sequence[e.tagName] = e;
					break;
				case "mapping": e.matchByTagPrefix ? i.mapping.push(e) : r.mapping[e.tagName] = e;
			}
		}
		let a = n.filter((e) => e.implicitFirstChars === null), o = /* @__PURE__ */ new Set();
		for (let e of n) if (e.implicitFirstChars !== null) for (let t of e.implicitFirstChars) o.add(t);
		let s = /* @__PURE__ */ new Map();
		for (let e of o) s.set(e, n.filter((t) => t.implicitFirstChars === null || t.implicitFirstChars.indexOf(e) !== -1));
		let c = r.scalar["tag:yaml.org,2002:str"];
		if (!c) throw Error("schema does not define the default scalar tag (tag:yaml.org,2002:str)");
		this.tags = t, this.implicitScalarTags = n, this.implicitScalarByFirstChar = s, this.implicitScalarAnyFirstChar = a, this.defaultScalarTag = c, this.defaultSequenceTag = r.sequence["tag:yaml.org,2002:seq"], this.defaultMappingTag = r.mapping["tag:yaml.org,2002:map"], this.exact = r, this.prefix = i;
	}
	lookupScalarTag(e) {
		let t = this.exact.scalar[e];
		if (t) return t;
		for (let t of this.prefix.scalar) if (e.startsWith(t.tagName)) return t;
	}
	lookupSequenceTag(e) {
		let t = this.exact.sequence[e];
		if (t) return t;
		for (let t of this.prefix.sequence) if (e.startsWith(t.tagName)) return t;
	}
	lookupMappingTag(e) {
		let t = this.exact.mapping[e];
		if (t) return t;
		for (let t of this.prefix.mapping) if (e.startsWith(t.tagName)) return t;
	}
	resolveImplicitScalarTag(e) {
		let t = this.implicitScalarByFirstChar.get(e.charAt(0)) ?? this.implicitScalarAnyFirstChar;
		for (let n of t) {
			let t = n.resolve(e, !1, n.tagName);
			if (t !== X) return {
				value: t,
				tag: n
			};
		}
		let n = this.defaultScalarTag;
		return {
			value: n.resolve(e, !1, n.tagName),
			tag: n
		};
	}
	withTags(...t) {
		let n = [];
		for (let e of t) n = n.concat(e);
		return new e([...this.tags, ...n]);
	}
}, gu = new hu([
	al,
	au,
	uu
]);
new hu([
	...gu.tags,
	cl,
	gl,
	kl,
	Ul
]);
var _u = new hu([
	...gu.tags,
	sl,
	pl,
	wl,
	Rl
]), vu = new hu([
	...gu.tags,
	ul,
	yl,
	Nl,
	Jl,
	iu,
	Yl,
	$l,
	cu,
	lu,
	du
]).withTags({
	...Nl,
	resolve: (e, t, n) => {
		let r = Nl.resolve(e, t, n);
		return r === X ? wl.resolve(e, t, n) : r;
	}
}, {
	...Jl,
	resolve: (e, t, n) => {
		let r = Jl.resolve(e, t, n);
		return r === X ? Rl.resolve(e, t, n) : r;
	}
});
il("tag:yaml.org,2002:map", {
	create: () => /* @__PURE__ */ new Map(),
	addPair: (e, t, n) => (e.set(t, n), ""),
	has: (e, t) => e.has(t),
	keys: (e) => e.keys(),
	get: (e, t) => e.get(t),
	identify: (e) => e instanceof Map || ou(e),
	represent: (e) => {
		if (e instanceof Map) return e;
		let t = /* @__PURE__ */ new Map(), n = e;
		for (let e of Object.keys(n)) t.set(e, n[e]);
		return t;
	}
});
function yu(e) {
	if (Array.isArray(e)) {
		let t = Array.prototype.slice.call(e);
		for (let e = 0; e < t.length; e++) {
			if (Array.isArray(t[e])) return null;
			typeof t[e] == "object" && Object.prototype.toString.call(t[e]) === "[object Object]" && (t[e] = "[object Object]");
		}
		return String(t);
	}
	return typeof e == "object" && Object.prototype.toString.call(e) === "[object Object]" ? "[object Object]" : String(e);
}
il("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: ou,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	},
	addPair: (e, t, n) => {
		let r = yu(t);
		return r === null ? "nested arrays are not supported inside keys" : (r === "__proto__" ? Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = n, "");
	},
	has: (e, t) => {
		let n = yu(t);
		return n !== null && Object.prototype.hasOwnProperty.call(e, n);
	},
	keys: (e) => Object.keys(e),
	get: (e, t) => {
		let n = String(t);
		return Object.prototype.hasOwnProperty.call(e, n) ? e[n] : null;
	}
});
var bu = {
	maxLength: 79,
	indent: 1,
	linesBefore: 3,
	linesAfter: 2
};
function xu(e, t, n, r, i) {
	let a = "", o = "", s = Math.floor(i / 2) - 1;
	return r - t > s && (a = " ... ", t = r - s + a.length), n - r > s && (o = " ...", n = r + s - o.length), {
		str: a + e.slice(t, n).replace(/\t/g, "→") + o,
		pos: r - t + a.length
	};
}
function Su(e, t) {
	return " ".repeat(Math.max(t - e.length, 0)) + e;
}
function Cu(e, t) {
	if (!e.buffer) return null;
	let n = {
		...bu,
		...t
	}, r = /\r?\n|\r|\0/g, i = [0], a = [], o, s = -1;
	for (; o = r.exec(e.buffer);) a.push(o.index), i.push(o.index + o[0].length), e.position <= o.index && s < 0 && (s = i.length - 2);
	s < 0 && (s = i.length - 1);
	let c = "", l = Math.min(e.line + n.linesAfter, a.length).toString().length, u = n.maxLength - (n.indent + l + 3);
	for (let t = 1; t <= n.linesBefore && !(s - t < 0); t++) {
		let r = xu(e.buffer, i[s - t], a[s - t], e.position - (i[s] - i[s - t]), u);
		c = `${" ".repeat(n.indent)}${Su((e.line - t + 1).toString(), l)} | ${r.str}\n${c}`;
	}
	let d = xu(e.buffer, i[s], a[s], e.position, u);
	c += `${" ".repeat(n.indent)}${Su((e.line + 1).toString(), l)} | ${d.str}\n`, c += `${"-".repeat(n.indent + l + 3 + d.pos)}^\n`;
	for (let t = 1; t <= n.linesAfter && !(s + t >= a.length); t++) {
		let r = xu(e.buffer, i[s + t], a[s + t], e.position - (i[s] - i[s + t]), u);
		c += `${" ".repeat(n.indent)}${Su((e.line + t + 1).toString(), l)} | ${r.str}\n`;
	}
	return c.replace(/\n$/, "");
}
function wu(e, t) {
	let n = "";
	return e.mark ? (e.mark.name && (n += `in "${e.mark.name}" `), n += `(${e.mark.line + 1}:${e.mark.column + 1})`, !t && e.mark.snippet && (n += `\n\n${e.mark.snippet}`), `${e.reason} ${n}`) : e.reason;
}
var Tu = class e extends Error {
	reason;
	mark;
	constructor(e, t) {
		super(), this.name = "YAMLException", this.reason = e, this.mark = t, this.message = wu(this, !1), Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
	}
	toString(e) {
		return `${this.name}: ${wu(this, e)}`;
	}
	static throwAt(t, n, r, i = "") {
		let a = 0, o = 0;
		for (let e = 0; e < n; e++) {
			let n = t.charCodeAt(e);
			n === 10 ? (a++, o = e + 1) : n === 13 && (a++, t.charCodeAt(e + 1) === 10 && e++, o = e + 1);
		}
		let s = {
			name: i,
			buffer: t,
			position: n,
			line: a,
			column: n - o
		};
		throw s.snippet = Cu(s), new e(r, s);
	}
}, Eu = {
	DOCUMENT: 1,
	SEQUENCE: 2,
	MAPPING: 3,
	SCALAR: 4,
	ALIAS: 5,
	POP: 6
}, Z = {
	PLAIN: 1,
	SINGLE_QUOTED: 2,
	DOUBLE_QUOTED: 3,
	LITERAL_BLOCK: 4,
	FOLDED_BLOCK: 5
}, Du = {
	BLOCK: 1,
	FLOW: 2
}, Ou = {
	CLIP: 1,
	STRIP: 2,
	KEEP: 3
}, ku = -1;
function Au(e) {
	switch (e) {
		case 48: return "\0";
		case 97: return "\x07";
		case 98: return "\b";
		case 116: return "	";
		case 9: return "	";
		case 110: return "\n";
		case 118: return "\v";
		case 102: return "\f";
		case 114: return "\r";
		case 101: return "\x1B";
		case 32: return " ";
		case 34: return "\"";
		case 47: return "/";
		case 92: return "\\";
		case 78: return "";
		case 95: return "\xA0";
		case 76: return "\u2028";
		case 80: return "\u2029";
		default: return "";
	}
}
var ju = Array(256), Mu = Array(256);
for (let e = 0; e < 256; e++) ju[e] = +!!Au(e), Mu[e] = Au(e);
function Nu(e) {
	return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode((e - 65536 >> 10) + 55296, (e - 65536 & 1023) + 56320);
}
function Pu(e) {
	return e >= 48 && e <= 57 ? e - 48 : (e | 32) - 97 + 10;
}
function Fu(e) {
	return e === 120 ? 2 : e === 117 ? 4 : 8;
}
function Iu(e, t, n) {
	let r = 0;
	for (; t < n;) {
		let n = e.charCodeAt(t);
		if (n === 10) r++, t++;
		else if (n === 13) r++, t++, e.charCodeAt(t) === 10 && t++;
		else if (n === 32 || n === 9) t++;
		else break;
	}
	return {
		position: t,
		breaks: r
	};
}
function Lu(e) {
	return e === 1 ? " " : "\n".repeat(e - 1);
}
function Ru(e, t, n) {
	let r = "", i = t, a = t, o = t;
	for (; i < n;) {
		let t = e.charCodeAt(i);
		if (t === 10 || t === 13) {
			r += e.slice(a, o);
			let t = Iu(e, i, n);
			r += Lu(t.breaks), i = a = o = t.position;
		} else i++, t !== 32 && t !== 9 && (o = i);
	}
	return r + e.slice(a, o);
}
function zu(e, t, n) {
	let r = "", i = t, a = t, o = t;
	for (; i < n;) {
		let t = e.charCodeAt(i);
		if (t === 39) r += e.slice(a, i) + "'", i += 2, a = o = i;
		else if (t === 10 || t === 13) {
			r += e.slice(a, o);
			let t = Iu(e, i, n);
			r += Lu(t.breaks), i = a = o = t.position;
		} else i++, t !== 32 && t !== 9 && (o = i);
	}
	return r + e.slice(a, n);
}
function Bu(e, t, n) {
	let r = "", i = t, a = t, o = t;
	for (; i < n;) {
		let t = e.charCodeAt(i);
		if (t === 92) {
			r += e.slice(a, i), i++;
			let t = e.charCodeAt(i);
			if (t === 10 || t === 13) i = Iu(e, i, n).position;
			else if (t < 256 && ju[t]) r += Mu[t], i++;
			else {
				let n = Fu(t), a = 0;
				for (; n > 0; n--) {
					i++;
					let t = Pu(e.charCodeAt(i));
					a = (a << 4) + t;
				}
				r += Nu(a), i++;
			}
			a = o = i;
		} else if (t === 10 || t === 13) {
			r += e.slice(a, o);
			let t = Iu(e, i, n);
			r += Lu(t.breaks), i = a = o = t.position;
		} else i++, t !== 32 && t !== 9 && (o = i);
	}
	return r + e.slice(a, n);
}
function Vu(e, t, n, r, i, a) {
	let o = r < 0 ? 0 : r, s = e.slice(t, n).replace(/\r\n?/g, "\n"), c = s === "" ? [] : (s.endsWith("\n") ? s.slice(0, -1) : s).split("\n"), l = "", u = !1, d = 0, f = !1;
	for (let e of c) {
		let t = 0;
		for (; t < o && e.charCodeAt(t) === 32;) t++;
		if (r < 0 || t >= e.length) {
			d++;
			continue;
		}
		let n = e.slice(o), i = n.charCodeAt(0);
		a ? i === 32 || i === 9 ? (f = !0, l += "\n".repeat(u ? 1 + d : d)) : f ? (f = !1, l += "\n".repeat(d + 1)) : d === 0 ? u && (l += " ") : l += "\n".repeat(d) : l += "\n".repeat(u ? 1 + d : d), l += n, u = !0, d = 0;
	}
	return i === Ou.KEEP ? l += "\n".repeat(u ? 1 + d : d) : i !== Ou.STRIP && u && (l += "\n"), l;
}
function Hu(e, t) {
	if (t.valueStart === ku) return "";
	let { valueStart: n, valueEnd: r } = t;
	if (t.fast) return e.slice(n, r);
	switch (t.style) {
		case Z.SINGLE_QUOTED: return zu(e, n, r);
		case Z.DOUBLE_QUOTED: return Bu(e, n, r);
		case Z.LITERAL_BLOCK: return Vu(e, n, r, t.indent, t.chomping, !1);
		case Z.FOLDED_BLOCK: return Vu(e, n, r, t.indent, t.chomping, !0);
		default: return Ru(e, n, r);
	}
}
var Uu = Object.assign(Object.create(null), {
	"!": "!",
	"!!": "tag:yaml.org,2002:"
}), Wu = "-#;/?:@&=+$_.~*'()", Gu = Wu + "!,[]", Ku = "0123456789ABCDEF";
function qu(e) {
	return "%" + Ku[e >> 4] + Ku[e & 15];
}
function Ju(e, t) {
	let n = t ? Wu : Gu, r = "";
	for (let t = 0; t < e.length; t++) {
		let i = e.charCodeAt(t);
		i >= 48 && i <= 57 || i >= 65 && i <= 90 || i >= 97 && i <= 122 || n.includes(e[t]) ? r += e[t] : (i >= 55296 && i <= 56319 && (i = 65536 + ((i & 1023) << 10) + (e.charCodeAt(++t) & 1023)), r += i < 128 ? qu(i) : i < 2048 ? qu(192 | i >> 6) + qu(128 | i & 63) : i < 65536 ? qu(224 | i >> 12) + qu(128 | i >> 6 & 63) + qu(128 | i & 63) : qu(240 | i >> 18) + qu(128 | i >> 12 & 63) + qu(128 | i >> 6 & 63) + qu(128 | i & 63));
	}
	return r;
}
function Yu(e) {
	let t = "", n = 0;
	for (; n < e.length;) {
		if (e.charCodeAt(n) !== 37) {
			t += e[n++];
			continue;
		}
		let r = parseInt(e.slice(n + 1, n + 3), 16);
		if (n += 3, r >= 192) {
			let t = r < 224 ? 1 : r < 240 ? 2 : 3;
			for (r &= (1 << 6 - t) - 1; t-- > 0;) r = r << 6 | parseInt(e.slice(n + 1, n + 3), 16) & 63, n += 3;
		}
		r < 65536 ? t += String.fromCharCode(r) : (r -= 65536, t += String.fromCharCode(55296 | r >> 10, 56320 | r & 1023));
	}
	return t;
}
function Xu(e, t) {
	if (e.startsWith("!<") && e.endsWith(">")) return Yu(e.slice(2, -1));
	let n = e.indexOf("!", 1), r = n === -1 ? "!" : e.slice(0, n + 1);
	return Yu(t?.[r] ?? Uu[r] ?? r) + Yu(e.slice(r.length));
}
function Zu(e) {
	let t = e;
	return t.charCodeAt(0) === 33 ? (t = t.slice(1), `!${Ju(t, !0)}`) : t.slice(0, 18) === "tag:yaml.org,2002:" ? `!!${Ju(t.slice(18), !0)}` : `!<${Ju(t, !1)}>`;
}
var Qu = -1, $u = "tag:yaml.org,2002:merge", ed = {
	filename: "",
	schema: _u,
	json: !1,
	maxTotalMergeKeys: 1e4,
	maxAliases: -1
};
function td(e) {
	return "tagStart" in e && e.tagStart !== Qu ? e.tagStart : "anchorStart" in e && e.anchorStart !== Qu ? e.anchorStart : "valueStart" in e && e.valueStart !== Qu ? e.valueStart : "start" in e ? e.start : 0;
}
function nd(e, t) {
	Tu.throwAt(e.source, e.position, t, e.filename);
}
function rd(e, t, n, r) {
	try {
		return n.finalize(r);
	} catch (n) {
		if (n instanceof Tu) throw n;
		Tu.throwAt(e.source, t, n instanceof Error ? n.message : String(n), e.filename);
	}
}
function id(e, t) {
	let n = Hu(e.source, t), r = t.tagStart === Qu ? "" : e.source.slice(t.tagStart, t.tagEnd), i = e.schema.defaultScalarTag;
	if (r !== "") {
		if (r === "!") return {
			value: n,
			tag: i
		};
		let t = Xu(r, e.tagHandlers), a = e.schema.lookupScalarTag(t);
		if (a) {
			let r = a.resolve(n, !0, t);
			return r === X && nd(e, `cannot resolve a node with !<${t}> explicit tag`), {
				value: r,
				tag: a
			};
		}
		let o = e.schema.lookupMappingTag(t) ?? e.schema.lookupSequenceTag(t);
		if (o) {
			n !== "" && nd(e, `cannot resolve a node with !<${t}> explicit tag`);
			let r = o.create(t);
			return {
				value: o.carrierIsResult ? r : rd(e, e.position, o, r),
				tag: o
			};
		}
		nd(e, `unknown scalar tag !<${t}>`);
	}
	return t.style === Z.PLAIN ? e.schema.resolveImplicitScalarTag(n) : {
		value: i.resolve(n, !1, i.tagName),
		tag: i
	};
}
function ad(e, t, n) {
	let r = t.tagStart === Qu ? "" : e.source.slice(t.tagStart, t.tagEnd);
	return r === "" || r === "!" ? n : Xu(r, e.tagHandlers);
}
function od(e) {
	return e.nodeKind === "mapping";
}
function sd(e) {
	e.totalMergeKeys++, e.maxTotalMergeKeys !== -1 && e.totalMergeKeys > e.maxTotalMergeKeys && nd(e, `merge keys exceeded maxTotalMergeKeys (${e.maxTotalMergeKeys})`);
}
function cd(e, t, n, r) {
	sd(e);
	for (let i of r.keys(n)) {
		if (sd(e), t.tag.has(t.value, i)) continue;
		let a = t.tag.addPair(t.value, i, r.get(n, i));
		a && nd(e, a), t.overridable ??= /* @__PURE__ */ new Set(), t.overridable.add(i);
	}
}
function ld(e, t, n, r) {
	if (e.position = t.keyPosition, od(r)) cd(e, t, n, r);
	else if (r.nodeKind === "sequence" && Array.isArray(n)) {
		n.length > 100 && nd(e, "abnormal merge sequence size");
		for (let r of n) {
			let n = e.nodeTags.get(r);
			n || nd(e, "cannot merge mappings; the provided source object is unacceptable"), cd(e, t, r, n);
		}
	} else nd(e, "cannot merge mappings; the provided source object is unacceptable");
}
function ud(e, t, n, r, i) {
	if (e.position = t.keyPosition, t.keyIsMerge) {
		ld(e, t, r, i);
		return;
	}
	!e.json && t.tag.has(t.value, n) && !t.overridable?.has(n) && nd(e, "duplicated mapping key");
	let a = t.tag.addPair(t.value, n, r);
	a && nd(e, a), t.overridable?.delete(n);
}
function dd(e, t, n) {
	let r = e.frames[e.frames.length - 1];
	if (r.kind === "document") r.value = t, r.hasValue = !0;
	else if (r.kind === "sequence") {
		od(n) && e.nodeTags.set(t, n);
		let i = r.tag.addItem(r.value, t, r.index++);
		i && nd(e, i);
	} else if (r.hasKey) {
		let i = r.key;
		r.key = void 0, r.hasKey = !1, ud(e, r, i, t, n);
	} else r.key = t, r.keyPosition = e.position, r.hasKey = !0, r.keyIsMerge = n.tagName === $u;
}
function fd(e, t, n, r, i) {
	if (t.anchorStart !== Qu) {
		let a = {
			value: n,
			tag: r,
			isValueFinal: i
		};
		return e.anchors.set(e.source.slice(t.anchorStart, t.anchorEnd), a), a;
	}
	return null;
}
function pd(e, t) {
	let n = {
		...ed,
		...t,
		events: e,
		documents: [],
		eventIndex: 0,
		position: 0,
		frames: [],
		anchors: /* @__PURE__ */ new Map(),
		nodeTags: /* @__PURE__ */ new Map(),
		tagHandlers: Object.create(null),
		totalMergeKeys: 0,
		aliasCount: 0
	};
	for (; n.eventIndex < n.events.length;) {
		let e = n.events[n.eventIndex++];
		switch (n.position = td(e), e.type) {
			case Eu.DOCUMENT:
				n.anchors = /* @__PURE__ */ new Map(), n.nodeTags = /* @__PURE__ */ new Map(), n.aliasCount = 0, n.tagHandlers = Object.create(null);
				for (let t of e.directives) t.kind === "tag" && (n.tagHandlers[t.handle] = t.prefix);
				n.frames.push({
					kind: "document",
					position: n.position,
					value: void 0,
					hasValue: !1
				});
				break;
			case Eu.SCALAR: {
				let { value: t, tag: r } = id(n, e);
				fd(n, e, t, r, !0), dd(n, t, r);
				break;
			}
			case Eu.SEQUENCE: {
				let t = ad(n, e, "tag:yaml.org,2002:seq"), r = n.schema.lookupSequenceTag(t);
				r || nd(n, `unknown sequence tag !<${t}>`);
				let i = r.create(t), a = fd(n, e, i, r, r.carrierIsResult);
				n.frames.push({
					kind: "sequence",
					position: n.position,
					value: i,
					tag: r,
					anchor: a,
					index: 0
				});
				break;
			}
			case Eu.MAPPING: {
				let t = ad(n, e, "tag:yaml.org,2002:map"), r = n.schema.lookupMappingTag(t);
				r || nd(n, `unknown mapping tag !<${t}>`);
				let i = r.create(t), a = fd(n, e, i, r, r.carrierIsResult);
				n.frames.push({
					kind: "mapping",
					position: n.position,
					value: i,
					tag: r,
					anchor: a,
					key: void 0,
					keyPosition: n.position,
					hasKey: !1,
					keyIsMerge: !1,
					overridable: null
				});
				break;
			}
			case Eu.ALIAS: {
				n.maxAliases !== -1 && ++n.aliasCount > n.maxAliases && nd(n, `aliases exceeded maxAliases (${n.maxAliases})`);
				let t = n.source.slice(e.anchorStart, e.anchorEnd), r = n.anchors.get(t);
				r || nd(n, `unidentified alias "${t}"`), r.isValueFinal || nd(n, `recursive alias "${t}" is not supported for tag ${r.tag.tagName} because it uses finalize()`), dd(n, r.value, r.tag);
				break;
			}
			case Eu.POP: {
				let e = n.frames.pop();
				if (e.kind === "mapping" && e.hasKey && (n.position = e.keyPosition, nd(n, "incomplete mapping pair in event stream")), e.kind === "document") n.documents.push(e.value);
				else {
					let t = e.tag.carrierIsResult ? e.value : rd(n, e.position, e.tag, e.value);
					e.anchor && (e.anchor.value = t, e.anchor.isValueFinal = !0), dd(n, t, e.tag);
				}
				break;
			}
		}
	}
	return n.documents;
}
var Q = -1, md = Object.prototype.hasOwnProperty, hd = 1, gd = 2, _d = 3, vd = 4, yd = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, bd = /[,\[\]{}]/, xd = /^(?:!|!!|![0-9A-Za-z-]+!)$/, Sd = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`, Cd = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`, wd = RegExp(`^(?:${Sd})*$`), Td = RegExp(`^(?:${Cd})+$`), Ed = RegExp(`^(?:!(?:${Sd})*|${Cd}(?:${Sd})*)$`), Dd = {
	filename: "",
	maxDepth: 100
};
function Od(e, t, n) {
	e.events.push({
		type: Eu.DOCUMENT,
		explicitStart: t,
		explicitEnd: n,
		directives: e.directives
	});
}
function kd(e, t, n, r, i, a, o) {
	e.events.push({
		type: Eu.SEQUENCE,
		start: t,
		anchorStart: n,
		anchorEnd: r,
		tagStart: i,
		tagEnd: a,
		style: o
	});
}
function Ad(e, t, n, r, i, a, o) {
	e.events.push({
		type: Eu.MAPPING,
		start: t,
		anchorStart: n,
		anchorEnd: r,
		tagStart: i,
		tagEnd: a,
		style: o
	});
}
function jd(e, t) {
	e.events.splice(t.eventsLength, 0, {
		type: Eu.MAPPING,
		start: t.position,
		anchorStart: Q,
		anchorEnd: Q,
		tagStart: Q,
		tagEnd: Q,
		style: Du.FLOW
	});
}
function Md(e, t, n, r, i, a, o, s, c = Ou.CLIP, l = -1, u = !1) {
	e.events.push({
		type: Eu.SCALAR,
		valueStart: t,
		valueEnd: n,
		anchorStart: r,
		anchorEnd: i,
		tagStart: a,
		tagEnd: o,
		style: s,
		chomping: c,
		indent: l,
		fast: u
	});
}
function Nd(e, t, n) {
	e.events.push({
		type: Eu.ALIAS,
		anchorStart: t,
		anchorEnd: n
	});
}
function Pd(e) {
	e.events.push({ type: Eu.POP });
}
function Fd(e) {
	Md(e, Q, Q, Q, Q, Q, Q, Z.PLAIN);
}
function Id() {
	return {
		anchorStart: Q,
		anchorEnd: Q,
		tagStart: Q,
		tagEnd: Q
	};
}
function Ld(e) {
	return {
		position: e.position,
		line: e.line,
		lineStart: e.lineStart,
		lineIndent: e.lineIndent,
		firstTabInLine: e.firstTabInLine,
		eventsLength: e.events.length
	};
}
function Rd(e, t) {
	e.position = t.position, e.line = t.line, e.lineStart = t.lineStart, e.lineIndent = t.lineIndent, e.firstTabInLine = t.firstTabInLine, e.events.length = t.eventsLength;
}
function $(e, t) {
	Tu.throwAt(e.input.slice(0, e.length), e.position, t, e.filename);
}
function zd(e) {
	return e === 10 || e === 13;
}
function Bd(e) {
	return e === 9 || e === 32;
}
function Vd(e) {
	return Bd(e) || zd(e);
}
function Hd(e) {
	return e === 0 || Vd(e);
}
function Ud(e) {
	return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
}
function Wd(e) {
	return e >= 48 && e <= 57 ? e - 48 : -1;
}
function Gd(e) {
	if (e >= 48 && e <= 57) return e - 48;
	let t = e | 32;
	return t >= 97 && t <= 102 ? t - 97 + 10 : -1;
}
function Kd(e) {
	return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
}
function qd(e) {
	return e === 48 || e === 97 || e === 98 || e === 116 || e === 9 || e === 110 || e === 118 || e === 102 || e === 114 || e === 101 || e === 32 || e === 34 || e === 47 || e === 92 || e === 78 || e === 95 || e === 76 || e === 80;
}
function Jd(e) {
	e.input.charCodeAt(e.position) === 10 ? e.position++ : (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++), e.line++, e.lineStart = e.position, e.lineIndent = 0, e.firstTabInLine = -1;
}
function Yd(e, t) {
	let n = 0, r = e.input.charCodeAt(e.position), i = e.position === e.lineStart || Vd(e.input.charCodeAt(e.position - 1));
	for (; r !== 0;) {
		for (; Bd(r);) i = !0, r === 9 && e.firstTabInLine === -1 && (e.firstTabInLine = e.position), r = e.input.charCodeAt(++e.position);
		if (t && i && r === 35) do
			r = e.input.charCodeAt(++e.position);
		while (!zd(r) && r !== 0);
		if (!zd(r)) break;
		for (Jd(e), n++, i = !0, r = e.input.charCodeAt(e.position); r === 32;) e.lineIndent++, r = e.input.charCodeAt(++e.position);
	}
	return n;
}
function Xd(e, t = e.position) {
	let n = e.input.charCodeAt(t);
	if ((n === 45 || n === 46) && n === e.input.charCodeAt(t + 1) && n === e.input.charCodeAt(t + 2)) {
		let n = e.input.charCodeAt(t + 3);
		return n === 0 || Vd(n);
	}
	return !1;
}
function Zd(e) {
	e.position === e.lineStart && e.input.charCodeAt(e.position) === 65279 && (e.position++, e.lineStart = e.position);
}
function Qd(e) {
	if (e.position !== e.lineStart) return !1;
	if (Xd(e)) return !0;
	if (e.input.charCodeAt(e.position) !== 65279) return !1;
	let t = Ld(e);
	Zd(e), Yd(e, !0);
	let n = e.input.charCodeAt(e.position), r = e.position === e.lineStart && (n === 37 || n === 45 && Xd(e));
	return Rd(e, t), r;
}
function $d(e) {
	let t = e.input.charCodeAt(e.position);
	for (; t !== 0 && !zd(t);) t = e.input.charCodeAt(++e.position);
}
function ef(e, t, n) {
	let r = yd.exec(e.input.slice(t, n));
	r !== null && (e.position = t + r.index + r[0].length - 1, $(e, "the stream contains non-printable characters"));
}
function tf(e, t, n) {
	if (e.input.charCodeAt(e.position) !== 33) return !1;
	t.tagStart !== Q && $(e, "duplication of a tag property");
	let r = e.position, i = !1, a = !1, o = "!", s = e.input.charCodeAt(++e.position);
	s === 60 ? (i = !0, s = e.input.charCodeAt(++e.position)) : s === 33 && (a = !0, o = "!!", s = e.input.charCodeAt(++e.position));
	let c = e.position, l;
	if (i) {
		for (; s !== 0 && s !== 62;) s = e.input.charCodeAt(++e.position);
		s !== 62 && $(e, "unexpected end of the stream within a verbatim tag"), l = e.input.slice(c, e.position), e.position++;
	} else {
		for (; s !== 0 && !Vd(s) && !(n && Ud(s));) s === 33 && (a ? $(e, "tag suffix cannot contain exclamation marks") : (o = e.input.slice(c - 1, e.position + 1), xd.test(o) || $(e, "named tag handle cannot contain such characters"), a = !0, c = e.position + 1)), s = e.input.charCodeAt(++e.position);
		l = e.input.slice(c, e.position), bd.test(l) && $(e, "tag suffix cannot contain flow indicator characters");
	}
	return l && !(i ? wd.test(l) : Td.test(l)) && $(e, `tag name cannot contain such characters: ${l}`), !i && o !== "!" && o !== "!!" && !md.call(e.tagHandlers, o) && $(e, `undeclared tag handle "${o}"`), t.tagStart = r, t.tagEnd = e.position, !0;
}
function nf(e, t) {
	if (e.input.charCodeAt(e.position) !== 38) return !1;
	t.anchorStart !== Q && $(e, "duplication of an anchor property"), e.position++;
	let n = e.position;
	for (; e.input.charCodeAt(e.position) !== 0 && !Vd(e.input.charCodeAt(e.position)) && !Ud(e.input.charCodeAt(e.position));) e.position++;
	return e.position === n && $(e, "name of an anchor node must contain at least one character"), t.anchorStart = n, t.anchorEnd = e.position, !0;
}
function rf(e, t) {
	if (e.input.charCodeAt(e.position) !== 42) return !1;
	(t.anchorStart !== Q || t.tagStart !== Q) && $(e, "alias node should not have any properties"), e.position++;
	let n = e.position;
	for (; e.input.charCodeAt(e.position) !== 0 && !Vd(e.input.charCodeAt(e.position)) && !Ud(e.input.charCodeAt(e.position));) e.position++;
	return e.position === n && $(e, "name of an alias node must contain at least one character"), Nd(e, n, e.position), !0;
}
function af(e, t) {
	Yd(e, !1), e.lineIndent < t && $(e, "deficient indentation");
}
function of(e, t, n) {
	if (e.input.charCodeAt(e.position) !== 39) return !1;
	e.position++;
	let r = e.position, i = !0;
	for (; e.input.charCodeAt(e.position) !== 0;) {
		let a = e.input.charCodeAt(e.position);
		if (a === 39) {
			if (e.input.charCodeAt(e.position + 1) === 39) {
				i = !1, e.position += 2;
				continue;
			}
			let t = e.position;
			return e.position++, Md(e, r, t, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, Z.SINGLE_QUOTED, Ou.CLIP, -1, i), !0;
		}
		zd(a) ? (i = !1, af(e, t)) : e.position === e.lineStart && Xd(e) ? $(e, "unexpected end of the document within a single quoted scalar") : a !== 9 && a < 32 ? $(e, "expected valid JSON character") : e.position++;
	}
	$(e, "unexpected end of the stream within a single quoted scalar");
}
function sf(e, t, n) {
	if (e.input.charCodeAt(e.position) !== 34) return !1;
	e.position++;
	let r = e.position, i = !0;
	for (; e.input.charCodeAt(e.position) !== 0;) {
		let a = e.input.charCodeAt(e.position);
		if (a === 34) {
			let t = e.position;
			return e.position++, Md(e, r, t, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, Z.DOUBLE_QUOTED, Ou.CLIP, -1, i), !0;
		}
		if (a === 92) {
			i = !1;
			let n = e.input.charCodeAt(++e.position);
			if (zd(n)) af(e, t);
			else if (qd(n)) e.position++;
			else {
				let t = Kd(n);
				for (t === 0 && $(e, "unknown escape sequence"); t-- > 0;) e.position++, Gd(e.input.charCodeAt(e.position)) < 0 && $(e, "expected hexadecimal character");
				e.position++;
			}
		} else zd(a) ? (i = !1, af(e, t)) : e.position === e.lineStart && Xd(e) ? $(e, "unexpected end of the document within a double quoted scalar") : a !== 9 && a < 32 ? $(e, "expected valid JSON character") : e.position++;
	}
	$(e, "unexpected end of the stream within a double quoted scalar");
}
function cf(e, t, n) {
	let r = e.input.charCodeAt(e.position), i = Ou.CLIP, a = -1, o = !1;
	if (r !== 124 && r !== 62) return !1;
	let s = r === 124 ? Z.LITERAL_BLOCK : Z.FOLDED_BLOCK;
	for (e.position++; e.input.charCodeAt(e.position) !== 0;) {
		let n = e.input.charCodeAt(e.position), r = Wd(n);
		if (n === 43 || n === 45) i !== Ou.CLIP && $(e, "repeat of a chomping mode identifier"), i = n === 43 ? Ou.KEEP : Ou.STRIP, e.position++;
		else if (r >= 0) r === 0 && $(e, "bad explicit indentation width of a block scalar; it cannot be less than one"), o && $(e, "repeat of an indentation width identifier"), a = t + r - 1, o = !0, e.position++;
		else break;
	}
	let c = !1;
	for (; Bd(e.input.charCodeAt(e.position));) c = !0, e.position++;
	c && e.input.charCodeAt(e.position) === 35 && $d(e), zd(e.input.charCodeAt(e.position)) ? Jd(e) : e.input.charCodeAt(e.position) !== 0 && $(e, "a line break is expected");
	let l = o ? a : -1, u = 0, d = e.position, f = e.position;
	for (; e.input.charCodeAt(e.position) !== 0;) {
		let n = e.position, r = 0;
		for (; e.input.charCodeAt(n + r) === 32;) r++;
		let i = e.input.charCodeAt(n + r);
		if (i === 0) {
			l >= 0 ? r > l && (f = n + r) : r > 0 && (f = n + r);
			break;
		}
		if (Qd(e)) break;
		if (!o && l === -1 && zd(i) && (u = Math.max(u, r)), !o && l === -1 && !zd(i) && (i === 9 && r < t && (e.position = n + r, $(e, "tab characters must not be used in indentation")), r >= t && r < u && (e.position = n + r, $(e, "bad indentation of a mapping entry"))), l === -1 && i !== 0 && !zd(i) && r < t) {
			e.lineIndent = r, e.position = n + r;
			break;
		}
		!o && i !== 0 && !zd(i) && l === -1 && (l = r);
		let a = l === -1 ? t + 1 : l;
		if (i !== 0 && !zd(i) && r < a) {
			e.lineIndent = r, e.position = n + r;
			break;
		}
		$d(e), f = e.position, zd(e.input.charCodeAt(e.position)) && (Jd(e), f = e.position);
	}
	return ef(e, d, f), Md(e, d, f, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, s, i, l), !0;
}
function lf(e, t) {
	let n = e.input.charCodeAt(e.position), r = t === hd;
	if (n === 0 || Vd(n) || n === 35 || n === 38 || n === 42 || n === 33 || n === 124 || n === 62 || n === 39 || n === 34 || n === 37 || n === 64 || n === 96 || Ud(n)) return !1;
	if (n === 63 || n === 45) {
		let t = e.input.charCodeAt(e.position + 1);
		if (Hd(t) || r && Ud(t)) return !1;
	}
	return !0;
}
function uf(e, t, n, r) {
	if (!lf(e, n)) return !1;
	let i = e.position, a = e.position, o = e.input.charCodeAt(e.position), s = n === hd, c = !1;
	for (; o !== 0 && !Qd(e);) {
		if (o === 58) {
			let t = e.input.charCodeAt(e.position + 1);
			if (Hd(t) || s && Ud(t)) break;
		} else if (o === 35) {
			if (Vd(e.input.charCodeAt(e.position - 1))) break;
		} else if (s && Ud(o)) break;
		else if (zd(o)) {
			let n = e.position, r = e.line, i = e.lineStart, a = e.lineIndent;
			if (Yd(e, !1), e.lineIndent >= t) {
				c = !0, o = e.input.charCodeAt(e.position);
				continue;
			}
			e.position = n, e.line = r, e.lineStart = i, e.lineIndent = a;
			break;
		}
		Bd(o) || (a = e.position + 1), o = e.input.charCodeAt(++e.position);
	}
	return a !== i && (ef(e, i, a), Md(e, i, a, r.anchorStart, r.anchorEnd, r.tagStart, r.tagEnd, Z.PLAIN, Ou.CLIP, -1, !c), !0);
}
function df(e, t) {
	let n = e.line;
	Yd(e, !0), (e.line > n && e.lineIndent < t || e.firstTabInLine !== -1 && e.lineIndent < t) && $(e, "deficient indentation");
}
function ff(e, t, n) {
	let r = e.input.charCodeAt(e.position), i = r === 123, a = e.position, o = !0;
	if (r !== 91 && r !== 123) return !1;
	let s = i ? 125 : 93;
	for (i ? Ad(e, a, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, Du.FLOW) : kd(e, a, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, Du.FLOW), e.position++; e.input.charCodeAt(e.position) !== 0;) {
		df(e, t);
		let n = e.input.charCodeAt(e.position);
		if (n === s) return e.position++, Pd(e), !0;
		o ? n === 44 && $(e, "expected the node content, but found ','") : $(e, "missed comma between flow collection entries");
		let r = !1, a = !1;
		n === 63 && Vd(e.input.charCodeAt(e.position + 1)) && (r = a = !0, e.position += 1, df(e, t));
		let c = e.line, l = Ld(e), u = hf(e, t, hd, !1, !0);
		df(e, t), n = e.input.charCodeAt(e.position), (i || a || e.line === c) && n === 58 ? (r = !0, e.position++, df(e, t), i || jd(e, l), u || Fd(e), hf(e, t, hd, !1, !0) || Fd(e), df(e, t), i || Pd(e)) : i && r ? (u || Fd(e), Fd(e)) : i ? Fd(e) : r && (jd(e, l), u || Fd(e), Fd(e), Pd(e)), n = e.input.charCodeAt(e.position), n === 44 ? (o = !0, e.position++) : o = !1;
	}
	$(e, "unexpected end of the stream within a flow collection");
}
function pf(e, t, n) {
	if (e.firstTabInLine !== -1 || e.input.charCodeAt(e.position) !== 45 || !Hd(e.input.charCodeAt(e.position + 1))) return !1;
	for (kd(e, e.position, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, Du.BLOCK); e.input.charCodeAt(e.position) === 45 && Hd(e.input.charCodeAt(e.position + 1));) {
		e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, $(e, "tab characters must not be used in indentation"));
		let n = e.line;
		e.position++;
		let r = Yd(e, !0) > 0;
		if (e.firstTabInLine !== -1 && e.input.charCodeAt(e.position) === 45 && Hd(e.input.charCodeAt(e.position + 1)) && $(e, "bad indentation of a sequence entry"), r && e.lineIndent <= t ? Fd(e) : hf(e, t, _d, !1, !0), Yd(e, !0), e.lineIndent < t || e.position >= e.length) break;
		e.lineIndent > t && $(e, "bad indentation of a sequence entry"), e.line === n && e.input.charCodeAt(e.position) === 45 && Hd(e.input.charCodeAt(e.position + 1)) && $(e, "bad indentation of a sequence entry");
	}
	return Pd(e), !0;
}
function mf(e, t, n, r) {
	let i = !1, a = !1, o = !1, s = !1;
	if (e.firstTabInLine !== -1) return !1;
	let c = e.input.charCodeAt(e.position);
	for (; c !== 0;) {
		!i && e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, $(e, "tab characters must not be used in indentation"));
		let l = e.input.charCodeAt(e.position + 1), u = e.line;
		if ((c === 63 || c === 58) && Hd(l)) o ||= (Ad(e, e.position, r.anchorStart, r.anchorEnd, r.tagStart, r.tagEnd, Du.BLOCK), !0), c === 63 ? (i && Fd(e), a = !0, i = !0) : (i || (Fd(e), a = !0), i = !1), e.position += 1, s = !0;
		else {
			i &&= (Fd(e), !1);
			let t = Ld(e);
			if (!hf(e, n, gd, !1, !0)) break;
			if (e.line === u) {
				for (c = e.input.charCodeAt(e.position); Bd(c);) c = e.input.charCodeAt(++e.position);
				if (c === 58) c = e.input.charCodeAt(++e.position), Hd(c) || $(e, "a whitespace character is expected after the key-value separator within a block mapping"), o ||= (e.events.splice(t.eventsLength, 0, {
					type: Eu.MAPPING,
					start: t.position,
					anchorStart: r.anchorStart,
					anchorEnd: r.anchorEnd,
					tagStart: r.tagStart,
					tagEnd: r.tagEnd,
					style: Du.BLOCK
				}), !0), a = !0, i = !1, s = !1;
				else if (a) $(e, "expected ':' after a mapping key");
				else return r.anchorStart !== Q || r.tagStart !== Q ? (Rd(e, t), !1) : !0;
			} else if (a) $(e, "can not read a block mapping entry; a multiline key may not be an implicit key");
			else return r.anchorStart !== Q || r.tagStart !== Q ? (Rd(e, t), !1) : !0;
		}
		if (hf(e, t, vd, !0, s) && (s = !1), i || (s &&= (Fd(e), !1)), Yd(e, !0), c = e.input.charCodeAt(e.position), (e.line === u || e.lineIndent > t) && c !== 0) $(e, "bad indentation of a mapping entry");
		else if (e.lineIndent < t) break;
	}
	return a ? (i && Fd(e), o && Pd(e), !0) : !1;
}
function hf(e, t, n, r, i, a = !0) {
	e.depth >= e.maxDepth && $(e, `nesting exceeded maxDepth (${e.maxDepth})`), e.depth++;
	let o = 1, s = !1, c = !1, l = null, u = Id(), d = n === vd || n === _d, f = d, p = d;
	if (r && Yd(e, !0) && (s = !0, o = e.lineIndent > t ? 1 : e.lineIndent === t ? 0 : -1), o === 1) for (;;) {
		let r = e.input.charCodeAt(e.position), i = Ld(e);
		if (s && o !== 1 && (r === 33 || r === 38)) break;
		if (s && p && (u.tagStart !== Q || u.anchorStart !== Q) && (r === 33 || r === 38)) {
			let n = Ld(e), r = t + 1;
			if (mf(e, e.position - e.lineStart, r, u) && e.events[n.eventsLength]?.type === Eu.MAPPING) return e.depth--, !0;
			Rd(e, n);
		}
		if (s && (r === 33 && u.tagStart !== Q || r === 38 && u.anchorStart !== Q) || !tf(e, u, n === hd) && !nf(e, u)) break;
		l === null && (l = i), Yd(e, !0) ? (s = !0, f = p, o = e.lineIndent > t ? 1 : e.lineIndent === t ? 0 : -1) : f = !1;
	}
	if (f &&= s || i, o === 1 || n === vd) {
		let r = n === hd || n === gd ? t : t + 1, i = e.position - e.lineStart;
		if (o === 1) {
			if (f && (pf(e, i, u) || mf(e, i, r, u)) || ff(e, r, u)) c = !0;
			else {
				let t = e.input.charCodeAt(e.position);
				if (l !== null && a && p && !f && t !== 124 && t !== 62) {
					let t = Ld(e), n = l.position - l.lineStart;
					Rd(e, l), mf(e, n, r, Id()) && e.events[t.eventsLength]?.type === Eu.MAPPING ? c = !0 : Rd(e, t);
				}
				!c && (d && cf(e, r, u) || of(e, r, u) || sf(e, r, u) || rf(e, u) || uf(e, r, n, u)) && (c = !0);
			}
		} else o === 0 && (c = f && pf(e, i, u));
	}
	return d &&= !c, !c && (u.anchorStart !== Q || u.tagStart !== Q || d) && (Md(e, Q, Q, u.anchorStart, u.anchorEnd, u.tagStart, u.tagEnd, Z.PLAIN), c = !0), e.depth--, c || u.anchorStart !== Q || u.tagStart !== Q;
}
function gf(e) {
	if (e.lineIndent > 0 || e.input.charCodeAt(e.position) !== 37) return !1;
	e.position++;
	let t = e.position;
	for (; e.input.charCodeAt(e.position) !== 0 && !Vd(e.input.charCodeAt(e.position));) e.position++;
	let n = e.input.slice(t, e.position), r = [];
	for (n.length === 0 && $(e, "directive name must not be less than one character in length"); e.input.charCodeAt(e.position) !== 0 && !zd(e.input.charCodeAt(e.position));) {
		for (; Bd(e.input.charCodeAt(e.position));) e.position++;
		if (e.input.charCodeAt(e.position) === 35 || zd(e.input.charCodeAt(e.position)) || e.input.charCodeAt(e.position) === 0) break;
		let t = e.position;
		for (; e.input.charCodeAt(e.position) !== 0 && !Vd(e.input.charCodeAt(e.position));) e.position++;
		r.push(e.input.slice(t, e.position));
	}
	if (zd(e.input.charCodeAt(e.position)) && Jd(e), n === "YAML") {
		e.directives.some((e) => e.kind === "yaml") && $(e, "duplication of %YAML directive"), r.length !== 1 && $(e, "YAML directive accepts exactly one argument");
		let t = /^([0-9]+)\.([0-9]+)$/.exec(r[0]);
		t === null && $(e, "ill-formed argument of the YAML directive"), parseInt(t[1], 10) !== 1 && $(e, "unacceptable YAML version of the document"), e.directives.push({
			kind: "yaml",
			version: r[0]
		});
	} else if (n === "TAG") {
		r.length !== 2 && $(e, "TAG directive accepts exactly two arguments");
		let [t, n] = r;
		xd.test(t) || $(e, "ill-formed tag handle (first argument) of the TAG directive"), md.call(e.tagHandlers, t) && $(e, `there is a previously declared suffix for "${t}" tag handle`), Ed.test(n) || $(e, "ill-formed tag prefix (second argument) of the TAG directive"), e.tagHandlers[t] = n, e.directives.push({
			kind: "tag",
			handle: t,
			prefix: n
		});
	}
	return !0;
}
function _f(e) {
	e.directives = [], e.tagHandlers = Object.create(null);
	let t = !1;
	for (Yd(e, !0); gf(e);) t = !0, Yd(e, !0);
	let n = !1, r = !1, i = !0;
	if (e.lineIndent === 0 && e.input.charCodeAt(e.position) === 45 && e.input.charCodeAt(e.position + 1) === 45 && e.input.charCodeAt(e.position + 2) === 45 && Hd(e.input.charCodeAt(e.position + 3))) {
		n = !0;
		let t = e.line;
		e.position += 3, Yd(e, !0), i = e.line > t;
	} else t && $(e, "directives end mark is expected");
	let a = e.events.length;
	if (!n && e.position === e.lineStart && e.input.charCodeAt(e.position) === 46 && Xd(e)) {
		e.position += 3, Yd(e, !0);
		return;
	}
	if (Od(e, n, !1), hf(e, e.lineIndent - 1, vd, !1, i, i) || Fd(e), Yd(e, !0), e.position === e.lineStart && Xd(e) && (r = e.input.charCodeAt(e.position) === 46, r)) {
		let t = e.line;
		e.position += 3, Yd(e, !0), e.line === t && e.position < e.length && $(e, "end of the stream or a document separator is expected");
	}
	let o = e.events[a];
	o?.type === Eu.DOCUMENT && (o.explicitEnd = r), Pd(e), !r && e.position < e.length && !Qd(e) && $(e, "end of the stream or a document separator is expected");
}
function vf(e, t) {
	let n = e.length, r = {
		...Dd,
		...t,
		input: `${e}\0`,
		length: n,
		position: 0,
		line: 0,
		lineStart: 0,
		lineIndent: 0,
		firstTabInLine: -1,
		depth: 0,
		directives: [],
		tagHandlers: Object.create(null),
		events: []
	}, i = e.indexOf("\0");
	for (i !== -1 && Tu.throwAt(e, i, "null byte is not allowed in input", r.filename); r.position < r.length && (Zd(r), Yd(r, !0), !(r.position >= r.length));) {
		let e = r.position;
		_f(r), r.position === e &&
		/* c8 ignore next */
		$(r, "can not read a document");
	}
	return r.events;
}
var yf = {
	...Dd,
	...ed
};
function bf(e, t = {}) {
	let n = {
		...yf,
		...t
	}, r = String(e), i = Object.keys(Dd), a = Object.keys(ed);
	return pd(vf(r, su(n, i)), {
		...su(n, a),
		source: r
	});
}
function xf(e, t) {
	let n = bf(e, t);
	if (n.length === 0) throw new Tu("expected a document, but the input is empty");
	if (n.length === 1) return n[0];
	throw new Tu("expected a single document in the stream, but found more");
}
var Sf = Symbol("INVALID");
function Cf(e) {
	let t = new Set([
		e.defaultScalarTag,
		e.defaultSequenceTag,
		e.defaultMappingTag
	].filter((e) => e !== void 0)), n = e.implicitScalarTags, r = e.tags.filter((e) => !(e.nodeKind === "scalar" && e.implicit) && !t.has(e)), i = e.tags.filter((e) => t.has(e));
	return [
		...n.map((e) => ({
			tag: e,
			implicitTag: !0
		})),
		...r.map((e) => ({
			tag: e,
			implicitTag: !1
		})),
		...i.map((e) => ({
			tag: e,
			implicitTag: !0
		}))
	];
}
function wf(e, t) {
	for (let n = 0, r = e.representTypes.length; n < r; n += 1) {
		let { tag: r, implicitTag: i } = e.representTypes[n];
		if (r.identify(t)) {
			let e;
			return e = r.matchByTagPrefix ? r.representTagName(t) : r.tagName, {
				tag: r,
				tagName: e,
				implicitTag: i
			};
		}
	}
	return null;
}
function Tf(e, t) {
	if (!e.noRefs && typeof t == "object" && t) {
		let n = e.refs.get(t);
		if (n) return n.anchor === void 0 && (n.anchor = `ref_${e.refCounter++}`), {
			kind: "alias",
			anchor: n.anchor
		};
	}
	let n = wf(e, t);
	if (!n) {
		if (t === void 0 || e.skipInvalid) return Sf;
		throw new Tu(`unacceptable kind of an object to dump ${Object.prototype.toString.call(t)}`);
	}
	let { tag: r, tagName: i, implicitTag: a } = n, o = a ? i : Zu(i);
	if (r.nodeKind === "scalar") return {
		kind: "scalar",
		tag: o,
		tagged: !a,
		style: Z.PLAIN,
		value: r.represent(t)
	};
	if (r.nodeKind === "sequence") {
		let n = r.represent(t), i = {
			kind: "sequence",
			tag: o,
			tagged: !a,
			style: Du.BLOCK,
			items: []
		};
		e.noRefs || e.refs.set(t, i);
		for (let t = 0, r = n.length; t < r; t += 1) {
			let r = Tf(e, n[t]);
			r === Sf && n[t] === void 0 && (r = Tf(e, null)), r !== Sf && i.items.push(r);
		}
		return i;
	}
	let s = r.represent(t), c = {
		kind: "mapping",
		tag: o,
		tagged: !a,
		style: Du.BLOCK,
		items: []
	};
	e.noRefs || e.refs.set(t, c);
	for (let [t, n] of s) {
		let r = Tf(e, t);
		if (r === Sf) continue;
		let i = Tf(e, n);
		i !== Sf && c.items.push({
			key: r,
			value: i
		});
	}
	return c;
}
function Ef(e, t, n = {}) {
	let r = Tf({
		representTypes: Cf(t),
		noRefs: n.noRefs ?? !1,
		skipInvalid: n.skipInvalid ?? !1,
		refs: /* @__PURE__ */ new Map(),
		refCounter: 0
	}, e);
	return [{
		contents: r === Sf ? null : r,
		directives: []
	}];
}
var Df = Symbol("visit:break"), Of = Symbol("visit:skip");
function kf(e, t, n) {
	let r = t(e, n);
	if (r === Df) return !0;
	if (r === Of) return !1;
	let i = n.depth + 1;
	switch (e.kind) {
		case "sequence":
			for (let n of e.items) if (kf(n, t, {
				depth: i,
				parent: e,
				isKey: !1
			})) return !0;
			break;
		case "mapping": for (let { key: n, value: r } of e.items) if (kf(n, t, {
			depth: i,
			parent: e,
			isKey: !0
		}) || kf(r, t, {
			depth: i,
			parent: e,
			isKey: !1
		})) return !0;
	}
	return !1;
}
function Af(e, t) {
	for (let n of e) if (n.contents && kf(n.contents, t, {
		depth: 0,
		parent: null,
		isKey: !1
	})) return;
}
function jf(e, t) {
	return !!(e & 1 << t);
}
var Mf = {
	applyQuoteFlowKeysOption: Pf,
	doubleQuoteForInvisibles: Ff,
	doubleQuoteWhitespaceOnly: If,
	applyForceQuotesOption: Lf,
	tryLongOrMultilineAsBlock: Rf,
	quoteInvalidPlain: zf,
	fallbackToDoubleQuoted: Bf
};
function Nf(e) {
	return e.presenterOptions.quoteStyle === "single" && jf(e.allowedStylesMask, Z.SINGLE_QUOTED) ? Z.SINGLE_QUOTED : Z.DOUBLE_QUOTED;
}
function Pf(e) {
	e.presenterOptions.quoteFlowKeys && e.isKey && e.flowOnly && e.style === Z.PLAIN && (e.style = Z.DOUBLE_QUOTED);
}
function Ff(e) {
	e.style === Z.PLAIN && /[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(e.node.value) && (e.style = Z.DOUBLE_QUOTED);
}
function If(e) {
	e.style === Z.PLAIN && /^\s+$/.test(e.node.value) && (e.style = Z.DOUBLE_QUOTED);
}
function Lf(e) {
	e.presenterOptions.forceQuotes && (e.isKey || e.style !== Z.PLAIN || e.node.tag === e.presenterOptions.schema.defaultScalarTag.tagName && (e.style = e.node.value.includes("\n") ? Z.DOUBLE_QUOTED : Nf(e)));
}
function Rf(e) {
	if (e.style !== Z.PLAIN || e.isKey) return;
	let t = e.node.value, n = t.indexOf("\n") !== -1;
	if (!jf(e.allowedStylesMask, Z.LITERAL_BLOCK)) {
		n && (e.style = Z.DOUBLE_QUOTED);
		return;
	}
	let r = e.presenterOptions.lineWidth;
	if (r === -1) {
		n && (e.style = Z.LITERAL_BLOCK);
		return;
	}
	let i = Math.max(Math.min(r, 40), r - e.shiftOfContent), a = 0, o = !1;
	for (; a <= t.length;) {
		let e = t.length, n = t.indexOf("\n", a);
		n !== -1 && (e = n);
		let r = t.slice(a, e);
		if (r.length > i && r[0] !== " " && / [^ \t]/.test(r) && (o = !0), n === -1) break;
		a = n + 1;
	}
	o ? e.style = Z.FOLDED_BLOCK : n && (e.style = Z.LITERAL_BLOCK);
}
function zf(e) {
	e.style === Z.PLAIN && !jf(e.allowedStylesMask, Z.PLAIN) && (e.style = Nf(e));
}
function Bf(e) {
	jf(e.allowedStylesMask, e.style) || (e.style = Z.DOUBLE_QUOTED);
}
function Vf(e, t) {
	return e | 1 << t;
}
var Hf = "[\\x09\\x0A\\x0D\\x20-\\x7E\\x85\\xA0-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}]", Uf = "[\\n\\r]", Wf = "\\uFEFF", Gf = "[ \\t]", Kf = `(?:(?!(?:${Uf}|${Wf}))${Hf})`, qf = `(?:(?!${Gf})${Kf})`, Jf = "[\\x09\\x20-\\uD7FF\\uE000-\\uFFFF\\u{10000}-\\u{10FFFF}]", Yf = "[-?:,\\[\\]{}#&*!|>'\"%@`]", Xf = "[,\\[\\]{}]", Zf = qf, Qf = `(?:(?!${Xf})${qf})`, $f = `(?:(?:(?!${Yf})${qf})|[?:-](?=${Zf}))`, ep = `(?:(?:(?!${Yf})${qf})|[?:-](?=${Qf}))`, tp = `(?:(?:(?![:#])${Zf})|:(?=${Zf}))#*`, np = `(?:(?:(?![:#])${Qf})|:(?=${Qf}))#*`, rp = `(?:${Gf}*${tp})*`, ip = `(?:${Gf}*${np})*`, ap = `${$f}#*${rp}`, op = `${ep}#*${ip}`, sp = ap, cp = op, lp = `\\n+${tp}${rp}`, up = `\\n+${np}${ip}`, dp = `${ap}(?:${lp})*`, fp = `${op}(?:${up})*`, pp = RegExp(`^(?:${dp})$`, "u"), mp = RegExp(`^(?:${fp})$`, "u"), hp = RegExp(`^(?:${sp})$`, "u"), gp = RegExp(`^(?:${cp})$`, "u"), _p = RegExp(`^(?:${Jf})*$`, "u"), vp = RegExp(`^(?:${Jf}|\\n)*$`, "u"), yp = RegExp(`^(?:${Kf}|\\n)*$`, "u"), bp = /^(?:---|\.\.\.)(?=$|[ \t\n\r])/, xp = /^(?:---|\.\.\.)(?=$|[ \t\n\r])/m;
function Sp(e) {
	let t = e.node.value;
	if (t !== "") {
		if (!(e.isKey ? e.flowOnly ? gp : hp : e.flowOnly ? mp : pp).test(t) || e.shiftOfFirstLine === 0 && bp.test(t)) return !1;
		if (e.shiftOfContent === 0) {
			let e = t.indexOf("\n");
			if (e !== -1) {
				let n = t.slice(e + 1);
				if (xp.test(n)) return !1;
			}
		}
	}
	let n = e.presenterOptions.schema.resolveImplicitScalarTag(t).tag.tagName;
	return !(!e.node.tagged && n !== e.node.tag || !e.node.tagged && t === "=" && n === e.presenterOptions.schema.defaultScalarTag.tagName);
}
function Cp(e) {
	let t = e.node.value;
	if (!(e.isKey ? _p : vp).test(t) || /[ \t]\n|\n[ \t]/.test(t)) return !1;
	if (!e.isKey && e.shiftOfContent === 0) {
		let e = t.indexOf("\n");
		if (e !== -1 && xp.test(t.slice(e + 1))) return !1;
	}
	return !0;
}
function wp(e) {
	if (e.flowOnly || !yp.test(e.node.value)) return !1;
	let t = e.shiftOfContent - e.shiftOfParent;
	return !(t < 1 || t > 9 && /^\n* /.test(e.node.value) || e.shiftOfContent === 0 && xp.test(e.node.value));
}
function Tp(e) {
	let t = Vf(0, Z.DOUBLE_QUOTED);
	Sp(e) && (t = Vf(t, Z.PLAIN)), Cp(e) && (t = Vf(t, Z.SINGLE_QUOTED)), wp(e) && (t = Vf(Vf(t, Z.LITERAL_BLOCK), Z.FOLDED_BLOCK)), e.allowedStylesMask = t;
}
function Ep(e) {
	switch (e.style) {
		case Z.PLAIN: return Dp(e);
		case Z.SINGLE_QUOTED: return Op(e);
		case Z.LITERAL_BLOCK: return kp(e);
		case Z.FOLDED_BLOCK: return Ap(e);
		case Z.DOUBLE_QUOTED: return jp(e);
	}
}
function Dp(e) {
	return Mp(e.node.value, e.shiftOfContent);
}
function Op(e) {
	return `'${Mp(e.node.value, e.shiftOfContent).replace(/'/g, "''")}'`;
}
function kp(e) {
	let t = e.node.value;
	return "|" + Fp(t, e.shiftOfParent, e.shiftOfContent) + Ip(Np(t, e.shiftOfContent));
}
function Ap(e) {
	let t = e.node.value, n = e.presenterOptions.lineWidth, r = Infinity;
	return n !== -1 && (r = Math.max(Math.min(n, 40), n - e.shiftOfContent)), ">" + Fp(t, e.shiftOfParent, e.shiftOfContent) + Ip(Np(zp(t, r), e.shiftOfContent));
}
function jp(e) {
	return `"${Hp(e.node.value)}"`;
}
function Mp(e, t) {
	let n = e.indexOf("\n");
	if (n === -1) return e;
	let r = " ".repeat(t), i = e.slice(0, n), a = /(\n+)([^\n]*)/g;
	a.lastIndex = n;
	let o;
	for (; o = a.exec(e);) {
		let e = o[1].length, t = o[2];
		i += "\n".repeat(e + 1) + r + t;
	}
	return i;
}
function Np(e, t) {
	let n = " ".repeat(t), r = 0, i = "", a = e.length;
	for (; r < a;) {
		let t, o = e.indexOf("\n", r);
		o === -1 ? (t = e.slice(r), r = a) : (t = e.slice(r, o + 1), r = o + 1), t.length && t !== "\n" && (i += n), i += t;
	}
	return i;
}
function Pp(e) {
	return /^\n* /.test(e);
}
function Fp(e, t, n) {
	let r = Pp(e) ? String(n - t) : "", i = e[e.length - 1] === "\n";
	return `${r}${i && (e[e.length - 2] === "\n" || e === "\n") ? "+" : i ? "" : "-"}\n`;
}
function Ip(e) {
	return e[e.length - 1] === "\n" ? e.slice(0, -1) : e;
}
function Lp(e) {
	return e === " " || e === "	";
}
function Rp(e, t) {
	if (e === "" || Lp(e[0])) return e;
	let n = / [^ \t]/g, r, i = 0, a, o = 0, s = 0, c = "";
	for (; r = n.exec(e);) s = r.index, s - i > t && (a = o > i ? o : s, c += `\n${e.slice(i, a)}`, i = a + 1), o = s;
	return c += "\n", e.length - i > t && o > i ? c += `${e.slice(i, o)}\n${e.slice(o + 1)}` : c += e.slice(i), c.slice(1);
}
function zp(e, t) {
	let n = /(\n+)([^\n]*)/g, r = e.indexOf("\n");
	r === -1 && (r = e.length), n.lastIndex = r;
	let i = Rp(e.slice(0, r), t), a = e[0] === "\n" || Lp(e[0]), o, s;
	for (; s = n.exec(e);) {
		let e = s[1], n = s[2];
		o = n !== "" && Lp(n[0]), i += e + (!a && !o && n !== "" ? "\n" : "") + Rp(n, t), a = o;
	}
	return i;
}
var Bp = /["\\\x00-\x1F\x7F-\xA0\u2028\u2029\uD800-\uDFFF\uFEFF\uFFFE\uFFFF]/gu;
function Vp(e) {
	switch (e) {
		case "\0": return "\\0";
		case "\x07": return "\\a";
		case "\b": return "\\b";
		case "	": return "\\t";
		case "\n": return "\\n";
		case "\v": return "\\v";
		case "\f": return "\\f";
		case "\r": return "\\r";
		case "\x1B": return "\\e";
		case "\"": return "\\\"";
		case "\\": return "\\\\";
		case "": return "\\N";
		case "\xA0": return "\\_";
		case "\u2028": return "\\L";
		case "\u2029": return "\\P";
	}
	let t = e.charCodeAt(0), n = t.toString(16).toUpperCase();
	return t <= 255 ? `\\x${"0".repeat(2 - n.length)}${n}` : `\\u${"0".repeat(4 - n.length)}${n}`;
}
function Hp(e) {
	return e.replace(Bp, Vp);
}
var Up = 10, Wp = {
	indent: 2,
	seqNoIndent: !1,
	seqInlineFirst: !0,
	lineWidth: 80,
	flowBracketPadding: !1,
	flowSkipCommaSpace: !1,
	flowSkipColonSpace: !1,
	quoteFlowKeys: !1,
	quoteStyle: "single",
	forceQuotes: !1,
	scalarStyleRules: Object.keys(Mf).map((e) => Reflect.get(Mf, e)),
	tagBeforeAnchor: !1
};
function Gp(e) {
	return e.tagged ? e.tag : Zu(e.tag);
}
function Kp(e) {
	let t = {
		...Wp,
		...e
	};
	return t.flowSkipColonSpace && (t.quoteFlowKeys = !0), {
		...t,
		defaultScalarTagName: t.schema.defaultScalarTag.tagName,
		openEnded: !1
	};
}
function qp(e, t) {
	return `\n${" ".repeat(e.indent * t)}`;
}
function Jp(e, t, n, r, i, a) {
	return {
		node: t,
		parent: n,
		level: r,
		isKey: i,
		flowOnly: a,
		shiftOfParent: r === 0 ? -1 : e.indent * (r - 1),
		shiftOfContent: e.indent * Math.max(1, r),
		shiftOfFirstLine: r === 0 ? 0 : e.indent * r,
		presenterOptions: e,
		allowedStylesMask: 0,
		style: t.style
	};
}
function Yp(e, t, n) {
	let r = "";
	for (let i = 0, a = n.items.length; i < a; i += 1) {
		let a = em(e, t, n.items[i], n, {}).text;
		i > 0 && (r += `,${e.flowSkipCommaSpace ? "" : " "}`), r += a;
	}
	let i = e.flowBracketPadding && n.items.length > 0 ? " " : "";
	return `[${i}${r}${i}]`;
}
function Xp(e, t, n, r) {
	let i = "";
	for (let a = 0, o = n.items.length; a < o; a += 1) {
		let o = em(e, t + 1, n.items[a], n, {
			block: !0,
			compact: e.seqInlineFirst,
			isblockseq: !0
		}).text;
		r && i === "" || (i += qp(e, t)), o === "" || Up === o.charCodeAt(0) ? i += "-" : i += "- ", i += o;
	}
	return i;
}
function Zp(e, t, n) {
	let r = "";
	for (let { key: i, value: a } of n.items) {
		let o = "";
		r !== "" && (o += `,${e.flowSkipCommaSpace ? "" : " "}`);
		let s = em(e, t, i, n, { iskey: !0 }), c = s.text, l = em(e, t, a, n, {}).text, u = e.flowSkipColonSpace || l === "" ? "" : " ", d = i.kind === "scalar" && s.noBody && (i.tagged || i.anchor !== void 0), f = i.kind === "alias" || d ? " " : "";
		o += `${c}${f}:${u}${l}`, r += o;
	}
	let i = e.flowBracketPadding && r !== "" ? " " : "";
	return `{${i}${r}${i}}`;
}
function Qp(e, t, n, r) {
	let i = "";
	for (let a = 0, o = n.items.length; a < o; a += 1) {
		let o = "";
		r && i === "" || (o += qp(e, t));
		let { key: s, value: c } = n.items[a], l = (s.kind === "mapping" || s.kind === "sequence") && s.style === Du.BLOCK && s.items.length !== 0 || s.kind === "scalar" && (s.style === Z.LITERAL_BLOCK || s.style === Z.FOLDED_BLOCK), u = l ? em(e, t + 1, s, n, {
			block: !0,
			compact: !0,
			isblockseq: !$p(e, s, t + 1)
		}) : em(e, t + 1, s, n, {
			block: !0,
			compact: !0,
			iskey: !0
		}), d = u.text, f = s.kind === "scalar" && s.value.indexOf("\n") !== -1, p = d.length > 1024 && /^[\s\S]{1025}/u.test(d), m = l || f || p;
		m && (d && Up === d.charCodeAt(0) ? o += "?" : o += "? "), o += d, m && (o += qp(e, t));
		let h = em(e, t + 1, c, n, {
			block: !0,
			compact: m,
			isblockseq: m && !$p(e, c, t + 1)
		}).text, g = s.kind === "scalar" && u.noBody && (s.tagged || s.anchor !== void 0), _ = !m && (s.kind === "alias" || g) ? " " : "";
		h === "" || Up === h.charCodeAt(0) ? o += `${_}:` : o += `${_}: `, o += h, i += o;
	}
	return i;
}
function $p(e, t, n) {
	return t.kind === "alias" || t.tagged || t.anchor !== void 0 || e.indent < 2 && n > 0;
}
function em(e, t, n, r, i) {
	if (n.kind === "alias") return e.openEnded = !1, {
		text: `*${n.anchor}`,
		noBody: !1
	};
	let { block: a = !1, iskey: o = !1, isblockseq: s = !1 } = i, c = i.compact ?? !1, l = n.anchor !== void 0;
	$p(e, n, t) && (c = !1);
	let u, d = n.tagged, f = a && (n.kind === "mapping" || n.kind === "sequence") && n.style === Du.BLOCK && n.items.length !== 0;
	if (n.kind === "mapping") u = f ? Qp(e, t, n, c) : Zp(e, t, n);
	else if (n.kind === "sequence") u = f ? e.seqNoIndent && !s && t > 0 ? Xp(e, t - 1, n, c) : Xp(e, t, n, c) : Yp(e, t, n);
	else {
		let i = Jp(e, n, r, t, o, !a);
		Tp(i);
		for (let t of e.scalarStyleRules) t(i);
		u = Ep(i), e.openEnded = (i.style === Z.LITERAL_BLOCK || i.style === Z.FOLDED_BLOCK) && (n.value === "\n" || n.value.endsWith("\n\n")), d = n.tagged || u === "" && i.flowOnly && r?.kind === "sequence" && !l || i.style !== Z.PLAIN && n.tag !== e.defaultScalarTagName;
	}
	n.kind !== "mapping" && n.kind !== "sequence" || f || (e.openEnded = !1), f && c && t > 0 && e.indent > 2 && (u = `${" ".repeat(e.indent - 2)}${u}`);
	let p = u === "", m = u;
	if (d || l) {
		let t = [], r = d ? Gp(n) : null, i = l ? `&${n.anchor}` : null;
		e.tagBeforeAnchor ? (r !== null && t.push(r), i !== null && t.push(i)) : (i !== null && t.push(i), r !== null && t.push(r));
		let a = u === "" || u.charCodeAt(0) === Up ? "" : " ";
		m = `${t.join(" ")}${a}${u}`;
	}
	return {
		text: m,
		noBody: p
	};
}
function tm(e) {
	return (e.kind === "sequence" || e.kind === "mapping") && e.style === Du.BLOCK && e.items.length !== 0 && !e.tagged && e.anchor === void 0;
}
function nm(e) {
	let t = "";
	for (let n of e.directives) {
		if (n.kind === "yaml") {
			t += `%YAML ${n.version}\n`;
			continue;
		}
		let { handle: e, prefix: r } = n;
		t += `%TAG ${e} ${r}\n`;
	}
	return t;
}
function rm(e, t) {
	let n = Kp(t), r = "", i = !1;
	for (let t = 0; t < e.length; t += 1) {
		let a = e[t];
		n.openEnded = !1;
		let o = nm(a), s = o !== "", c = a.explicitStart || s || t > 0 && !i;
		if (r += o, a.contents === null) c && (r += "---\n");
		else if (c) {
			let e = em(n, 0, a.contents, null, {
				block: !0,
				compact: !0
			}).text, t = e === "" ? "" : s || tm(a.contents) ? "\n" : " ";
			r += `---${t}${e}\n`;
		} else r += em(n, 0, a.contents, null, {
			block: !0,
			compact: !0
		}).text + "\n";
		i = a.explicitEnd || n.openEnded, i && (r += "...\n");
	}
	return r;
}
var im = {
	...Wp,
	schema: vu,
	skipInvalid: !1,
	noRefs: !1,
	flowLevel: -1,
	sortKeys: !1,
	transform: () => {}
};
function am(e, t) {
	let n = String(e), r = String(t);
	return n < r ? -1 : +(n > r);
}
function om(e, t = {}) {
	let n = {
		...im,
		...t
	}, r = Ef(e, n.schema, {
		noRefs: n.noRefs,
		skipInvalid: n.skipInvalid
	});
	if (n.flowLevel >= 0 && Af(r, (e, t) => {
		if (!(t.depth < n.flowLevel)) return (e.kind === "sequence" || e.kind === "mapping") && (e.style = Du.FLOW), Of;
	}), n.sortKeys) {
		let e = n.sortKeys === !0 ? am : n.sortKeys;
		Af(r, (t) => {
			t.kind === "mapping" && t.items.sort((t, n) => e(t.key.kind === "scalar" ? t.key.value : "", n.key.kind === "scalar" ? n.key.value : ""));
		});
	}
	return n.transform(r), rm(r, {
		...su(n, Object.keys(Wp)),
		schema: n.schema
	});
}
Eu.DOCUMENT, Eu.SEQUENCE, Eu.MAPPING, Eu.SCALAR, Eu.ALIAS, Eu.POP, Z.PLAIN, Z.SINGLE_QUOTED, Z.DOUBLE_QUOTED, Z.LITERAL_BLOCK, Z.FOLDED_BLOCK, Du.BLOCK, Du.FLOW, Ou.CLIP, Ou.STRIP, Ou.KEEP;
// src/utils/curveYaml.ts
async function sm(e) {
	if (typeof navigator < "u" && navigator.clipboard && typeof navigator.clipboard.writeText == "function") try {
		return await navigator.clipboard.writeText(e), !0;
	} catch {}
	if (typeof document < "u") try {
		let t = document.createElement("textarea");
		t.value = e, t.style.position = "fixed", t.style.opacity = "0", document.body.appendChild(t), t.focus(), t.select();
		let n = document.execCommand("copy");
		return document.body.removeChild(t), n;
	} catch {
		return !1;
	}
	return !1;
}
function cm(e) {
	return !e || e.length === 0 ? "schedule: []\n" : om({ schedule: [...e].sort((e, t) => Vc(e.time) - Vc(t.time)).map((e) => {
		let t = {
			time: String(e.time),
			brightness: Math.round(Number(e.brightness))
		};
		return e.temp !== void 0 && e.temp !== null && (t.temp = Math.round(Number(e.temp))), e.lights && Object.keys(e.lights).length > 0 && (t.lights = e.lights), e.dynamic && (t.dynamic = e.dynamic), t;
	}) }, {
		indent: 2,
		lineWidth: -1
	});
}
function lm(e) {
	if (e == null) return null;
	let t = String(e).trim().match(/^(\d{1,2}):(\d{2})$/);
	if (!t) return null;
	let n = parseInt(t[1], 10), r = parseInt(t[2], 10);
	return n < 0 || n > 23 || r < 0 || r > 59 ? null : `${String(n).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}
function um(e) {
	if (!e || typeof e != "string" || !e.trim()) return {
		success: !1,
		error: "YAML input is empty."
	};
	let t;
	try {
		t = xf(e);
	} catch (e) {
		return {
			success: !1,
			error: `Invalid YAML syntax: ${e.message || e}`
		};
	}
	if (!t) return {
		success: !1,
		error: "Parsed YAML produced no data."
	};
	let n = null;
	if (Array.isArray(t)) n = t;
	else if (typeof t == "object") {
		if (Array.isArray(t.schedule)) n = t.schedule;
		else {
			let e = Object.keys(t);
			for (let r of e) if (t[r] && typeof t[r] == "object" && Array.isArray(t[r].schedule)) {
				n = t[r].schedule;
				break;
			}
		}
	}
	if (!n || !Array.isArray(n)) return {
		success: !1,
		error: "Expected a list of schedule steps or an object with a \"schedule\" list."
	};
	if (n.length < 2) return {
		success: !1,
		error: "A valid schedule requires at least 2 checkpoints across the day."
	};
	let r = [];
	for (let e = 0; e < n.length; e++) {
		let t = n[e];
		if (!t || typeof t != "object") return {
			success: !1,
			error: `Step #${e + 1} is not a valid object.`
		};
		let i = t.dynamic && typeof t.dynamic == "object" && ["sun", "sensor"].includes(t.dynamic.type) ? t.dynamic : void 0, a = lm(t.time ?? (i ? "00:00" : void 0));
		if (!a) return {
			success: !1,
			error: `Step #${e + 1} has an invalid time '${t.time}'. Expected 'HH:MM' (00:00 - 23:59).`
		};
		let o = Number(t.brightness);
		if (isNaN(o) || o < 0 || o > 100) return {
			success: !1,
			error: `Step #${e + 1} (${a}) brightness '${t.brightness}' must be a number between 0 and 100.`
		};
		let s;
		if (t.temp !== void 0 && t.temp !== null) {
			let n = Number(t.temp);
			if (isNaN(n) || n < 1e3 || n > 1e4) return {
				success: !1,
				error: `Step #${e + 1} (${a}) color temperature '${t.temp}' must be between 1000K and 10000K.`
			};
			s = Math.round(n);
		}
		r.push({
			id: t.id ? String(t.id) : `step-${Date.now()}-${e}`,
			time: a,
			brightness: Math.round(o),
			temp: s,
			lights: t.lights && typeof t.lights == "object" ? t.lights : void 0,
			dynamic: i
		});
	}
	r.sort((e, t) => Vc(e.time) - Vc(t.time));
	let i = /* @__PURE__ */ new Set();
	for (let e of r) {
		if (!e.dynamic && i.has(e.time)) return {
			success: !1,
			error: `Duplicate checkpoint time '${e.time}' found. Each fixed checkpoint must have a distinct time.`
		};
		e.dynamic || i.add(e.time);
	}
	return {
		success: !0,
		data: r
	};
}
function dm(e, t) {
	let n = [...e].sort((e, t) => e[0] - t[0]), r = [];
	t && r.push(`name: ${t}`), r.push("points:");
	for (let [e, t] of n) r.push(`  - [${Math.round(e)}, ${Math.round(t)}]`);
	return r.join("\n") + "\n";
}
function fm(e) {
	if (!e || typeof e != "string" || !e.trim()) return {
		success: !1,
		error: "YAML input is empty."
	};
	let t;
	try {
		t = xf(e);
	} catch (e) {
		return {
			success: !1,
			error: `Invalid YAML syntax: ${e.message || e}`
		};
	}
	if (!t) return {
		success: !1,
		error: "Parsed YAML produced no data."
	};
	let n = null, r;
	if (Array.isArray(t)) t.length > 0 && Array.isArray(t[0]) && (n = t);
	else if (typeof t == "object") {
		if (t.name && typeof t.name == "string" && (r = t.name), Array.isArray(t.points)) n = t.points;
		else {
			let e = Object.keys(t);
			for (let i of e) {
				let e = t[i];
				if (e && typeof e == "object") {
					if (Array.isArray(e.points)) {
						n = e.points, r ||= e.name || i;
						break;
					}
					if (e && typeof e == "object") {
						let t = Object.keys(e);
						for (let i of t) if (e[i] && typeof e[i] == "object" && Array.isArray(e[i].points)) {
							n = e[i].points, r ||= e[i].name || i;
							break;
						}
						if (n) break;
					}
				}
			}
		}
	}
	if (!n || !Array.isArray(n)) return {
		success: !1,
		error: "Expected a list of [room_brightness, fixture_brightness] points or an object with \"points\"."
	};
	if (n.length < 2) return {
		success: !1,
		error: "A curve requires at least 2 control points."
	};
	let i = [];
	for (let e = 0; e < n.length; e++) {
		let t = n[e];
		if (!Array.isArray(t) || t.length < 2) return {
			success: !1,
			error: `Point #${e + 1} is invalid. Expected [x, y] coordinates.`
		};
		let r = Number(t[0]), a = Number(t[1]);
		if (isNaN(r) || r < 0 || r > 100) return {
			success: !1,
			error: `Point #${e + 1} Room Brightness '${t[0]}' must be between 0 and 100.`
		};
		if (isNaN(a) || a < 0 || a > 100) return {
			success: !1,
			error: `Point #${e + 1} Fixture Brightness '${t[1]}' must be between 0 and 100.`
		};
		i.push([Math.round(r), Math.round(a)]);
	}
	return i.sort((e, t) => e[0] - t[0]), {
		success: !0,
		points: i,
		name: r
	};
}
// src/components/CircadianTimeline.vue?vue&type=script&setup=true&lang.ts
var pm = { class: "flex items-center justify-between flex-wrap gap-2" }, mm = { class: "text-base font-bold text-slate-100 flex items-center gap-2" }, hm = {
	key: 0,
	class: "text-[10px] bg-rose-950/90 text-rose-300 border border-rose-700/70 px-2 py-0.5 rounded-full font-mono uppercase tracking-wider"
}, gm = { class: "flex items-center gap-2 flex-wrap" }, _m = { class: "relative select-none bg-slate-950/70 border border-slate-800/80 rounded-lg p-2" }, vm = ["viewBox"], ym = {
	id: "timelineKelvinGrad",
	x1: "0%",
	y1: "0%",
	x2: "100%",
	y2: "0%"
}, bm = ["offset", "stop-color"], xm = {
	stroke: "rgba(255, 255, 255, 0.07)",
	"stroke-dasharray": "3 3"
}, Sm = [
	"y1",
	"x2",
	"y2"
], Cm = [
	"y1",
	"x2",
	"y2"
], wm = [
	"y1",
	"x2",
	"y2"
], Tm = [
	"y1",
	"x2",
	"y2"
], Em = [
	"y1",
	"x2",
	"y2"
], Dm = {
	stroke: "rgba(255, 255, 255, 0.05)",
	"stroke-dasharray": "2 2"
}, Om = [
	"x1",
	"x2",
	"y2"
], km = ["d"], Am = ["d"], jm = [
	"x1",
	"x2",
	"y1",
	"y2"
], Mm = ["y", "width"], Nm = [
	"x1",
	"x2",
	"y2"
], Pm = ["cx", "cy"], Fm = ["cx", "cy"], Im = [
	"cx",
	"cy",
	"r",
	"fill",
	"stroke",
	"stroke-width",
	"onMouseenter",
	"onMousedown"
], Lm = ["cx", "cy"], Rm = {
	key: 0,
	class: "bg-slate-950/90 border border-slate-800 rounded-lg p-3.5 flex items-center justify-between flex-wrap gap-4"
}, zm = {
	key: 0,
	class: "w-full rounded border border-amber-800/60 bg-amber-950/30 px-3 py-2 text-xs text-amber-100"
}, Bm = { key: 0 }, Vm = {
	key: 1,
	class: "ml-2 text-rose-300"
}, Hm = { class: "flex items-center gap-3" }, Um = { class: "text-xs" }, Wm = { class: "font-bold text-slate-200 ml-1 font-mono" }, Gm = { class: "flex items-center gap-4 flex-wrap" }, Km = { class: "flex items-center gap-2 text-xs font-semibold text-slate-400" }, qm = ["value"], Jm = { class: "text-xs text-slate-400" }, Ym = ["value"], Xm = ["value", "disabled"], Zm = { class: "text-xs text-slate-400" }, Qm = {
	key: 0,
	class: "text-xs text-slate-400"
}, $m = {
	key: 1,
	class: "text-xs text-slate-400"
}, eh = { class: "text-xs text-slate-400" }, th = {
	key: 1,
	class: "flex items-center gap-2"
}, nh = { class: "flex items-center gap-2" }, rh = { class: "text-xs font-mono font-bold text-indigo-400 w-8" }, ih = { class: "flex items-center gap-2" }, ah = { class: "text-xs font-mono font-bold text-amber-300 w-14" }, oh = {
	class: "bg-slate-900 border border-slate-700 rounded-xl w-full max-w-xl p-5 shadow-2xl flex flex-col gap-4 text-slate-100",
	role: "dialog",
	"aria-modal": "true",
	"aria-labelledby": "timeline-import-title"
}, sh = {
	key: 0,
	class: "bg-rose-950/70 border border-rose-800 text-rose-300 text-xs px-3 py-2 rounded-lg flex items-center gap-2"
}, ch = {
	key: 1,
	class: "bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs px-3 py-2 rounded-lg flex items-center justify-between"
}, lh = { class: "flex justify-end items-center gap-2 pt-2 border-t border-slate-800" }, uh = ["disabled"], dh = 16, fh = /* @__PURE__ */ Jr({
	__name: "CircadianTimeline",
	props: {
		steps: {},
		scrubMinutes: {},
		liveMode: {},
		latitude: {},
		longitude: {},
		simulationDate: {},
		resolvedSteps: {}
	},
	emits: [
		"update:steps",
		"update:scrubMinutes",
		"selectStep"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ R(800), a = /* @__PURE__ */ R(200), o = J(() => Math.max(40, a.value - 26)), s = /* @__PURE__ */ R(null), c = /* @__PURE__ */ R(n.steps[0]?.id || null), l = /* @__PURE__ */ R(null), u = /* @__PURE__ */ R(null), d = /* @__PURE__ */ R(!1), f = /* @__PURE__ */ R(!1), p = /* @__PURE__ */ R(""), m = /* @__PURE__ */ R(null), h = /* @__PURE__ */ R(null);
		async function g() {
			await sm(cm(n.steps)) && (d.value = !0, setTimeout(() => {
				d.value = !1;
			}, 2e3));
		}
		function _() {
			if (!p.value.trim()) {
				m.value = null, h.value = null;
				return;
			}
			let e = um(p.value);
			e.success && e.data ? (h.value = e.data, m.value = null) : (h.value = null, m.value = e.error || "Failed to parse YAML.");
		}
		function v() {
			h.value && h.value.length !== 0 && (r("update:steps", h.value), c.value = h.value[0]?.id || null, y());
		}
		function y() {
			f.value = !1, p.value = "", m.value = null, h.value = null;
		}
		let b = null;
		function x() {
			if (!s.value) return;
			let e = s.value.getBoundingClientRect();
			e.width > 0 && e.height > 0 && (i.value = Math.round(e.width), a.value = Math.round(e.height));
		}
		ui(() => {
			x(), typeof ResizeObserver < "u" && s.value && (b = new ResizeObserver(() => {
				x();
			}), b.observe(s.value));
		});
		let S = J(() => n.steps.find((e) => e.id === c.value));
		function C() {
			S.value && r("update:scrubMinutes", Vc(S.value.time));
		}
		function w(e) {
			S.value && (e === "dynamic" ? S.value.dynamic = S.value.dynamic ?? {
				type: "sun",
				event: "sunrise",
				offset_value: 0,
				offset_unit: "time"
			} : S.value.dynamic = void 0, te());
		}
		let T = [{
			type: "sun",
			label: "Sun",
			enabled: !0
		}, {
			type: "sensor",
			label: "Ambient Sensor (coming later)",
			enabled: !1
		}];
		function ee(e) {
			S.value?.dynamic && e === "sun" && (S.value.dynamic.type = "sun", te());
		}
		function te() {
			S.value && r("update:steps", n.steps.map((e) => e.id === S.value?.id ? {
				...e,
				dynamic: e.dynamic ? { ...e.dynamic } : void 0
			} : e));
		}
		function E(e) {
			return e / 1440 * i.value;
		}
		function D(e) {
			return o.value - e / 100 * (o.value - dh);
		}
		function ne(e) {
			return Math.max(0, Math.min(1439, Math.round(e / i.value * 1440)));
		}
		function O(e) {
			let t = (o.value - e) / (o.value - dh);
			return Math.max(0, Math.min(100, Math.round(t * 100)));
		}
		let k = J(() => [...n.resolvedSteps ?? n.steps].sort((e, t) => Vc(e.time) - Vc(t.time))), A = J(() => n.steps.flatMap((e) => {
			if (!e.dynamic) return [];
			let t = Number(n.simulationDate?.slice(0, 4)) || (/* @__PURE__ */ new Date()).getFullYear(), r = zc(e.dynamic, new Date(t, 0, 1), n.latitude ?? 0, n.longitude ?? 0), i = `${e.dynamic.event ?? "sunrise"}${e.dynamic.elevation === void 0 ? "" : ` at ${e.dynamic.elevation}° ${e.dynamic.direction ?? "rising"}`} · ${n.latitude ?? 0}°, ${n.longitude ?? 0}° · yearly range ${Hc(r?.[0] ?? 0)}–${Hc(r?.[1] ?? 0)}`;
			return r ? [{
				id: e.id,
				range: r,
				brightness: e.brightness,
				tooltip: i
			}] : [];
		})), j = J(() => {
			let e = /* @__PURE__ */ new Date(`${n.simulationDate ?? (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}T12:00:00`), t = n.steps.map((t) => {
				let r = t.dynamic?.type === "sun" ? Rc(t.dynamic, e, n.latitude ?? 0, n.longitude ?? 0) : null, i = r === null ? Vc(t.time) : ((r - e.getTimezoneOffset()) % 1440 + 1440) % 1440;
				return {
					id: t.id,
					minute: i
				};
			}), r = /* @__PURE__ */ new Set();
			for (let e = 0; e < t.length; e++) for (let n = e + 1; n < t.length; n++) {
				let i = Math.abs(t[e].minute - t[n].minute);
				Math.min(i, 1440 - i) <= 1 && (r.add(t[e].id), r.add(t[n].id));
			}
			return r;
		}), re = J(() => n.simulationDate ?? (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)), M = J(() => {
			let e = S.value;
			if (!e?.dynamic) return null;
			let t = /* @__PURE__ */ new Date(`${re.value}T12:00:00`), r = Rc(e.dynamic, t, n.latitude ?? 0, n.longitude ?? 0), i = r === null ? null : ((r - t.getTimezoneOffset()) % 1440 + 1440) % 1440, a = zc(e.dynamic, t, n.latitude ?? 0, n.longitude ?? 0);
			return {
				time: i === null ? null : Hc(i),
				range: a ? `${Hc(a[0])}–${Hc(a[1])}` : null
			};
		}), N = J(() => Kc(k.value, n.scrubMinutes ?? 720)), ie = J(() => {
			let e = k.value;
			if (!e.length) return "";
			if (e.length === 1) {
				let t = D(e[0].brightness);
				return `M 0,${t} L ${i.value},${t}`;
			}
			let t = Kc(k.value, 0), n = Kc(k.value, 1440), r = `M 0,${D(t.brightness)}`;
			for (let t of e) r += ` L ${E(Vc(t.time))},${D(t.brightness)}`;
			return r += ` L ${i.value},${D(n.brightness)}`, r;
		}), ae = J(() => {
			let e = ie.value;
			return e ? `${e} L ${i.value},${o.value} L 0,${o.value} Z` : "";
		}), se = J(() => {
			let e = [];
			for (let t = 0; t <= 12; t++) {
				let n = t / 12 * 1440, r = Kc(k.value, n);
				e.push({
					offset: `${(t / 12 * 100).toFixed(1)}%`,
					color: el(r.temp)
				});
			}
			return e;
		});
		function ce(e, t) {
			t.preventDefault(), c.value = e.id, u.value = e.id, r("selectStep", e), r("update:scrubMinutes", Vc(e.time)), e.dynamic ? u.value = null : (window.addEventListener("mousemove", ue), window.addEventListener("mouseup", de));
		}
		function le(e) {
			if (!s.value) return;
			let t = tl(s.value, e), i = ne(t.x), a = O(t.y), o = n.steps.find((e) => Math.abs(Vc(e.time) - i) < 20);
			if (o) c.value = o.id, r("update:scrubMinutes", Vc(o.time));
			else {
				let e = {
					id: `step-${Date.now()}`,
					time: Hc(i),
					brightness: a,
					temp: Kc(n.steps, i).temp
				}, t = [...n.steps, e];
				r("update:steps", t), c.value = e.id, u.value = e.id, r("update:scrubMinutes", i), window.addEventListener("mousemove", ue), window.addEventListener("mouseup", de);
			}
		}
		function ue(e) {
			if (!u.value || !s.value) return;
			let t = tl(s.value, e), i = ne(t.x), a = O(t.y), o = n.steps.find((e) => e.id === u.value);
			o && (o.time = Hc(i), o.brightness = a, r("update:scrubMinutes", i));
		}
		function de() {
			u.value = null, window.removeEventListener("mousemove", ue), window.removeEventListener("mouseup", de);
		}
		mi(() => {
			b && b.disconnect(), window.removeEventListener("mousemove", ue), window.removeEventListener("mouseup", de);
		});
		function fe() {
			let e = n.scrubMinutes ?? 720, t = Kc(n.steps, e), i = {
				id: `step-${Date.now()}`,
				time: Hc(e),
				brightness: t.brightness,
				temp: t.temp
			};
			r("update:steps", [...n.steps, i]), c.value = i.id;
		}
		function pe(e) {
			if (n.steps.length <= 2) return;
			let t = n.steps.filter((t) => t.id !== e);
			r("update:steps", t), c.value = t[0]?.id || null;
		}
		return (t, n) => (U(), W("div", { class: P(["bg-slate-900 border rounded-xl p-5 shadow-lg flex flex-col gap-4 transition-colors", e.liveMode === "room" ? "border-rose-500/70 shadow-rose-500/10" : "border-slate-800"]) }, [
			G("div", pm, [G("div", null, [G("h3", mm, [
				G("span", { class: P(["w-2.5 h-2.5 rounded-full", e.liveMode === "room" ? "bg-rose-500 animate-pulse" : "bg-indigo-500"]) }, null, 2),
				n[14] ||= G("span", null, "24-Hour Circadian Schedule Timeline", -1),
				e.liveMode === "room" ? (U(), W("span", hm, " Live Timeline Sync ")) : q("", !0)
			]), n[15] ||= G("p", { class: "text-xs text-slate-400 mt-0.5" }, " Click anywhere to add a checkpoint. Drag nodes to adjust time and brightness — playhead follows dragged checkpoints for live preview. ", -1)]), G("div", gm, [
				G("button", {
					onClick: fe,
					class: "text-xs px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 font-semibold text-white transition cursor-pointer flex items-center gap-1.5"
				}, [...n[16] ||= [G("span", null, "+", -1), K(" Add Checkpoint ", -1)]]),
				G("button", {
					onClick: n[0] ||= (e) => f.value = !0,
					class: "text-xs px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition cursor-pointer flex items-center gap-1 border border-slate-700/60",
					title: "Import schedule YAML into this room"
				}, [...n[17] ||= [G("span", null, "📥 Import YAML", -1)]]),
				G("button", {
					onClick: g,
					class: P(["text-xs px-2.5 py-1.5 rounded-lg font-semibold transition cursor-pointer flex items-center gap-1 border", d.value ? "bg-emerald-600 border-emerald-500 text-white" : "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700/60"]),
					title: "Copy room schedule to clipboard as YAML"
				}, [G("span", null, F(d.value ? "✓ Copied!" : "📋 Copy YAML"), 1)], 2)
			])]),
			G("div", _m, [(U(), W("svg", {
				ref_key: "svgRef",
				ref: s,
				viewBox: `0 0 ${i.value} ${a.value}`,
				class: "w-full h-48 sm:h-56 cursor-crosshair overflow-visible block touch-none select-none",
				onMousedown: le
			}, [
				G("defs", null, [G("linearGradient", ym, [(U(!0), W(H, null, V(se.value, (e, t) => (U(), W("stop", {
					key: t,
					offset: e.offset,
					"stop-color": e.color
				}, null, 8, bm))), 128))]), n[18] ||= G("linearGradient", {
					id: "timelineAreaGlow",
					x1: "0%",
					y1: "0%",
					x2: "0%",
					y2: "100%"
				}, [G("stop", {
					offset: "0%",
					"stop-color": "#6366f1",
					"stop-opacity": "0.38"
				}), G("stop", {
					offset: "100%",
					"stop-color": "#6366f1",
					"stop-opacity": "0.0"
				})], -1)]),
				G("g", xm, [
					G("line", {
						x1: 0,
						y1: D(100),
						x2: i.value,
						y2: D(100)
					}, null, 8, Sm),
					G("line", {
						x1: 0,
						y1: D(75),
						x2: i.value,
						y2: D(75)
					}, null, 8, Cm),
					G("line", {
						x1: 0,
						y1: D(50),
						x2: i.value,
						y2: D(50)
					}, null, 8, wm),
					G("line", {
						x1: 0,
						y1: D(25),
						x2: i.value,
						y2: D(25)
					}, null, 8, Tm),
					G("line", {
						x1: 0,
						y1: D(0),
						x2: i.value,
						y2: D(0)
					}, null, 8, Em)
				]),
				G("g", Dm, [(U(), W(H, null, V([
					3,
					6,
					9,
					12,
					15,
					18,
					21
				], (e) => G("line", {
					key: e,
					x1: E(e * 60),
					y1: 0,
					x2: E(e * 60),
					y2: o.value
				}, null, 8, Om)), 64))]),
				G("path", {
					d: ae.value,
					fill: "url(#timelineAreaGlow)"
				}, null, 8, km),
				G("path", {
					d: ie.value,
					fill: "none",
					stroke: "#6366f1",
					"stroke-width": "2.5"
				}, null, 8, Am),
				(U(!0), W(H, null, V(A.value, (e) => (U(), W("g", {
					key: e.id,
					stroke: "#fbbf24",
					"stroke-opacity": "0.45",
					"stroke-dasharray": "2 3",
					"pointer-events": "none"
				}, [G("line", {
					x1: E(e.range[0]),
					x2: E(e.range[1]),
					y1: D(e.brightness),
					y2: D(e.brightness)
				}, [G("title", null, F(e.tooltip), 1)], 8, jm)]))), 128)),
				G("rect", {
					x: 0,
					y: o.value + 6,
					width: i.value,
					height: 10,
					rx: "5",
					fill: "url(#timelineKelvinGrad)"
				}, null, 8, Mm),
				e.scrubMinutes === null ? q("", !0) : (U(), W("line", {
					key: 0,
					x1: E(e.scrubMinutes),
					y1: 4,
					x2: E(e.scrubMinutes),
					y2: o.value + 16,
					stroke: "#ffffff",
					"stroke-width": "2"
				}, null, 8, Nm)),
				e.scrubMinutes === null ? q("", !0) : (U(), W("circle", {
					key: 1,
					cx: E(e.scrubMinutes),
					cy: D(N.value.brightness),
					r: "5",
					fill: "#38bdf8",
					stroke: "#ffffff",
					"stroke-width": "2"
				}, null, 8, Pm)),
				(U(!0), W(H, null, V(k.value, (e) => (U(), W("g", { key: e.id }, [
					j.value.has(e.id) ? (U(), W("circle", {
						key: 0,
						cx: E(cn(Vc)(e.time)),
						cy: D(e.brightness),
						r: "13",
						fill: "none",
						stroke: "#fb7185",
						"stroke-width": "2"
					}, null, 8, Fm)) : q("", !0),
					G("circle", {
						cx: E(cn(Vc)(e.time)),
						cy: D(e.brightness),
						r: l.value === e.id || c.value === e.id ? 8 : 6,
						fill: e.temp ? cn(el)(e.temp) : "#6366f1",
						stroke: c.value === e.id || l.value === e.id ? "#ffffff" : "#0f172a",
						"stroke-width": c.value === e.id ? 3 : 2,
						class: "cursor-grab active:cursor-grabbing",
						onMouseenter: (t) => l.value = e.id,
						onMouseleave: n[1] ||= (e) => l.value = null,
						onMousedown: mc((t) => ce(e, t), ["stop"])
					}, null, 40, Im),
					e.dynamic ? (U(), W("circle", {
						key: 1,
						cx: E(cn(Vc)(e.time)),
						cy: D(e.brightness),
						r: "10",
						fill: "none",
						stroke: "#fbbf24",
						"stroke-width": "1.5",
						"pointer-events": "none"
					}, null, 8, Lm)) : q("", !0)
				]))), 128))
			], 40, vm)), n[19] ||= G("div", { class: "flex justify-between text-[11px] text-slate-400 font-mono mt-2 px-1" }, [
				G("span", null, "00:00"),
				G("span", null, "03:00"),
				G("span", null, "06:00"),
				G("span", null, "09:00"),
				G("span", null, "12:00"),
				G("span", null, "15:00"),
				G("span", null, "18:00"),
				G("span", null, "21:00"),
				G("span", null, "23:59")
			], -1)]),
			S.value ? (U(), W("div", Rm, [
				S.value.dynamic ? (U(), W("div", zm, [
					G("span", null, "Resolved " + F(M.value?.time ?? "Unavailable") + " for " + F(re.value) + ".", 1),
					M.value?.range ? (U(), W("span", Bm, " Yearly range: " + F(M.value.range) + ".", 1)) : q("", !0),
					j.value.has(S.value.id) ? (U(), W("span", Vm, "Collision: this point overlaps another checkpoint within one minute.")) : q("", !0)
				])) : q("", !0),
				G("div", Hm, [G("span", {
					class: "w-5 h-5 rounded-full border border-white/40 shadow-inner",
					style: oe({ backgroundColor: S.value.temp ? cn(el)(S.value.temp) : "#6366f1" })
				}, null, 4), G("div", Um, [n[20] ||= G("span", { class: "text-slate-400" }, "Editing Checkpoint:", -1), G("span", Wm, F(S.value.dynamic ? M.value?.time ?? "Unavailable" : S.value.time), 1)])]),
				G("div", Gm, [
					G("label", Km, [n[22] ||= K("Point: ", -1), G("select", {
						value: S.value.dynamic ? "dynamic" : "fixed",
						onChange: n[2] ||= (e) => w(e.target.value),
						class: "bg-slate-900 border border-slate-700 text-slate-200 rounded px-2 py-1"
					}, [...n[21] ||= [G("option", { value: "fixed" }, "Fixed Time", -1), G("option", { value: "dynamic" }, "Dynamic", -1)]], 40, qm)]),
					S.value.dynamic ? (U(), W(H, { key: 0 }, [
						G("label", Jm, [n[23] ||= K("Dynamic Source ", -1), G("select", {
							value: S.value.dynamic.type,
							onChange: n[3] ||= (e) => ee(e.target.value),
							class: "bg-slate-900 border border-slate-700 text-slate-200 rounded px-2 py-1"
						}, [(U(), W(H, null, V(T, (e) => G("option", {
							key: e.type,
							value: e.type,
							disabled: !e.enabled
						}, F(e.label), 9, Xm)), 64))], 40, Ym)]),
						G("label", Zm, [n[25] ||= K("Sun event ", -1), B(G("select", {
							"onUpdate:modelValue": n[4] ||= (e) => S.value.dynamic.event = e,
							onChange: te,
							class: "bg-slate-900 border border-slate-700 text-slate-200 rounded px-2 py-1"
						}, [...n[24] ||= [ko("<option value=\"sunrise\">Sunrise</option><option value=\"sunset\">Sunset</option><option value=\"solar_noon\">Solar Noon</option><option value=\"solar_midnight\">Solar Midnight</option><option value=\"dawn\">Civil Dawn</option><option value=\"dusk\">Civil Dusk</option><option value=\"elevation\">Elevation Angle</option>", 7)]], 544), [[cc, S.value.dynamic.event]])]),
						S.value.dynamic.event === "elevation" ? (U(), W("label", Qm, [n[26] ||= K("Angle ° ", -1), B(G("input", {
							type: "number",
							min: "-90",
							max: "90",
							"onUpdate:modelValue": n[5] ||= (e) => S.value.dynamic.elevation = e,
							onChange: te,
							class: "w-16 bg-slate-900 border border-slate-700 rounded px-1 py-1 text-slate-200"
						}, null, 544), [[
							Y,
							S.value.dynamic.elevation,
							void 0,
							{ number: !0 }
						]])])) : q("", !0),
						S.value.dynamic.event === "elevation" ? (U(), W("label", $m, [n[28] ||= K("Direction ", -1), B(G("select", {
							"onUpdate:modelValue": n[6] ||= (e) => S.value.dynamic.direction = e,
							onChange: te,
							class: "bg-slate-900 border border-slate-700 text-slate-200 rounded px-2 py-1"
						}, [...n[27] ||= [G("option", { value: "rising" }, "Rising", -1), G("option", { value: "setting" }, "Setting", -1)]], 544), [[cc, S.value.dynamic.direction]])])) : q("", !0),
						G("label", eh, [n[29] ||= K("Offset ", -1), B(G("input", {
							type: "number",
							"onUpdate:modelValue": n[7] ||= (e) => S.value.dynamic.offset_value = e,
							onChange: te,
							class: "w-16 bg-slate-900 border border-slate-700 rounded px-1 py-1 text-slate-200"
						}, null, 544), [[
							Y,
							S.value.dynamic.offset_value,
							void 0,
							{ number: !0 }
						]])]),
						B(G("select", {
							"onUpdate:modelValue": n[8] ||= (e) => S.value.dynamic.offset_unit = e,
							onChange: te,
							class: "bg-slate-900 border border-slate-700 text-slate-200 rounded px-2 py-1 text-xs"
						}, [...n[30] ||= [G("option", { value: "time" }, "Minutes", -1), G("option", { value: "angle" }, "Degrees", -1)]], 544), [[cc, S.value.dynamic.offset_unit]])
					], 64)) : q("", !0),
					S.value.dynamic ? q("", !0) : (U(), W("div", th, [n[31] ||= G("label", { class: "text-xs font-semibold text-slate-400" }, "Time:", -1), B(G("input", {
						type: "time",
						"onUpdate:modelValue": n[9] ||= (e) => S.value.time = e,
						onInput: C,
						class: "bg-slate-900 border border-slate-700 text-slate-200 rounded px-2 py-1 text-xs font-mono focus:border-indigo-500 focus:outline-none"
					}, null, 544), [[Y, S.value.time]])])),
					G("div", nh, [
						n[32] ||= G("label", { class: "text-xs font-semibold text-slate-400" }, "Brightness:", -1),
						B(G("input", {
							type: "range",
							min: "0",
							max: "100",
							"onUpdate:modelValue": n[10] ||= (e) => S.value.brightness = e,
							onInput: C,
							class: "w-24 accent-indigo-500"
						}, null, 544), [[
							Y,
							S.value.brightness,
							void 0,
							{ number: !0 }
						]]),
						G("span", rh, F(S.value.brightness) + "%", 1)
					]),
					G("div", ih, [
						n[33] ||= G("label", { class: "text-xs font-semibold text-slate-400" }, "Kelvin:", -1),
						B(G("input", {
							type: "range",
							min: "2000",
							max: "6500",
							step: "50",
							"onUpdate:modelValue": n[11] ||= (e) => S.value.temp = e,
							onInput: C,
							class: "w-24 accent-amber-400"
						}, null, 544), [[
							Y,
							S.value.temp,
							void 0,
							{ number: !0 }
						]]),
						G("span", ah, F(S.value.temp) + " K", 1)
					]),
					e.steps.length > 2 ? (U(), W("button", {
						key: 2,
						onClick: n[12] ||= (e) => pe(S.value.id),
						class: "text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 px-2.5 py-1 rounded border border-rose-900/50 transition cursor-pointer"
					}, " Delete ")) : q("", !0)
				])
			])) : q("", !0),
			f.value ? (U(), W("div", {
				key: 1,
				class: "fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4",
				onClick: mc(y, ["self"]),
				onKeydown: gc(y, ["esc"])
			}, [G("div", oh, [
				G("div", { class: "flex justify-between items-center border-b border-slate-800 pb-3" }, [n[34] ||= G("h4", {
					id: "timeline-import-title",
					class: "text-sm font-bold text-white flex items-center gap-2"
				}, [G("span", null, "📥 Import Circadian Schedule YAML")], -1), G("button", {
					onClick: y,
					class: "text-slate-400 hover:text-white text-lg cursor-pointer px-1 leading-none",
					title: "Close modal"
				}, " × ")]),
				n[36] ||= G("p", { class: "text-xs text-slate-400" }, [
					K(" Paste a Home Assistant "),
					G("code", null, "schedule:"),
					K(" YAML block, a list of steps, or JSON to update this room's circadian timeline: ")
				], -1),
				B(G("textarea", {
					"onUpdate:modelValue": n[13] ||= (e) => p.value = e,
					rows: "9",
					placeholder: "schedule:\n  - time: '06:30'\n    brightness: 15\n    temp: 2200\n  - time: '09:00'\n    brightness: 100\n    temp: 5000",
					class: "w-full bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs rounded-lg p-3 focus:outline-none focus:border-indigo-500",
					onInput: _
				}, null, 544), [[Y, p.value]]),
				m.value ? (U(), W("div", sh, [n[35] ||= G("span", { class: "font-bold" }, "⚠️", -1), G("span", null, F(m.value), 1)])) : h.value ? (U(), W("div", ch, [G("span", null, "✓ Ready to import " + F(h.value.length) + " checkpoints (" + F(h.value[0].time) + " – " + F(h.value[h.value.length - 1].time) + ")", 1)])) : q("", !0),
				G("div", lh, [G("button", {
					onClick: y,
					class: "text-xs px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer"
				}, " Cancel "), G("button", {
					onClick: v,
					disabled: !h.value,
					class: P(["text-xs px-4 py-1.5 rounded-lg font-semibold transition", h.value ? "bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer shadow-md shadow-indigo-600/30" : "bg-slate-800 text-slate-500 cursor-not-allowed"])
				}, " Apply to Room ", 10, uh)])
			])], 32)) : q("", !0)
		], 2));
	}
}), ph = { class: "flex items-center justify-between flex-wrap gap-3" }, mh = { class: "text-base font-bold text-slate-100 flex items-center gap-2" }, hh = {
	key: 0,
	class: "text-[10px] bg-rose-950/90 text-rose-300 border border-rose-700/70 px-2 py-0.5 rounded-full font-mono uppercase tracking-wider"
}, gh = { class: "flex items-center gap-2 flex-wrap" }, _h = {
	key: 0,
	class: "bg-rose-950/30 border border-rose-800/50 rounded-lg px-3.5 py-2 flex items-center justify-between flex-wrap gap-2 text-xs"
}, vh = {
	key: 0,
	class: "font-mono text-[11px] text-rose-300 bg-rose-950/70 px-2 py-0.5 rounded border border-rose-800/60"
}, yh = {
	key: 1,
	class: "bg-amber-950/30 border border-amber-800/50 rounded-lg px-3.5 py-2 flex items-center justify-between flex-wrap gap-2 text-xs text-amber-200"
}, bh = { class: "grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950/70 border border-slate-800/80 rounded-lg p-3.5" }, xh = { class: "flex flex-col gap-1.5" }, Sh = { class: "flex justify-between items-center text-xs" }, Ch = { class: "font-mono font-bold text-indigo-400 text-sm" }, wh = ["value"], Th = { class: "flex flex-col gap-1.5" }, Eh = { class: "flex justify-between items-center text-xs" }, Dh = { class: "font-mono font-bold text-amber-400 text-sm" }, Oh = ["value"], kh = { class: "flex flex-col gap-2" }, Ah = { class: "flex items-center justify-between" }, jh = {
	key: 0,
	class: "text-[11px] font-mono text-rose-400"
}, Mh = { class: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3" }, Nh = { class: "flex items-start justify-between gap-2" }, Ph = { class: "text-xs font-bold text-slate-200 flex items-center gap-1.5" }, Fh = {
	key: 0,
	class: "text-[9px] bg-rose-950 text-rose-300 border border-rose-700/70 px-1.5 py-0.2 rounded font-mono uppercase",
	title: "Real light is receiving live commands"
}, Ih = { class: "text-[11px] font-mono text-slate-500" }, Lh = { class: "flex flex-col items-end gap-1" }, Rh = {
	key: 0,
	class: "text-[10px] bg-indigo-950/80 text-indigo-300 border border-indigo-800/60 px-1.5 py-0.5 rounded font-mono"
}, zh = ["onClick"], Bh = ["onClick"], Vh = { class: "flex items-center gap-2 mt-1" }, Hh = { class: "flex-1 flex flex-col gap-1" }, Uh = { class: "flex justify-between text-[11px] font-mono" }, Wh = { class: "font-bold text-slate-200" }, Gh = { class: "w-full bg-slate-800 h-1.5 rounded-full overflow-hidden" }, Kh = { class: "flex justify-between text-[11px] text-slate-400 font-mono pt-1 border-t border-slate-800/60" }, qh = { class: "font-bold text-amber-300" }, Jh = { class: "flex flex-wrap items-center gap-3 bg-slate-950/70 border border-slate-800 rounded-lg p-3 text-xs" }, Yh = ["value"], Xh = ["value"], Zh = { class: "font-mono text-emerald-300" }, Qh = { class: "text-slate-400" }, $h = ["value"], eg = { class: "text-slate-400" }, tg = ["value"], ng = ["onClick"], rg = /* @__PURE__ */ Jr({
	__name: "ScrubSimulator",
	props: {
		modelValue: {},
		roomBrightness: {},
		roomScheduleTemp: {},
		lightIds: {},
		mockLights: {},
		brightnessCurves: {},
		dimToWarmCurves: {},
		liveMode: {},
		seasonDate: {},
		latitude: {},
		longitude: {}
	},
	emits: [
		"update:modelValue",
		"update:roomBrightness",
		"toggleLiveRoom",
		"openLightDtw",
		"update:seasonDate",
		"update:latitude",
		"update:longitude"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = J(() => n.seasonDate || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)), a = J(() => Math.floor(((/* @__PURE__ */ new Date(`${i.value}T00:00:00`)).getTime() - (/* @__PURE__ */ new Date(`${i.value.slice(0, 4)}-01-01T00:00:00`)).getTime()) / 864e5) + 1), o = J(() => (/* @__PURE__ */ new Date(`${i.value}T12:00:00`)).toLocaleDateString(void 0, {
			month: "short",
			day: "numeric"
		})), s = J(() => {
			let e = Number(i.value.slice(0, 4)) || (/* @__PURE__ */ new Date()).getFullYear();
			return [
				{
					label: "Spring Equinox",
					date: `${e}-03-20`
				},
				{
					label: "Summer Solstice",
					date: `${e}-06-21`
				},
				{
					label: "Autumn Equinox",
					date: `${e}-09-22`
				},
				{
					label: "Winter Solstice",
					date: `${e}-12-21`
				},
				{
					label: "Today",
					date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)
				}
			];
		});
		function c(e) {
			let t = Number(i.value.slice(0, 4)) || (/* @__PURE__ */ new Date()).getFullYear(), n = new Date(t, 0, e);
			r("update:seasonDate", `${t}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`);
		}
		let l = J(() => Hc(n.modelValue)), u = J(() => Qc.lastCommandLog.value), d = /* @__PURE__ */ R(!1), f = null;
		function p() {
			d.value ? (f && clearInterval(f), d.value = !1) : (d.value = !0, f = setInterval(() => {
				let e = (n.modelValue + 5) % 1440;
				r("update:modelValue", e);
			}, 50));
		}
		mi(() => {
			f && clearInterval(f);
		});
		let m = J(() => n.lightIds.map((e) => {
			let t = n.mockLights.find((t) => t.entity_id === e), r = t?.name || e.replace("light.", ""), i = !t?.supported_color_modes || t.supported_color_modes.includes("color_temp"), a = qc({
				lightId: e,
				roomBrightness: n.roomBrightness,
				scheduleTemp: n.roomScheduleTemp,
				brightnessCurves: n.brightnessCurves,
				dimToWarmCurves: n.dimToWarmCurves
			}), o = Object.values(n.brightnessCurves).find((t) => t.lights.includes(e)), s = Object.values(n.dimToWarmCurves).find((t) => t.lights.includes(e));
			return {
				lightId: e,
				friendlyName: r,
				brightness: a.brightness,
				temp: a.temp,
				supportsKelvin: i,
				swatchColor: el(a.temp, a.brightness > 0 ? 1 : .2),
				brightnessCurveName: o?.name,
				dimToWarmCurveName: s?.name,
				liveState: Qc.liveStates[e] || null
			};
		}));
		return (t, n) => (U(), W("div", { class: P(["bg-slate-900 border rounded-xl p-5 shadow-lg flex flex-col gap-4 transition-colors", e.liveMode === "room" ? "border-rose-500/70 shadow-rose-500/10" : "border-slate-800"]) }, [
			G("div", ph, [G("div", null, [G("h3", mh, [
				G("span", { class: P(["w-2.5 h-2.5 rounded-full animate-pulse", e.liveMode === "room" ? "bg-rose-500" : "bg-emerald-500"]) }, null, 2),
				n[8] ||= G("span", null, "Real-Time Scrubbing & Room Simulator", -1),
				e.liveMode === "room" ? (U(), W("span", hh, " Live Hardware Sync Active ")) : q("", !0)
			]), n[9] ||= G("p", { class: "text-xs text-slate-400 mt-0.5" }, " Simulate 24h schedule transitions and room brightness overrides. Enable Live Room Mode to drive physical lights in real time. ", -1)]), G("div", gh, [G("button", {
				onClick: p,
				class: P(["text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5", d.value ? "bg-amber-600 hover:bg-amber-500 text-white" : "bg-slate-800 hover:bg-slate-700 text-slate-200"])
			}, [G("span", null, F(d.value ? "⏸ Pause 24h Cycle" : "▶ Play 24h Cycle"), 1)], 2), G("button", {
				onClick: n[0] ||= (e) => t.$emit("toggleLiveRoom"),
				class: P(["text-xs font-semibold px-3.5 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-2 border", e.liveMode === "room" ? "bg-rose-600 hover:bg-rose-500 text-white border-rose-400 shadow-md shadow-rose-600/25" : "bg-slate-950 hover:bg-slate-800 text-slate-200 border-slate-700"])
			}, [G("span", { class: P(["w-2 h-2 rounded-full", e.liveMode === "room" ? "bg-white animate-ping" : "bg-rose-500"]) }, null, 2), G("span", null, F(e.liveMode === "room" ? "Stop Room Live Mode" : "Live Mode: Timeline & Room Curves"), 1)], 2)])]),
			e.liveMode === "room" ? (U(), W("div", _h, [n[10] ||= G("div", { class: "flex items-center gap-2 text-rose-200" }, [G("span", { class: "font-semibold" }, "⚡ Room Live Mode Active:"), G("span", { class: "text-rose-300/90" }, " Physical fixtures in this room mirror the timeline and room brightness curves below. ")], -1), u.value ? (U(), W("div", vh, " [" + F(u.value.time) + "] " + F(u.value.summary), 1)) : q("", !0)])) : e.liveMode === "dim_to_warm" ? (U(), W("div", yh, [n[11] ||= G("span", null, [
				K(" 🟠 "),
				G("strong", null, "Dim-to-Warm Calibration Live Mode"),
				K(" is currently driving curve fixtures. Switching to Room Live Mode will pause Dim-to-Warm calibration. ")
			], -1), G("button", {
				onClick: n[1] ||= (e) => t.$emit("toggleLiveRoom"),
				class: "text-[11px] font-semibold bg-amber-600/80 hover:bg-amber-500 text-white px-2.5 py-1 rounded cursor-pointer transition"
			}, " Switch to Room Live Mode ")])) : q("", !0),
			G("div", bh, [G("div", xh, [
				G("div", Sh, [n[12] ||= G("span", { class: "font-semibold text-slate-300" }, "⏰ Scrub Time of Day:", -1), G("span", Ch, F(l.value), 1)]),
				G("input", {
					type: "range",
					min: "0",
					max: "1439",
					value: e.modelValue,
					onInput: n[2] ||= (e) => t.$emit("update:modelValue", Number(e.target.value)),
					class: "accent-indigo-500 cursor-pointer"
				}, null, 40, wh),
				n[13] ||= G("div", { class: "flex justify-between text-[10px] text-slate-500 font-mono" }, [
					G("span", null, "00:00 (Night)"),
					G("span", null, "06:00 (Dawn)"),
					G("span", null, "12:00 (Noon)"),
					G("span", null, "18:00 (Dusk)"),
					G("span", null, "23:59")
				], -1)
			]), G("div", Th, [
				G("div", Eh, [n[14] ||= G("span", { class: "font-semibold text-slate-300" }, "🔆 Room Target Brightness:", -1), G("span", Dh, F(e.roomBrightness) + "%", 1)]),
				G("input", {
					type: "range",
					min: "0",
					max: "100",
					value: e.roomBrightness,
					onInput: n[3] ||= (e) => t.$emit("update:roomBrightness", Number(e.target.value)),
					class: "accent-amber-400 cursor-pointer"
				}, null, 40, Oh),
				n[15] ||= G("div", { class: "flex justify-between text-[10px] text-slate-500 font-mono" }, [
					G("span", null, "0% (Off)"),
					G("span", null, "25%"),
					G("span", null, "50%"),
					G("span", null, "75%"),
					G("span", null, "100% (Max)")
				], -1)
			])]),
			G("div", kh, [G("div", Ah, [n[16] ||= G("span", { class: "text-xs font-semibold text-slate-400" }, "Calculated Physical Light States:", -1), e.liveMode === "room" ? (U(), W("span", jh, " Syncing " + F(m.value.length) + " fixture(s) to Home Assistant ", 1)) : q("", !0)]), G("div", Mh, [(U(!0), W(H, null, V(m.value, (r) => (U(), W("div", {
				key: r.lightId,
				class: P(["bg-slate-950/90 border rounded-lg p-3 flex flex-col gap-2 shadow-sm transition-colors", e.liveMode === "room" ? "border-rose-500/40" : "border-slate-800"])
			}, [
				G("div", Nh, [G("div", null, [G("div", Ph, [G("span", null, F(r.friendlyName), 1), e.liveMode === "room" && r.liveState ? (U(), W("span", Fh, " LIVE ")) : q("", !0)]), G("div", Ih, F(r.lightId), 1)]), G("div", Lh, [r.brightnessCurveName ? (U(), W("span", Rh, F(r.brightnessCurveName), 1)) : q("", !0), r.dimToWarmCurveName ? (U(), W("button", {
					key: 1,
					type: "button",
					onClick: (e) => t.$emit("openLightDtw", r.lightId),
					class: "text-[10px] bg-amber-950/80 hover:bg-amber-900 border border-amber-800/60 hover:border-amber-400 text-amber-300 px-1.5 py-0.5 rounded font-mono transition cursor-pointer flex items-center gap-1 shadow-sm",
					title: "Edit Dim-to-Warm curve for this light"
				}, [n[17] ||= G("span", null, "🌡️", -1), G("span", null, F(r.dimToWarmCurveName), 1)], 8, zh)) : (U(), W("button", {
					key: 2,
					type: "button",
					onClick: (e) => t.$emit("openLightDtw", r.lightId),
					class: "text-[10px] text-slate-500 hover:text-amber-400 border border-slate-800 hover:border-slate-700 px-1.5 py-0.5 rounded font-mono transition cursor-pointer",
					title: "Assign Dim-to-Warm curve to this light"
				}, " + DTW ", 8, Bh))])]),
				G("div", Vh, [G("div", {
					class: "w-6 h-6 rounded border border-white/20 shadow-sm shrink-0 transition-colors duration-150",
					style: oe({ backgroundColor: r.swatchColor })
				}, null, 4), G("div", Hh, [G("div", Uh, [n[18] ||= G("span", { class: "text-slate-400" }, "Output:", -1), G("span", Wh, F(r.brightness) + "%", 1)]), G("div", Gh, [G("div", {
					class: "bg-indigo-500 h-full transition-all duration-150",
					style: oe({ width: `${r.brightness}%` })
				}, null, 4)])])]),
				G("div", Kh, [n[19] ||= G("span", null, "Color Temp:", -1), G("span", qh, F(r.supportsKelvin ? `${r.temp} K` : "Fixed / Dimmable Only"), 1)])
			], 2))), 128))])]),
			G("div", Jh, [
				n[22] ||= G("label", {
					class: "font-semibold text-slate-300",
					for: "season-date"
				}, "Simulate time of year:", -1),
				G("input", {
					id: "season-date",
					type: "date",
					value: i.value,
					onInput: n[4] ||= (e) => t.$emit("update:seasonDate", e.target.value),
					class: "bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200"
				}, null, 40, Yh),
				G("input", {
					"aria-label": "Day of year",
					type: "range",
					min: "1",
					max: "365",
					value: a.value,
					onInput: n[5] ||= (e) => c(Number(e.target.value)),
					class: "accent-emerald-500"
				}, null, 40, Xh),
				G("span", Zh, F(o.value) + " · day " + F(a.value) + "/365", 1),
				G("label", Qh, [n[20] ||= K("Lat ", -1), G("input", {
					type: "number",
					min: "-90",
					max: "90",
					step: "0.01",
					value: e.latitude,
					onInput: n[6] ||= (e) => t.$emit("update:latitude", Number(e.target.value)),
					class: "w-20 bg-slate-900 border border-slate-700 rounded px-1 py-1 text-slate-200"
				}, null, 40, $h)]),
				G("label", eg, [n[21] ||= K("Lon ", -1), G("input", {
					type: "number",
					min: "-180",
					max: "180",
					step: "0.01",
					value: e.longitude,
					onInput: n[7] ||= (e) => t.$emit("update:longitude", Number(e.target.value)),
					class: "w-20 bg-slate-900 border border-slate-700 rounded px-1 py-1 text-slate-200"
				}, null, 40, tg)]),
				(U(!0), W(H, null, V(s.value, (e) => (U(), W("button", {
					key: e.label,
					onClick: (n) => t.$emit("update:seasonDate", e.date),
					class: "px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-slate-300"
				}, F(e.label), 9, ng))), 128))
			])
		], 2));
	}
}), ig = { class: "bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col gap-4" }, ag = { class: "flex items-center justify-between flex-wrap gap-3 border-b border-slate-800/80 pb-3" }, og = { class: "flex items-center gap-2 flex-wrap" }, sg = ["value"], cg = {
	key: 0,
	class: "flex flex-col gap-4"
}, lg = { class: "flex items-center justify-between text-xs text-slate-400 flex-wrap gap-2" }, ug = { class: "flex items-center gap-2 flex-wrap" }, dg = {
	key: 0,
	class: "flex items-center gap-1.5"
}, fg = { class: "font-bold text-slate-200 font-mono" }, pg = {
	key: 1,
	class: "flex items-center gap-1.5 flex-wrap"
}, mg = { class: "flex items-center gap-1" }, hg = {
	key: 0,
	class: "text-rose-400 text-[11px] font-medium"
}, gg = ["onClick"], _g = {
	key: 2,
	class: "relative inline-block"
}, vg = {
	key: 0,
	class: "absolute left-0 top-full mt-1 bg-slate-950 border border-slate-700 rounded shadow-xl py-1 z-30 min-w-[160px]"
}, yg = ["onClick"], bg = { class: "relative select-none bg-slate-950/70 border border-slate-800/80 rounded-lg p-2" }, xg = ["viewBox"], Sg = {
	stroke: "rgba(255, 255, 255, 0.07)",
	"stroke-dasharray": "3 3"
}, Cg = [
	"y1",
	"x2",
	"y2"
], wg = [
	"x1",
	"x2",
	"y2"
], Tg = [
	"x1",
	"y1",
	"x2",
	"y2"
], Eg = ["d"], Dg = ["d"], Og = [
	"cx",
	"cy",
	"r",
	"stroke",
	"stroke-width",
	"onMouseenter",
	"onMousedown",
	"onDblclick"
], kg = { class: "flex items-center gap-2 flex-wrap pt-1" }, Ag = { class: "text-slate-500 text-[10px]" }, jg = ["onUpdate:modelValue"], Mg = ["onUpdate:modelValue"], Ng = ["onClick"], Pg = {
	class: "bg-slate-900 border border-slate-700 rounded-xl w-full max-w-xl p-5 shadow-2xl flex flex-col gap-4 text-slate-100",
	role: "dialog",
	"aria-modal": "true",
	"aria-labelledby": "curve-import-title"
}, Fg = {
	key: 0,
	class: "bg-rose-950/70 border border-rose-800 text-rose-300 text-xs px-3 py-2 rounded-lg flex items-center gap-2"
}, Ig = {
	key: 1,
	class: "flex flex-col gap-3"
}, Lg = { class: "bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs px-3 py-2 rounded-lg" }, Rg = { class: "bg-slate-950/60 border border-slate-800 rounded-lg p-3 flex flex-col gap-2.5 text-xs" }, zg = { class: "flex items-center gap-2 cursor-pointer" }, Bg = { class: "text-slate-200" }, Vg = { class: "text-indigo-400 font-mono" }, Hg = { class: "flex items-center gap-2 cursor-pointer" }, Ug = {
	key: 0,
	class: "pl-6 pt-1 flex items-center gap-2"
}, Wg = {
	key: 0,
	class: "text-rose-400 text-[11px]"
}, Gg = { class: "flex justify-end items-center gap-2 pt-2 border-t border-slate-800" }, Kg = ["disabled"], qg = 24, Jg = 18, Yg = /* @__PURE__ */ Jr({
	__name: "CurveEditor",
	props: {
		brightnessCurves: {},
		roomLights: { default: () => [] }
	},
	emits: ["openGlobalDtw", "update:previewRoomBrightness"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = J(() => Object.keys(n.brightnessCurves)), a = /* @__PURE__ */ R(i.value[0] || "");
		Lr(i, (e) => {
			e.includes(a.value) || (a.value = e[0] || "");
		});
		let o = J(() => n.brightnessCurves[a.value] || Object.values(n.brightnessCurves)[0] || null), s = /* @__PURE__ */ R(!1), c = /* @__PURE__ */ R(""), l = /* @__PURE__ */ R(null), u = /* @__PURE__ */ R(null), d = /* @__PURE__ */ R(!1), f = /* @__PURE__ */ R(!1), p = /* @__PURE__ */ R(""), m = /* @__PURE__ */ R(null), h = /* @__PURE__ */ R(null), g = /* @__PURE__ */ R("active"), _ = /* @__PURE__ */ R(""), v = /* @__PURE__ */ R(null);
		async function y() {
			o.value && await sm(dm(o.value.points, o.value.name)) && (d.value = !0, setTimeout(() => {
				d.value = !1;
			}, 2e3));
		}
		function b() {
			if (!p.value.trim()) {
				m.value = null, h.value = null, v.value = null;
				return;
			}
			let e = fm(p.value);
			e.success && e.points ? (h.value = e.points, m.value = null, v.value = null, e.name ? (_.value = e.name, o.value && e.name !== o.value.name && (g.value = "new")) : _.value ||= "imported_curve") : (h.value = null, m.value = e.error || "Failed to parse curve points YAML.");
		}
		function x() {
			if (h.value) {
				if (g.value === "active") {
					if (!o.value) return;
					o.value.points = h.value, S();
				} else {
					let e = _.value.trim();
					if (!e) {
						v.value = "Curve name cannot be empty.";
						return;
					}
					if (n.brightnessCurves[e]) {
						v.value = `A curve named "${e}" already exists.`;
						return;
					}
					n.brightnessCurves[e] = {
						name: e,
						lights: [],
						points: h.value
					}, a.value = e, S();
				}
			}
		}
		function S() {
			f.value = !1, p.value = "", m.value = null, h.value = null, v.value = null, g.value = "active";
		}
		Lr(a, () => {
			s.value && w();
		});
		function C() {
			o.value && (c.value = o.value.name, l.value = null, s.value = !0, Vn(() => {
				u.value && (u.value.focus(), u.value.select());
			}));
		}
		function w() {
			s.value = !1, l.value = null, c.value = "";
		}
		function T() {
			if (!o.value) return;
			let e = o.value.name, t = c.value.trim();
			if (!t) {
				l.value = "Curve name cannot be empty.";
				return;
			}
			if (t === e) {
				w();
				return;
			}
			if (n.brightnessCurves[t]) {
				l.value = `A curve named "${t}" already exists.`;
				return;
			}
			let r = n.brightnessCurves[e];
			r && (r.name = t, delete n.brightnessCurves[e], n.brightnessCurves[t] = r), a.value = t, s.value = !1, l.value = null;
		}
		let ee = /* @__PURE__ */ R(!1), te = J(() => o.value ? n.roomLights.filter((e) => !o.value.lights.includes(e)) : []);
		function E(e) {
			return Pc.getFriendlyName(e);
		}
		function D(e) {
			o.value && (o.value.lights.includes(e) || o.value.lights.push(e), ee.value = !1);
		}
		function ne(e) {
			o.value && (o.value.lights = o.value.lights.filter((t) => t !== e));
		}
		let O = /* @__PURE__ */ R(800), k = /* @__PURE__ */ R(256), A = /* @__PURE__ */ R(null), j = /* @__PURE__ */ R(null), re = /* @__PURE__ */ R(null), M = null;
		function N() {
			if (!A.value) return;
			let e = A.value.getBoundingClientRect();
			e.width > 0 && e.height > 0 && (O.value = Math.round(e.width), k.value = Math.round(e.height));
		}
		ui(() => {
			N(), typeof ResizeObserver < "u" && (M = new ResizeObserver(() => N()), A.value && M.observe(A.value));
		}), mi(() => {
			M && M.disconnect(), window.removeEventListener("mousemove", fe), window.removeEventListener("mouseup", pe);
		});
		function ie(e) {
			return qg + e / 100 * (O.value - 48);
		}
		function ae(e) {
			return k.value - Jg - e / 100 * (k.value - 36);
		}
		function oe(e) {
			let t = (e - qg) / (O.value - 48);
			return Math.max(0, Math.min(100, Math.round(t * 100)));
		}
		function se(e) {
			let t = (k.value - Jg - e) / (k.value - 36);
			return Math.max(0, Math.min(100, Math.round(t * 100)));
		}
		let ce = J(() => {
			if (!o.value || !o.value.points.length) return "";
			let e = [...o.value.points].sort((e, t) => e[0] - t[0]), t = `M ${ie(e[0][0])},${ae(e[0][1])}`;
			for (let n = 1; n < e.length; n++) t += ` L ${ie(e[n][0])},${ae(e[n][1])}`;
			return t;
		}), le = J(() => {
			let e = ce.value;
			if (!e || !o.value || !o.value.points.length) return "";
			let t = [...o.value.points].sort((e, t) => e[0] - t[0]), n = t[0], r = t[t.length - 1];
			return `${e} L ${ie(r[0])},${ae(0)} L ${ie(n[0])},${ae(0)} Z`;
		});
		function ue(e, t) {
			t.preventDefault(), j.value = e, window.addEventListener("mousemove", fe), window.addEventListener("mouseup", pe);
		}
		function de(e) {
			if (!A.value || !o.value) return;
			let t = tl(A.value, e), n = oe(t.x), i = se(t.y), a = o.value.points.findIndex((e) => Math.abs(e[0] - n) < 5 && Math.abs(e[1] - i) < 5);
			a === -1 ? (o.value.points.push([n, i]), o.value.points.sort((e, t) => e[0] - t[0]), j.value = o.value.points.findIndex((e) => e[0] === n && e[1] === i), r("update:previewRoomBrightness", n)) : j.value = a, window.addEventListener("mousemove", fe), window.addEventListener("mouseup", pe);
		}
		function fe(e) {
			if (j.value === null || !A.value || !o.value) return;
			let t = tl(A.value, e), n = oe(t.x), i = se(t.y);
			o.value.points[j.value] = [n, i], o.value.points.sort((e, t) => e[0] - t[0]), j.value = o.value.points.findIndex((e) => e[0] === n && e[1] === i), r("update:previewRoomBrightness", n);
		}
		function pe() {
			j.value = null, window.removeEventListener("mousemove", fe), window.removeEventListener("mouseup", pe);
		}
		function me(e) {
			!o.value || o.value.points.length <= 2 || (o.value.points.splice(e, 1), j.value = null);
		}
		function he() {
			let e = prompt("Enter a unique name for the new room brightness curve:");
			if (!e) return;
			let t = e.trim();
			t && (n.brightnessCurves[t] ? alert(`A curve named "${t}" already exists.`) : (n.brightnessCurves[t] = {
				name: t,
				lights: [],
				points: [
					[0, 0],
					[50, 50],
					[100, 100]
				]
			}, a.value = t));
		}
		return (e, t) => (U(), W("div", ig, [
			G("div", ag, [t[12] ||= G("div", { class: "flex items-center gap-2" }, [G("span", { class: "text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5" }, [G("span", null, "📈 Room Brightness Distribution Curves")])], -1), G("div", og, [
				B(G("select", {
					"onUpdate:modelValue": t[0] ||= (e) => a.value = e,
					class: "bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-2.5 py-1 text-xs font-medium focus:border-indigo-500 focus:outline-none"
				}, [(U(!0), W(H, null, V(i.value, (e) => (U(), W("option", {
					key: e,
					value: e
				}, F(e), 9, sg))), 128))], 512), [[cc, a.value]]),
				G("button", {
					onClick: he,
					class: "text-xs px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition cursor-pointer"
				}, " + New Curve "),
				G("button", {
					onClick: t[1] ||= (e) => f.value = !0,
					class: "text-xs px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition cursor-pointer flex items-center gap-1 border border-slate-700/60",
					title: "Import brightness curve YAML"
				}, [...t[10] ||= [G("span", null, "📥 Import YAML", -1)]]),
				G("button", {
					onClick: y,
					class: P(["text-xs px-2.5 py-1 rounded-lg font-medium transition cursor-pointer flex items-center gap-1 border", d.value ? "bg-emerald-600 border-emerald-500 text-white" : "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700/60"]),
					title: "Copy active curve points as YAML"
				}, [G("span", null, F(d.value ? "✓ Copied!" : "📋 Copy YAML"), 1)], 2),
				G("button", {
					onClick: t[2] ||= (t) => e.$emit("openGlobalDtw"),
					class: "text-xs px-2.5 py-1 rounded-lg bg-amber-950/70 hover:bg-amber-900/80 border border-amber-800/80 text-amber-300 font-medium transition cursor-pointer flex items-center gap-1",
					title: "Open Global Dim-to-Warm Curves manager"
				}, [...t[11] ||= [G("span", null, "🌡️ Dim-to-Warm Curves →", -1)]])
			])]),
			o.value ? (U(), W("div", cg, [
				G("div", lg, [G("div", ug, [
					s.value ? (U(), W("div", pg, [G("div", mg, [
						B(G("input", {
							ref_key: "renameInputRef",
							ref: u,
							"onUpdate:modelValue": t[3] ||= (e) => c.value = e,
							type: "text",
							placeholder: "Curve name",
							class: "bg-slate-950 border border-indigo-500 text-slate-100 font-mono rounded px-2 py-0.5 text-xs focus:outline-none w-36 sm:w-48",
							onKeydown: [gc(T, ["enter"]), gc(w, ["esc"])]
						}, null, 544), [[Y, c.value]]),
						G("button", {
							onClick: T,
							class: "px-2 py-0.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold cursor-pointer",
							title: "Save new name"
						}, " ✓ "),
						G("button", {
							onClick: w,
							class: "px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] cursor-pointer",
							title: "Cancel renaming"
						}, " ✕ ")
					]), l.value ? (U(), W("span", hg, F(l.value), 1)) : q("", !0)])) : (U(), W("div", dg, [G("span", fg, F(o.value.name), 1), G("button", {
						onClick: C,
						class: "text-[11px] px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 hover:border-slate-600 transition cursor-pointer flex items-center gap-1",
						title: "Rename curve"
					}, [...t[13] ||= [G("span", null, "✎", -1), G("span", null, "Rename", -1)]])])),
					t[14] ||= G("span", { class: "text-slate-400" }, "applied to room fixtures:", -1),
					(U(!0), W(H, null, V(o.value.lights, (e) => (U(), W("span", {
						key: e,
						class: "inline-flex items-center gap-1 bg-slate-800 text-indigo-300 px-1.5 py-0.5 rounded text-[11px] font-mono"
					}, [G("span", null, F(E(e)), 1), G("button", {
						onClick: (t) => ne(e),
						class: "text-slate-500 hover:text-rose-400 cursor-pointer text-xs",
						title: "Remove fixture from curve"
					}, " × ", 8, gg)]))), 128)),
					te.value.length > 0 ? (U(), W("div", _g, [G("button", {
						onClick: t[4] ||= (e) => ee.value = !ee.value,
						class: "text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded border border-slate-700 cursor-pointer"
					}, " + Attach Room Light "), ee.value ? (U(), W("div", vg, [(U(!0), W(H, null, V(te.value, (e) => (U(), W("button", {
						key: e,
						onClick: (t) => D(e),
						class: "w-full text-left px-3 py-1 text-xs text-slate-200 hover:bg-slate-800 font-mono block cursor-pointer"
					}, F(E(e)), 9, yg))), 128))])) : q("", !0)])) : q("", !0)
				]), t[15] ||= G("div", { class: "text-[11px] text-slate-500" }, " Click canvas to add point. Double-click point to delete. ", -1)]),
				G("div", bg, [(U(), W("svg", {
					ref_key: "svgRef",
					ref: A,
					viewBox: `0 0 ${O.value} ${k.value}`,
					class: "w-full h-48 sm:h-64 cursor-crosshair overflow-visible block touch-none select-none",
					onMousedown: de
				}, [
					t[16] ||= G("defs", null, [G("linearGradient", {
						id: "curveGradient",
						x1: "0%",
						y1: "0%",
						x2: "0%",
						y2: "100%"
					}, [G("stop", {
						offset: "0%",
						"stop-color": "#6366f1",
						"stop-opacity": "0.35"
					}), G("stop", {
						offset: "100%",
						"stop-color": "#6366f1",
						"stop-opacity": "0.0"
					})])], -1),
					G("g", Sg, [(U(), W(H, null, V([
						0,
						25,
						50,
						75,
						100
					], (e) => G("line", {
						key: `h-${e}`,
						x1: qg,
						y1: ae(e),
						x2: O.value - qg,
						y2: ae(e)
					}, null, 8, Cg)), 64)), (U(), W(H, null, V([
						0,
						25,
						50,
						75,
						100
					], (e) => G("line", {
						key: `v-${e}`,
						x1: ie(e),
						y1: Jg,
						x2: ie(e),
						y2: k.value - Jg
					}, null, 8, wg)), 64))]),
					G("line", {
						x1: ie(0),
						y1: ae(0),
						x2: ie(100),
						y2: ae(100),
						stroke: "rgba(255, 255, 255, 0.15)",
						"stroke-dasharray": "4 4",
						"stroke-width": "1.5"
					}, null, 8, Tg),
					G("path", {
						d: le.value,
						fill: "url(#curveGradient)"
					}, null, 8, Eg),
					G("path", {
						d: ce.value,
						fill: "none",
						stroke: "#6366f1",
						"stroke-width": "2.5"
					}, null, 8, Dg),
					(U(!0), W(H, null, V(o.value.points, (e, n) => (U(), W("g", { key: n }, [G("circle", {
						cx: ie(e[0]),
						cy: ae(e[1]),
						r: j.value === n || re.value === n ? 8 : 6,
						fill: "#6366f1",
						stroke: j.value === n || re.value === n ? "#ffffff" : "#0f172a",
						"stroke-width": j.value === n ? 3 : 2,
						class: "cursor-grab active:cursor-grabbing",
						onMouseenter: (e) => re.value = n,
						onMouseleave: t[5] ||= (e) => re.value = null,
						onMousedown: mc((e) => ue(n, e), ["stop"]),
						onDblclick: mc((e) => me(n), ["stop"])
					}, null, 40, Og)]))), 128))
				], 40, xg)), t[17] ||= G("div", { class: "flex justify-between text-[10px] text-slate-500 font-mono mt-1 px-4" }, [
					G("span", null, "0% Room Brightness"),
					G("span", null, "50%"),
					G("span", null, "100% Room Brightness")
				], -1)]),
				G("div", kg, [t[22] ||= G("span", { class: "text-xs font-semibold text-slate-400" }, "Control Points:", -1), (U(!0), W(H, null, V(o.value.points, (e, n) => (U(), W("div", {
					key: n,
					class: "flex items-center gap-1 bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs font-mono"
				}, [
					G("span", Ag, "#" + F(n + 1), 1),
					t[18] ||= G("span", { class: "text-indigo-400" }, "R:", -1),
					B(G("input", {
						type: "number",
						min: "0",
						max: "100",
						"onUpdate:modelValue": (t) => e[0] = t,
						class: "w-10 bg-slate-900 border border-slate-700 text-center rounded px-0.5 py-0.5 text-xs text-slate-200"
					}, null, 8, jg), [[
						Y,
						e[0],
						void 0,
						{ number: !0 }
					]]),
					t[19] ||= G("span", { class: "text-slate-400" }, "%", -1),
					t[20] ||= G("span", { class: "text-indigo-400 ml-1" }, "F:", -1),
					B(G("input", {
						type: "number",
						min: "0",
						max: "100",
						"onUpdate:modelValue": (t) => e[1] = t,
						class: "w-10 bg-slate-900 border border-slate-700 text-center rounded px-0.5 py-0.5 text-xs text-slate-200"
					}, null, 8, Mg), [[
						Y,
						e[1],
						void 0,
						{ number: !0 }
					]]),
					t[21] ||= G("span", { class: "text-slate-400" }, "%", -1),
					o.value.points.length > 2 ? (U(), W("button", {
						key: 0,
						onClick: (e) => me(n),
						class: "text-rose-400 hover:text-rose-300 ml-1 cursor-pointer font-bold",
						title: "Remove point"
					}, " × ", 8, Ng)) : q("", !0)
				]))), 128))])
			])) : q("", !0),
			f.value ? (U(), W("div", {
				key: 1,
				class: "fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4",
				onClick: mc(S, ["self"]),
				onKeydown: gc(S, ["esc"])
			}, [G("div", Pg, [
				G("div", { class: "flex justify-between items-center border-b border-slate-800 pb-3" }, [t[23] ||= G("h4", {
					id: "curve-import-title",
					class: "text-sm font-bold text-white flex items-center gap-2"
				}, [G("span", null, "📥 Import Brightness Distribution Curve YAML")], -1), G("button", {
					onClick: S,
					class: "text-slate-400 hover:text-white text-lg cursor-pointer px-1 leading-none",
					title: "Close modal"
				}, " × ")]),
				t[28] ||= G("p", { class: "text-xs text-slate-400" }, [
					K(" Paste YAML containing curve points (e.g. "),
					G("code", null, "points: [[0, 0], [50, 80], [100, 100]]"),
					K(" or a full curve definition): ")
				], -1),
				B(G("textarea", {
					"onUpdate:modelValue": t[6] ||= (e) => p.value = e,
					rows: "8",
					placeholder: "points:\n  - [0, 0]\n  - [40, 20]\n  - [100, 100]",
					class: "w-full bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs rounded-lg p-3 focus:outline-none focus:border-indigo-500",
					onInput: b
				}, null, 544), [[Y, p.value]]),
				m.value ? (U(), W("div", Fg, [t[24] ||= G("span", { class: "font-bold" }, "⚠️", -1), G("span", null, F(m.value), 1)])) : h.value ? (U(), W("div", Ig, [G("div", Lg, " ✓ Ready to import " + F(h.value.length) + " points (Room 0%–100%) ", 1), G("div", Rg, [
					t[27] ||= G("span", { class: "font-semibold text-slate-300 uppercase tracking-wider text-[11px]" }, "Import Destination", -1),
					G("label", zg, [B(G("input", {
						type: "radio",
						value: "active",
						"onUpdate:modelValue": t[7] ||= (e) => g.value = e,
						class: "accent-indigo-500"
					}, null, 512), [[sc, g.value]]), G("span", Bg, [t[25] ||= K(" Apply to active curve: ", -1), G("strong", Vg, F(o.value?.name), 1)])]),
					G("label", Hg, [B(G("input", {
						type: "radio",
						value: "new",
						"onUpdate:modelValue": t[8] ||= (e) => g.value = e,
						class: "accent-indigo-500"
					}, null, 512), [[sc, g.value]]), t[26] ||= G("span", { class: "text-slate-200" }, "Create as a new curve:", -1)]),
					g.value === "new" ? (U(), W("div", Ug, [B(G("input", {
						"onUpdate:modelValue": t[9] ||= (e) => _.value = e,
						type: "text",
						placeholder: "curve_name",
						class: "bg-slate-900 border border-slate-700 text-slate-100 rounded px-2.5 py-1 text-xs font-mono focus:border-indigo-500 focus:outline-none"
					}, null, 512), [[Y, _.value]]), v.value ? (U(), W("span", Wg, F(v.value), 1)) : q("", !0)])) : q("", !0)
				])])) : q("", !0),
				G("div", Gg, [G("button", {
					onClick: S,
					class: "text-xs px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer"
				}, " Cancel "), G("button", {
					onClick: x,
					disabled: !h.value,
					class: P(["text-xs px-4 py-1.5 rounded-lg font-semibold transition", h.value ? "bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer shadow-md shadow-indigo-600/30" : "bg-slate-800 text-slate-500 cursor-not-allowed"])
				}, " Apply Curve ", 10, Kg)])
			])], 32)) : q("", !0)
		]));
	}
}), Xg = { class: "bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col gap-4" }, Zg = { class: "flex items-center justify-between flex-wrap gap-2" }, Qg = { class: "flex items-center gap-2" }, $g = { class: "relative bg-slate-950 border border-slate-800 rounded-lg p-3 font-mono text-xs text-slate-200 leading-relaxed overflow-x-auto max-h-96" }, e_ = {
	key: 0,
	class: "fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
}, t_ = { class: "bg-slate-900 border border-slate-700 rounded-xl w-full max-w-2xl p-6 shadow-2xl flex flex-col gap-4" }, n_ = { class: "flex justify-between items-center" }, r_ = {
	key: 0,
	class: "text-xs text-rose-400 bg-rose-950/50 border border-rose-900/60 rounded p-2"
}, i_ = { class: "flex justify-end gap-2" }, a_ = /* @__PURE__ */ Jr({
	__name: "YamlViewer",
	props: { config: {} },
	emits: ["update:config"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ R(!1), a = /* @__PURE__ */ R(!1), o = /* @__PURE__ */ R(""), s = /* @__PURE__ */ R(null), c = J(() => {
			let e = {};
			if (Object.keys(n.config.curves).length > 0) {
				e.curves = {};
				for (let [t, r] of Object.entries(n.config.curves)) e.curves[t] = {
					lights: r.lights,
					curve: r.points
				};
			}
			if (Object.keys(n.config.brightness_curves).length > 0) {
				e.brightness_curves = {};
				for (let [t, r] of Object.entries(n.config.brightness_curves)) e.brightness_curves[t] = {
					lights: r.lights,
					points: r.points
				};
			}
			return e.programs = n.config.programs.map((e) => {
				let t = {
					name: e.name,
					lights: e.lights,
					transition_time: e.transition_time,
					transition_interval: e.transition_interval,
					enable_when_light_turn_on: e.enable_when_light_turn_on,
					disable_when_lights_off: e.disable_when_lights_off,
					allow_turn_on_if_any_on: e.allow_turn_on_if_any_on
				};
				return e.z2m_switches && e.z2m_switches.length > 0 && (t.z2m_switches = e.z2m_switches.map((e) => {
					let t = {
						topic: e.topic,
						profile: e.profile
					};
					return e.name && (t.name = e.name), e.device_id && (t.device_id = e.device_id), e.step !== void 0 && (t.step = e.step), e.hold_rate !== void 0 && (t.hold_rate = e.hold_rate), e.min_hold_brightness !== void 0 && (t.min_hold_brightness = e.min_hold_brightness), e.companion_programs && e.companion_programs.length > 0 && (t.companion_programs = e.companion_programs), e.actions && Object.keys(e.actions).length > 0 && (t.actions = e.actions), t;
				})), t.schedule = e.schedule.map((e) => {
					let t = {
						time: e.time,
						brightness: e.brightness
					};
					return e.temp !== void 0 && (t.temp = e.temp), e.lights && Object.keys(e.lights).length > 0 && (t.lights = e.lights), t;
				}), t;
			}), om({ scheduled_scenes: e }, {
				indent: 2,
				lineWidth: -1
			});
		});
		function l() {
			navigator.clipboard.writeText(c.value), i.value = !0, setTimeout(() => {
				i.value = !1;
			}, 2e3);
		}
		function u() {
			s.value = null;
			try {
				let e = xf(o.value);
				if (!e) throw Error("Empty YAML input");
				let t = e.scheduled_scenes || e, n = {
					curves: {},
					brightness_curves: {},
					programs: []
				};
				if (t.curves) for (let [e, r] of Object.entries(t.curves)) n.curves[e] = {
					name: e,
					lights: Array.isArray(r.lights) ? r.lights : r.lights ? [r.lights] : [],
					points: r.curve || r.points || []
				};
				if (t.brightness_curves) for (let [e, r] of Object.entries(t.brightness_curves)) n.brightness_curves[e] = {
					name: e,
					lights: Array.isArray(r.lights) ? r.lights : r.lights ? [r.lights] : [],
					points: r.points || []
				};
				let i = t.programs || t.rooms || (Array.isArray(t) ? t : []);
				n.programs = i.map((e, t) => ({
					name: e.name || `program_${t + 1}`,
					lights: e.lights || [],
					transition_time: e.transition_time ?? 120,
					transition_interval: e.transition_interval ?? 60,
					enable_when_light_turn_on: e.enable_when_light_turn_on ?? !0,
					disable_when_lights_off: e.disable_when_lights_off ?? !1,
					allow_turn_on_if_any_on: e.allow_turn_on_if_any_on ?? !0,
					z2m_switches: Array.isArray(e.z2m_switches) ? e.z2m_switches.map((e) => {
						let t = {
							topic: String(e.topic ?? ""),
							profile: e.profile || "custom",
							step: e.step === void 0 ? 10 : Number(e.step),
							hold_rate: e.hold_rate === void 0 ? 20 : Number(e.hold_rate),
							min_hold_brightness: e.min_hold_brightness === void 0 ? 1 : Number(e.min_hold_brightness),
							companion_programs: Array.isArray(e.companion_programs) ? e.companion_programs.map(String) : []
						};
						return e.name && (t.name = String(e.name)), e.device_id && (t.device_id = String(e.device_id)), e.actions && typeof e.actions == "object" && (t.actions = { ...e.actions }), t;
					}) : [],
					schedule: (e.schedule || []).map((e, t) => ({
						id: `imported-${Date.now()}-${t}`,
						time: e.time,
						brightness: e.brightness,
						temp: e.temp,
						lights: e.lights
					}))
				}));
				for (let e of i) if (e.curves && typeof e.curves == "object") for (let [t, r] of Object.entries(e.curves)) n.curves[t] || (n.curves[t] = {
					name: t,
					lights: Array.isArray(r.lights) ? r.lights : r.lights ? [r.lights] : [],
					points: r.curve || r.points || []
				});
				if (!n.programs.length) throw Error("No programs found in imported YAML");
				r("update:config", n), a.value = !1, o.value = "";
			} catch (e) {
				s.value = `Failed to parse YAML: ${e.message}`;
			}
		}
		return (e, t) => (U(), W("div", Xg, [
			G("div", Zg, [t[4] ||= G("div", null, [G("h3", { class: "text-base font-bold text-slate-100 flex items-center gap-2" }, [G("span", { class: "w-2.5 h-2.5 rounded-full bg-cyan-500" }), K(" Home Assistant YAML Configuration ")]), G("p", { class: "text-xs text-slate-400 mt-0.5" }, [
				K(" Bi-directional YAML synchronization for your "),
				G("code", null, "configuration.yaml"),
				K(". ")
			])], -1), G("div", Qg, [G("button", {
				onClick: t[0] ||= (e) => a.value = !0,
				class: "text-xs px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition cursor-pointer"
			}, " 📥 Import YAML "), G("button", {
				onClick: l,
				class: P(["text-xs px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer flex items-center gap-1.5", i.value ? "bg-emerald-600 text-white" : "bg-indigo-600 hover:bg-indigo-500 text-white"])
			}, [G("span", null, F(i.value ? "✓ Copied!" : "📋 Copy YAML"), 1)], 2)])]),
			G("div", $g, [G("pre", null, [G("code", null, F(c.value), 1)])]),
			a.value ? (U(), W("div", e_, [G("div", t_, [
				G("div", n_, [t[5] ||= G("h4", { class: "text-base font-bold text-white" }, "Import Existing scheduled_scenes YAML", -1), G("button", {
					onClick: t[1] ||= (e) => a.value = !1,
					class: "text-slate-400 hover:text-white text-lg"
				}, "×")]),
				t[6] ||= G("p", { class: "text-xs text-slate-400" }, [
					K(" Paste your existing "),
					G("code", null, "scheduled_scenes:"),
					K(" YAML snippet below to populate the visual studio: ")
				], -1),
				B(G("textarea", {
					"onUpdate:modelValue": t[2] ||= (e) => o.value = e,
					rows: "12",
					placeholder: "scheduled_scenes:\n  curves: ...\n  programs: ...",
					class: "w-full bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs rounded-lg p-3 focus:outline-none focus:border-indigo-500"
				}, null, 512), [[Y, o.value]]),
				s.value ? (U(), W("div", r_, F(s.value), 1)) : q("", !0),
				G("div", i_, [G("button", {
					onClick: t[3] ||= (e) => a.value = !1,
					class: "px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold cursor-pointer"
				}, " Cancel "), G("button", {
					onClick: u,
					class: "px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
				}, " Apply to Studio ")])
			])])) : q("", !0)
		]));
	}
}), o_ = { class: "flex flex-col gap-2" }, s_ = { class: "flex items-center justify-between gap-3 flex-wrap" }, c_ = { class: "flex items-center gap-2" }, l_ = { class: "text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5" }, u_ = { class: "text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.2 rounded-full font-mono" }, d_ = { class: "relative" }, f_ = { class: "flex items-center justify-between border-b border-slate-800 pb-2" }, p_ = { class: "relative" }, m_ = { class: "flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none text-[11px]" }, h_ = ["onClick"], g_ = { class: "max-h-56 overflow-y-auto flex flex-col gap-1 pr-1" }, __ = {
	key: 0,
	class: "text-center py-4 text-xs text-slate-500"
}, v_ = ["onClick"], y_ = { class: "flex flex-col min-w-0" }, b_ = { class: "text-xs font-semibold text-slate-200 group-hover:text-indigo-300 truncate" }, x_ = { class: "text-[10px] font-mono text-slate-500 truncate" }, S_ = { class: "flex items-center gap-2 shrink-0" }, C_ = {
	key: 0,
	class: "text-[10px] bg-slate-900 border border-slate-800 text-slate-400 px-1.5 py-0.5 rounded"
}, w_ = {
	key: 1,
	class: "text-[10px] bg-amber-950/60 border border-amber-900/60 text-amber-300 font-mono px-1 py-0.5 rounded",
	title: "Color Temperature Range"
}, T_ = { class: "border-t border-slate-800 pt-2.5 flex flex-col gap-1.5" }, E_ = { class: "flex items-center gap-1.5" }, D_ = ["onKeydown"], O_ = ["disabled"], k_ = { class: "flex flex-wrap gap-1.5 items-center" }, A_ = {
	key: 0,
	class: "text-xs text-slate-500 italic py-1"
}, j_ = { class: "flex flex-col min-w-0" }, M_ = { class: "text-[11px] font-sans font-semibold text-slate-200 leading-tight truncate" }, N_ = { class: "text-[9px] text-slate-500 font-mono leading-none truncate" }, P_ = { class: "flex items-center gap-1 ml-auto sm:ml-1 shrink-0" }, F_ = ["onClick", "title"], I_ = ["onClick"], L_ = ["onClick"], R_ = ["onClick", "title"], z_ = /* @__PURE__ */ Jr({
	__name: "RoomLightManager",
	props: {
		modelValue: {},
		roomName: {},
		curves: { default: () => ({}) }
	},
	emits: ["update:modelValue", "openLightDtw"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ R(!1), a = /* @__PURE__ */ R(""), o = /* @__PURE__ */ R(null), s = /* @__PURE__ */ R(""), c = /* @__PURE__ */ R(null), l = /* @__PURE__ */ R(null), u = J(() => Pc.getAllAreas()), d = J(() => Pc.getAllLights()), f = J(() => {
			let e = d.value.filter((e) => !n.modelValue.includes(e.entity_id));
			if (o.value && (e = e.filter((e) => e.area_id === o.value)), a.value.trim()) {
				let t = a.value.trim().toLowerCase();
				e = e.filter((e) => e.entity_id.toLowerCase().includes(t) || e.name.toLowerCase().includes(t) || e.area_name && e.area_name.toLowerCase().includes(t));
			}
			return e;
		}), p = J(() => {
			let e = s.value.trim().toLowerCase();
			return e.startsWith("light.") && e.length > 6 && !n.modelValue.includes(e);
		});
		function m(e) {
			for (let [t, r] of Object.entries(n.curves)) if (r.lights.includes(e)) return t;
			return null;
		}
		function h() {
			if (i.value = !i.value, i.value && (a.value = "", n.roomName)) {
				let e = n.roomName.toLowerCase().replace(/[^a-z0-9]/g, "_"), t = u.value.find((t) => t.area_id === e || t.name.toLowerCase() === n.roomName?.toLowerCase());
				t && (o.value = t.area_id);
			}
		}
		function g(e) {
			n.modelValue.includes(e) || r("update:modelValue", [...n.modelValue, e]);
		}
		function _(e) {
			r("update:modelValue", n.modelValue.filter((t) => t !== e));
		}
		function v() {
			let e = s.value.trim().toLowerCase();
			p.value && (g(e), s.value = "");
		}
		function y(e) {
			return Pc.getFriendlyName(e);
		}
		function b(e) {
			i.value && c.value && !c.value.contains(e.target) && l.value && !l.value.contains(e.target) && (i.value = !1);
		}
		return ui(() => {
			window.addEventListener("click", b);
		}), mi(() => {
			window.removeEventListener("click", b);
		}), (t, n) => (U(), W("div", o_, [G("div", s_, [G("div", c_, [G("label", l_, [n[4] ||= G("span", null, "💡 Room Fixtures", -1), G("span", u_, F(e.modelValue.length), 1)])]), G("div", d_, [G("button", {
			ref_key: "triggerBtnRef",
			ref: l,
			onClick: h,
			class: "text-xs px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition cursor-pointer flex items-center gap-1.5 shadow-sm shadow-indigo-500/20"
		}, [...n[5] ||= [G("span", null, "+ Add Light", -1), G("span", { class: "text-[10px] opacity-80" }, "▾", -1)]], 512), i.value ? (U(), W("div", {
			key: 0,
			ref_key: "dropdownRef",
			ref: c,
			class: "absolute right-0 mt-2 w-[min(20rem,calc(100vw-2rem))] sm:w-96 max-w-[calc(100vw-2rem)] bg-slate-900 border border-slate-700/80 rounded-xl shadow-2xl z-50 p-3.5 flex flex-col gap-3 backdrop-blur-md"
		}, [
			G("div", f_, [n[6] ||= G("span", { class: "text-xs font-bold text-slate-200" }, "Select Fixtures from Home Assistant", -1), G("button", {
				onClick: n[0] ||= (e) => i.value = !1,
				class: "text-slate-400 hover:text-slate-200 text-sm cursor-pointer"
			}, " × ")]),
			G("div", p_, [B(G("input", {
				"onUpdate:modelValue": n[1] ||= (e) => a.value = e,
				type: "text",
				placeholder: "Search by name, entity ID, or area...",
				class: "w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500",
				autofocus: ""
			}, null, 512), [[Y, a.value]])]),
			G("div", m_, [G("button", {
				onClick: n[2] ||= (e) => o.value = null,
				class: P(["px-2 py-0.5 rounded-md whitespace-nowrap transition cursor-pointer font-medium", o.value === null ? "bg-indigo-600 text-white" : "bg-slate-950 text-slate-400 hover:text-slate-200"])
			}, " All Areas ", 2), (U(!0), W(H, null, V(u.value, (e) => (U(), W("button", {
				key: e.area_id,
				onClick: (t) => o.value = e.area_id,
				class: P(["px-2 py-0.5 rounded-md whitespace-nowrap transition cursor-pointer font-medium flex items-center gap-1", o.value === e.area_id ? "bg-indigo-600 text-white" : "bg-slate-950 text-slate-400 hover:text-slate-200"])
			}, [G("span", null, F(e.name), 1)], 10, h_))), 128))]),
			G("div", g_, [f.value.length === 0 ? (U(), W("div", __, " No unassigned fixtures found matching filter. ")) : q("", !0), (U(!0), W(H, null, V(f.value, (e) => (U(), W("button", {
				key: e.entity_id,
				onClick: (t) => g(e.entity_id),
				class: "w-full text-left bg-slate-950/70 hover:bg-slate-800 border border-slate-800/80 hover:border-indigo-500/50 rounded-lg p-2 transition flex items-center justify-between gap-2 group cursor-pointer"
			}, [G("div", y_, [G("div", b_, F(e.name), 1), G("div", x_, F(e.entity_id), 1)]), G("div", S_, [
				e.area_name ? (U(), W("span", C_, F(e.area_name), 1)) : q("", !0),
				e.min_color_temp_kelvin ? (U(), W("span", w_, F(e.min_color_temp_kelvin) + "-" + F(e.max_color_temp_kelvin) + "K ", 1)) : q("", !0),
				n[7] ||= G("span", { class: "text-indigo-400 font-bold text-xs opacity-0 group-hover:opacity-100 transition-opacity" }, " + Add ", -1)
			])], 8, v_))), 128))]),
			G("div", T_, [n[8] ||= G("label", { class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider" }, " Add Custom Entity ID ", -1), G("div", E_, [B(G("input", {
				"onUpdate:modelValue": n[3] ||= (e) => s.value = e,
				onKeydown: gc(mc(v, ["prevent"]), ["enter"]),
				type: "text",
				placeholder: "light.my_fixture",
				class: "flex-1 bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500"
			}, null, 40, D_), [[Y, s.value]]), G("button", {
				onClick: v,
				disabled: !p.value,
				class: "px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-slate-200 text-xs font-medium transition cursor-pointer"
			}, " Add ", 8, O_)])])
		], 512)) : q("", !0)])]), G("div", k_, [e.modelValue.length === 0 ? (U(), W("div", A_, " No lights assigned to this room yet. Click \"+ Add Light\" to assign fixtures. ")) : q("", !0), (U(!0), W(H, null, V(e.modelValue, (e) => (U(), W("div", {
			key: e,
			class: "group text-xs bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 pl-2.5 pr-1.5 py-1 rounded-lg font-mono flex flex-wrap items-center gap-x-2 gap-y-1 max-w-full transition shadow-sm"
		}, [
			n[12] ||= G("span", { class: "w-2 h-2 rounded-full bg-indigo-400 shrink-0" }, null, -1),
			G("div", j_, [G("span", M_, F(y(e)), 1), G("span", N_, F(e), 1)]),
			G("div", P_, [m(e) ? (U(), W("button", {
				key: 0,
				type: "button",
				onClick: mc((n) => t.$emit("openLightDtw", e), ["stop"]),
				class: "text-[10px] bg-amber-950/70 border border-amber-800/80 hover:border-amber-500 text-amber-300 px-1.5 py-0.5 rounded cursor-pointer transition flex items-center gap-1 font-mono",
				title: `Global Dim-to-Warm: ${m(e)}. Click to edit.`
			}, [n[9] ||= G("span", null, "🌡️", -1), G("span", null, F(m(e)), 1)], 8, F_)) : (U(), W("button", {
				key: 1,
				type: "button",
				onClick: mc((n) => t.$emit("openLightDtw", e), ["stop"]),
				class: "text-[10px] text-slate-500 hover:text-amber-400 border border-transparent hover:border-slate-700 px-1 py-0.5 rounded cursor-pointer transition",
				title: "Assign Global Dim-to-Warm Curve"
			}, " + DTW ", 8, I_)), G("button", {
				type: "button",
				onClick: mc((n) => t.$emit("openLightDtw", e), ["stop"]),
				class: "text-slate-500 hover:text-amber-300 p-0.5 rounded hover:bg-slate-800 transition cursor-pointer",
				title: "Configure Dim-to-Warm curve for this light"
			}, [...n[10] ||= [G("svg", {
				class: "w-3.5 h-3.5",
				viewBox: "0 0 20 20",
				fill: "currentColor"
			}, [G("path", {
				"fill-rule": "evenodd",
				d: "M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z",
				"clip-rule": "evenodd"
			})], -1)]], 8, L_)]),
			G("button", {
				onClick: (t) => _(e),
				class: "ml-1 text-slate-500 hover:text-rose-400 p-0.5 rounded transition cursor-pointer hover:bg-rose-950/40",
				title: `Remove ${e} from room`
			}, [...n[11] ||= [G("svg", {
				class: "w-3.5 h-3.5",
				viewBox: "0 0 20 20",
				fill: "currentColor"
			}, [G("path", {
				"fill-rule": "evenodd",
				d: "M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",
				"clip-rule": "evenodd"
			})], -1)]], 8, R_)
		]))), 128))])]));
	}
}), B_ = { class: "flex flex-col gap-2" }, V_ = { class: "relative flex items-center justify-between gap-3 flex-wrap" }, H_ = { class: "flex items-center gap-2" }, U_ = { class: "text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5" }, W_ = { class: "text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.2 rounded-full font-mono" }, G_ = { class: "flex items-center justify-between border-b border-slate-800 pb-2" }, K_ = { class: "flex items-center gap-2 min-w-0" }, q_ = { class: "text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded-full font-mono shrink-0" }, J_ = { class: "relative" }, Y_ = { class: "flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none text-[11px]" }, X_ = ["onClick"], Z_ = { class: "max-h-56 overflow-y-auto flex flex-col gap-1 pr-1" }, Q_ = {
	key: 0,
	class: "text-center py-4 text-xs text-slate-500"
}, $_ = ["disabled", "onClick"], ev = { class: "flex flex-col min-w-0" }, tv = { class: "text-xs font-semibold text-slate-200 group-hover:text-emerald-300 truncate" }, nv = { class: "text-[10px] font-mono text-slate-500 truncate" }, rv = { class: "flex items-center gap-1.5 shrink-0 flex-wrap justify-end" }, iv = {
	key: 0,
	class: "text-[10px] bg-slate-900 border border-slate-800 text-slate-400 px-1.5 py-0.5 rounded"
}, av = {
	key: 1,
	class: "text-[10px] bg-slate-900 border border-slate-800 text-slate-300 font-mono px-1.5 py-0.5 rounded"
}, ov = { class: "text-[10px] bg-emerald-950/70 border border-emerald-800/70 text-emerald-300 font-mono px-1.5 py-0.5 rounded" }, sv = {
	key: 2,
	class: "text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded font-semibold"
}, cv = { class: "border-t border-slate-800 pt-2.5 flex flex-col gap-1.5" }, lv = ["onKeydown"], uv = { class: "flex items-center gap-1.5 min-w-0" }, dv = ["value"], fv = ["disabled"], pv = {
	key: 0,
	class: "text-[11px] text-rose-400"
}, mv = { class: "flex flex-wrap gap-1.5 items-center" }, hv = {
	key: 0,
	class: "text-xs text-slate-500 italic py-1"
}, gv = ["onClick"], _v = { class: "text-[11px] font-sans font-semibold text-slate-200 leading-tight truncate" }, vv = { class: "text-[9px] text-slate-500 font-mono leading-none truncate" }, yv = { class: "text-[10px] bg-emerald-950/70 border border-emerald-800/80 text-emerald-300 px-1.5 py-0.5 rounded font-mono shrink-0" }, bv = ["title"], xv = { class: "flex items-center gap-1 ml-auto sm:ml-0 shrink-0" }, Sv = ["onClick", "title"], Cv = ["onClick", "title"], wv = { class: "flex items-center justify-between gap-2 border-b border-slate-800 pb-2" }, Tv = { class: "min-w-0" }, Ev = { class: "text-xs font-bold text-slate-100 truncate" }, Dv = { class: "text-[10px] font-mono text-slate-500 truncate" }, Ov = { class: "flex flex-col gap-1.5" }, kv = ["value"], Av = ["value"], jv = { class: "bg-slate-900/80 border border-slate-800 rounded-lg p-2 flex flex-col gap-1" }, Mv = {
	key: 0,
	class: "text-[11px] text-slate-500 italic"
}, Nv = {
	key: 1,
	class: "flex flex-wrap gap-1"
}, Pv = { class: "text-emerald-300" }, Fv = { class: "grid grid-cols-1 sm:grid-cols-3 gap-2" }, Iv = { class: "flex flex-col gap-1" }, Lv = ["for"], Rv = ["id", "value"], zv = { class: "flex flex-col gap-1" }, Bv = ["for"], Vv = ["id", "value"], Hv = { class: "flex flex-col gap-1" }, Uv = ["for"], Wv = ["id", "value"], Gv = { class: "flex flex-col gap-1.5" }, Kv = {
	key: 0,
	class: "text-[11px] text-slate-500 italic"
}, qv = {
	key: 1,
	class: "flex flex-wrap gap-1.5"
}, Jv = ["onClick"], Yv = { class: "border-t border-slate-800 pt-2.5 flex flex-col gap-2" }, Xv = {
	key: 0,
	class: "text-[10px] font-mono text-emerald-400 ml-1"
}, Zv = { class: "text-[10px] text-slate-400" }, Qv = {
	key: 0,
	class: "flex flex-col gap-2.5"
}, $v = {
	key: 0,
	class: "flex flex-col gap-1.5"
}, ey = { class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider" }, ty = { class: "max-h-56 overflow-y-auto flex flex-col gap-1.5 pr-1" }, ny = { class: "flex items-center gap-1.5 flex-1 min-w-0" }, ry = { class: "text-[11px] font-mono text-slate-200 truncate" }, iy = {
	key: 0,
	class: "text-[9px] bg-emerald-950/80 border border-emerald-800 text-emerald-300 px-1 py-0.2 rounded shrink-0"
}, ay = { class: "flex items-center gap-1 shrink-0 max-w-full" }, oy = [
	"aria-label",
	"value",
	"onChange"
], sy = ["value"], cy = ["onClick", "title"], ly = {
	key: 1,
	class: "flex flex-col gap-1.5"
}, uy = { class: "flex items-center gap-1.5 flex-1 min-w-0" }, dy = { class: "text-[11px] font-mono text-slate-200 truncate" }, fy = { class: "flex items-center gap-1 shrink-0 max-w-full" }, py = [
	"aria-label",
	"value",
	"onChange"
], my = ["value"], hy = ["onClick", "title"], gy = { class: "flex flex-col gap-1 border-t border-slate-800/80 pt-2" }, _y = { class: "flex flex-wrap sm:flex-nowrap items-center gap-1.5 min-w-0" }, vy = ["list"], yy = ["id"], by = ["value"], xy = { class: "flex items-center gap-1.5 flex-1 sm:flex-initial min-w-0" }, Sy = ["value"], Cy = ["disabled"], wy = /* @__PURE__ */ Jr({
	__name: "RoomSwitchManager",
	props: {
		modelValue: { default: () => [] },
		roomName: {},
		availablePrograms: { default: () => [] }
	},
	emits: ["update:modelValue"],
	setup(e, { emit: t }) {
		let n = {
			hue_dimmer: "Hue Dimmer",
			ikea_styrbar: "IKEA STYRBAR",
			ikea_2button: "IKEA 2-Button",
			ikea_5button: "IKEA 5-Button",
			custom: "Custom"
		}, r = [
			{
				value: "hue_dimmer",
				label: "Hue Dimmer (RWL020/021/022)"
			},
			{
				value: "ikea_styrbar",
				label: "IKEA STYRBAR (E2001/E2002)"
			},
			{
				value: "ikea_2button",
				label: "IKEA 2-Button (E1743/E2201/RODRET)"
			},
			{
				value: "ikea_5button",
				label: "IKEA 5-Button (E1524/E1810)"
			},
			{
				value: "custom",
				label: "Custom (Explicit Overrides Only)"
			}
		], i = [
			"turn_on",
			"turn_off",
			"toggle",
			"resume_schedule",
			"step_up",
			"step_down",
			"hold_up",
			"hold_down",
			"hold_stop",
			"turn_on_with_companions",
			"turn_off_with_companions",
			"toggle_with_companions",
			"ignore"
		], a = {
			hue_dimmer: {
				on_press: "turn_on",
				on_hold: "turn_on_with_companions",
				off_press: "turn_off",
				off_hold: "turn_off_with_companions",
				up_press: "step_up",
				up_hold: "hold_up",
				down_press: "step_down",
				down_hold: "hold_down",
				on_press_release: "hold_stop",
				on_hold_release: "hold_stop",
				off_press_release: "hold_stop",
				off_hold_release: "hold_stop",
				up_press_release: "hold_stop",
				up_hold_release: "hold_stop",
				down_press_release: "hold_stop",
				down_hold_release: "hold_stop"
			},
			ikea_styrbar: {
				on: "turn_on",
				off: "turn_off",
				brightness_move_up: "hold_up",
				brightness_move_down: "hold_down",
				brightness_stop: "hold_stop",
				arrow_right_click: "step_up",
				arrow_left_click: "step_down",
				arrow_right_hold: "ignore",
				arrow_left_hold: "ignore",
				arrow_right_release: "hold_stop",
				arrow_left_release: "hold_stop"
			},
			ikea_2button: {
				on: "turn_on",
				off: "turn_off",
				brightness_move_up: "hold_up",
				brightness_move_down: "hold_down",
				brightness_stop: "hold_stop"
			},
			ikea_5button: {
				toggle: "toggle",
				toggle_hold: "toggle_with_companions",
				brightness_up_click: "step_up",
				brightness_down_click: "step_down",
				brightness_up_hold: "hold_up",
				brightness_down_hold: "hold_down",
				brightness_up_release: "hold_stop",
				brightness_down_release: "hold_stop",
				arrow_right_click: "resume_schedule"
			},
			custom: {}
		}, o = Array.from(/* @__PURE__ */ new Set([
			...Object.values(a).flatMap((e) => Object.keys(e)),
			"single",
			"double",
			"triple",
			"hold",
			"release",
			"arrow_left_click",
			"arrow_left_hold"
		])), s = {
			hue_dimmer: {
				on_press: "turn_on",
				on_hold: "turn_on_with_companions",
				off_press: "turn_off",
				off_hold: "turn_off_with_companions",
				up_press: "step_up",
				up_hold: "hold_up",
				down_press: "step_down",
				down_hold: "hold_down",
				"*_release": "hold_stop"
			},
			ikea_styrbar: {
				on: "turn_on",
				off: "turn_off",
				brightness_move_up: "hold_up",
				brightness_move_down: "hold_down",
				brightness_stop: "hold_stop",
				arrow_right_click: "step_up",
				arrow_left_click: "step_down"
			},
			ikea_2button: {
				on: "turn_on",
				off: "turn_off",
				brightness_move_up: "hold_up",
				brightness_move_down: "hold_down",
				brightness_stop: "hold_stop"
			},
			ikea_5button: {
				toggle: "toggle",
				toggle_hold: "toggle_with_companions",
				brightness_up_click: "step_up",
				brightness_down_click: "step_down",
				brightness_up_hold: "hold_up",
				brightness_down_hold: "hold_down",
				arrow_right_click: "resume_schedule"
			},
			custom: {}
		}, c = e, l = t, u = J(() => c.modelValue ?? []), d = /* @__PURE__ */ R(!1), f = /* @__PURE__ */ R(""), p = /* @__PURE__ */ R(null), m = /* @__PURE__ */ R(""), h = /* @__PURE__ */ R("custom"), g = /* @__PURE__ */ R(null), _ = J(() => g.value === null ? null : u.value[g.value] ?? null), v = /* @__PURE__ */ R(!1), y = /* @__PURE__ */ R(""), b = /* @__PURE__ */ R("resume_schedule"), x = /* @__PURE__ */ R(null), S = /* @__PURE__ */ R(null), C = /* @__PURE__ */ R(null), w = /* @__PURE__ */ R(null), T = J(() => Pc.getAllAreas()), ee = J(() => {
			if (!c.roomName) return null;
			let e = c.roomName.toLowerCase().replace(/[^a-z0-9]/g, "_"), t = T.value.find((t) => t.area_id === e || t.name.toLowerCase() === c.roomName?.toLowerCase());
			return t ? t.area_id : null;
		}), te = J(() => p.value ? T.value.find((e) => e.area_id === p.value)?.name ?? p.value : "current filter"), E = J(() => {
			let e = (c.roomName ?? "").trim().toLowerCase();
			return c.availablePrograms.filter((t) => t.trim().toLowerCase() !== e);
		}), D = J(() => new Set(u.value.map((e) => e.topic))), ne = J(() => Pc.getAllZ2mSwitches()), O = J(() => {
			let e = f.value.trim().toLowerCase(), t = [...ne.value];
			e ? t = t.filter((t) => t.name.toLowerCase().includes(e) || t.topic.toLowerCase().includes(e) || t.model && t.model.toLowerCase().includes(e) || t.manufacturer && t.manufacturer.toLowerCase().includes(e) || n[t.recommended_profile].toLowerCase().includes(e) || t.area_name && t.area_name.toLowerCase().includes(e)) : p.value && (t = t.filter((e) => e.area_id === p.value));
			let r = ee.value;
			return t.sort((e, t) => {
				let n = +!!D.value.has(e.topic), i = +!!D.value.has(t.topic);
				if (n !== i) return n - i;
				let a = r && e.area_id === r ? 0 : 1, o = r && t.area_id === r ? 0 : 1;
				return a === o ? e.name.localeCompare(t.name) : a - o;
			}), t;
		}), k = J(() => {
			let e = m.value;
			if (!e.trim()) return "";
			if (e.includes("+") || e.includes("#")) return "MQTT wildcards (+ and #) are not allowed.";
			if (/[\x00-\x1f\x7f]/.test(e)) return "MQTT topic cannot contain control characters.";
			let t = e.trim().replace(/\/+$/, "");
			return t ? D.value.has(t) ? "This MQTT topic is already bound to this room." : "" : "MQTT topic must not be empty.";
		}), A = J(() => m.value.trim().length > 0 && !k.value);
		function j() {
			d.value = !d.value, d.value && (g.value = null, f.value = "", p.value = null, Vn(() => {
				C.value?.focus();
			}));
		}
		function re(e) {
			if (D.value.has(e.topic)) return;
			let t = {
				topic: e.topic,
				profile: e.recommended_profile,
				name: e.name,
				device_id: e.device_id,
				step: 10,
				hold_rate: 20,
				min_hold_brightness: 1,
				companion_programs: []
			};
			l("update:modelValue", [...u.value, t]), d.value = !1;
		}
		function M() {
			if (!A.value) return;
			let e = {
				topic: m.value.trim().replace(/\/+$/, ""),
				profile: h.value,
				step: 10,
				hold_rate: 20,
				min_hold_brightness: 1,
				companion_programs: []
			};
			l("update:modelValue", [...u.value, e]), m.value = "", d.value = !1;
		}
		function N(e) {
			let t = u.value.filter((t, n) => n !== e);
			g.value === e ? g.value = null : g.value !== null && g.value > e && --g.value, l("update:modelValue", t);
		}
		function ie(e) {
			d.value = !1, g.value === e ? g.value = null : (g.value = e, v.value = !!(u.value[e]?.actions && Object.keys(u.value[e].actions).length > 0));
		}
		function ae(e, t) {
			let n = u.value.map((n, r) => r === e ? {
				...n,
				...t
			} : n);
			l("update:modelValue", n);
		}
		function oe(e, t, n, r, i) {
			let a = Number(n);
			if (!Number.isFinite(a)) return;
			let o = Math.max(r, Math.min(i, Math.round(a)));
			ae(e, { [t]: o });
		}
		function se(e, t) {
			return (e.companion_programs ?? []).includes(t);
		}
		function ce(e, t) {
			let n = u.value[e]?.companion_programs ?? [];
			ae(e, { companion_programs: n.includes(t) ? n.filter((e) => e !== t) : [...n, t] });
		}
		function le(e, t, n) {
			let r = u.value[e];
			if (!r) return;
			let i = { ...r.actions ?? {} }, o = a[r.profile]?.[t];
			o !== void 0 && n === o ? delete i[t] : i[t] = n, ae(e, { actions: Object.keys(i).length > 0 ? i : void 0 });
		}
		function ue(e) {
			return Object.entries(a[e.profile] ?? {});
		}
		function de(e) {
			let t = a[e.profile] ?? {};
			return Object.entries(e.actions ?? {}).filter(([e]) => !(e in t));
		}
		function fe(e, t) {
			let n = a[e.profile]?.[t], r = e.actions?.[t];
			return r !== void 0 && r !== n;
		}
		function pe(e) {
			let t = y.value.trim().toLowerCase().replace(/-/g, "_");
			t && (le(e, t, b.value), y.value = "");
		}
		function me(e, t) {
			let n = { ...u.value[e]?.actions ?? {} };
			delete n[t], ae(e, { actions: Object.keys(n).length > 0 ? n : void 0 });
		}
		function he(e) {
			let t = {
				...s[e.profile] ?? {},
				...e.actions ?? {}
			};
			return Object.entries(t);
		}
		function ge(e) {
			if (e.name) return e.name;
			let t = Pc.getZ2mSwitchByTopic(e.topic);
			if (t?.name) return t.name;
			let n = e.topic.split("/");
			return n[n.length - 1] || e.topic;
		}
		function _e(e) {
			let t = e.target;
			if (d.value && x.value && !x.value.contains(t) && S.value && !S.value.contains(t) && (d.value = !1), g.value !== null) {
				let e = Array.isArray(w.value) ? w.value[0] : w.value;
				e && !e.contains(t) && (g.value = null);
			}
		}
		return ui(() => {
			window.addEventListener("click", _e);
		}), mi(() => {
			window.removeEventListener("click", _e);
		}), (e, t) => (U(), W("div", B_, [
			G("div", V_, [G("div", H_, [G("label", U_, [t[17] ||= G("span", null, "🎛️ Z2M Switches", -1), G("span", W_, F(u.value.length), 1)])]), G("div", null, [G("button", {
				ref_key: "triggerBtnRef",
				ref: S,
				type: "button",
				onClick: j,
				class: "text-xs px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition cursor-pointer flex items-center gap-1.5 shadow-sm shadow-emerald-500/20"
			}, [...t[18] ||= [G("span", null, "+ Add Z2M Switch", -1), G("span", { class: "text-[10px] opacity-80" }, "▾", -1)]], 512), d.value ? (U(), W("div", {
				key: 0,
				ref_key: "dropdownRef",
				ref: x,
				class: "absolute left-0 sm:left-auto sm:right-0 top-full mt-2 w-full sm:w-96 max-w-[calc(100vw-2rem)] bg-slate-900 border border-slate-700/80 rounded-xl shadow-2xl z-50 p-3.5 flex flex-col gap-3 backdrop-blur-md"
			}, [
				G("div", G_, [G("div", K_, [t[19] ||= G("span", { class: "text-xs font-bold text-slate-200 truncate" }, "Found Zigbee2MQTT Devices", -1), G("span", q_, F(O.value.length) + "/" + F(ne.value.length), 1)]), G("button", {
					type: "button",
					onClick: t[0] ||= (e) => d.value = !1,
					class: "text-slate-400 hover:text-slate-200 text-sm cursor-pointer shrink-0"
				}, " × ")]),
				G("div", J_, [B(G("input", {
					ref_key: "searchInputRef",
					ref: C,
					"onUpdate:modelValue": t[1] ||= (e) => f.value = e,
					type: "search",
					placeholder: "Search found devices by name, topic, model, or area...",
					"aria-label": "Search Zigbee2MQTT devices",
					class: "w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 pr-7 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
				}, null, 512), [[Y, f.value]]), f.value ? (U(), W("button", {
					key: 0,
					type: "button",
					onClick: t[2] ||= (e) => f.value = "",
					"aria-label": "Clear device search",
					class: "absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 text-xs cursor-pointer"
				}, " × ")) : q("", !0)]),
				G("div", Y_, [G("button", {
					type: "button",
					onClick: t[3] ||= (e) => p.value = null,
					class: P(["px-2 py-0.5 rounded-md whitespace-nowrap transition cursor-pointer font-medium", p.value === null ? "bg-emerald-600 text-white" : "bg-slate-950 text-slate-400 hover:text-slate-200"])
				}, " All Areas ", 2), (U(!0), W(H, null, V(T.value, (e) => (U(), W("button", {
					key: e.area_id,
					type: "button",
					onClick: (t) => p.value = e.area_id,
					class: P(["px-2 py-0.5 rounded-md whitespace-nowrap transition cursor-pointer font-medium", p.value === e.area_id ? "bg-emerald-600 text-white" : "bg-slate-950 text-slate-400 hover:text-slate-200"])
				}, F(e.name), 11, X_))), 128))]),
				G("div", Z_, [O.value.length === 0 ? (U(), W("div", Q_, " No Zigbee2MQTT devices match \"" + F(f.value || te.value) + "\". ", 1)) : q("", !0), (U(!0), W(H, null, V(O.value, (e) => (U(), W("button", {
					key: e.topic,
					type: "button",
					disabled: D.value.has(e.topic),
					onClick: (t) => re(e),
					class: P(["w-full text-left border rounded-lg p-2 transition flex items-center justify-between gap-2 group", D.value.has(e.topic) ? "bg-slate-950/40 border-slate-800/60 opacity-60 cursor-default" : "bg-slate-950/70 hover:bg-slate-800 border-slate-800/80 hover:border-emerald-500/50 cursor-pointer"])
				}, [G("div", ev, [G("div", tv, F(e.name), 1), G("div", nv, F(e.topic), 1)]), G("div", rv, [
					e.area_name ? (U(), W("span", iv, F(e.area_name), 1)) : q("", !0),
					e.model ? (U(), W("span", av, F(e.model), 1)) : q("", !0),
					G("span", ov, F(n[e.recommended_profile]), 1),
					D.value.has(e.topic) ? (U(), W("span", sv, " Added ")) : q("", !0)
				])], 10, $_))), 128))]),
				G("div", cv, [
					t[20] ||= G("label", { class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider" }, " Add Manual MQTT Topic ", -1),
					B(G("input", {
						"onUpdate:modelValue": t[4] ||= (e) => m.value = e,
						onKeydown: gc(mc(M, ["prevent"]), ["enter"]),
						type: "text",
						placeholder: "zigbee2mqtt/hallway_switch",
						class: "w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500"
					}, null, 40, lv), [[Y, m.value]]),
					G("div", uv, [B(G("select", {
						"onUpdate:modelValue": t[5] ||= (e) => h.value = e,
						"aria-label": "Manual switch profile",
						class: "flex-1 min-w-0 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
					}, [(U(), W(H, null, V(r, (e) => G("option", {
						key: e.value,
						value: e.value
					}, F(e.label), 9, dv)), 64))], 512), [[cc, h.value]]), G("button", {
						type: "button",
						onClick: M,
						disabled: !A.value,
						class: "shrink-0 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-slate-200 text-xs font-medium transition cursor-pointer"
					}, " Add ", 8, fv)]),
					k.value ? (U(), W("p", pv, F(k.value), 1)) : q("", !0)
				])
			], 512)) : q("", !0)])]),
			G("div", mv, [u.value.length === 0 ? (U(), W("div", hv, " No Zigbee2MQTT switches bound to this room yet. Click \"+ Add Z2M Switch\" to bind a wall switch or remote. ")) : q("", !0), (U(!0), W(H, null, V(u.value, (e, r) => (U(), W("div", {
				key: e.topic,
				class: "max-w-full"
			}, [G("div", { class: P(["group text-xs bg-slate-950 border text-slate-300 pl-2.5 pr-1.5 py-1 rounded-lg flex flex-wrap items-center gap-x-2 gap-y-1 max-w-full transition shadow-sm", g.value === r ? "border-emerald-500" : "border-slate-800 hover:border-slate-700"]) }, [
				t[23] ||= G("span", { class: "w-2 h-2 rounded-full bg-emerald-400 shrink-0" }, null, -1),
				G("button", {
					type: "button",
					onClick: mc((e) => ie(r), ["stop"]),
					class: "flex flex-col text-left cursor-pointer min-w-0 max-w-full"
				}, [G("span", _v, F(ge(e)), 1), G("span", vv, F(e.topic), 1)], 8, gv),
				G("span", yv, F(n[e.profile]), 1),
				e.companion_programs && e.companion_programs.length > 0 ? (U(), W("span", {
					key: 0,
					class: "text-[10px] bg-indigo-950/70 border border-indigo-800/80 text-indigo-300 px-1.5 py-0.5 rounded font-mono shrink-0",
					title: `Companions: ${e.companion_programs.join(", ")}`
				}, " +" + F(e.companion_programs.length) + " room" + F(e.companion_programs.length === 1 ? "" : "s"), 9, bv)) : q("", !0),
				G("div", xv, [G("button", {
					type: "button",
					onClick: mc((e) => ie(r), ["stop"]),
					class: "text-slate-500 hover:text-emerald-300 p-0.5 rounded hover:bg-slate-800 transition cursor-pointer",
					title: `Configure ${e.topic}`
				}, [...t[21] ||= [G("svg", {
					class: "w-3.5 h-3.5",
					viewBox: "0 0 20 20",
					fill: "currentColor"
				}, [G("path", {
					"fill-rule": "evenodd",
					d: "M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z",
					"clip-rule": "evenodd"
				})], -1)]], 8, Sv), G("button", {
					type: "button",
					onClick: mc((e) => N(r), ["stop"]),
					class: "text-slate-500 hover:text-rose-400 p-0.5 rounded transition cursor-pointer hover:bg-rose-950/40",
					title: `Remove ${e.topic} from room`
				}, [...t[22] ||= [G("svg", {
					class: "w-3.5 h-3.5",
					viewBox: "0 0 20 20",
					fill: "currentColor"
				}, [G("path", {
					"fill-rule": "evenodd",
					d: "M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",
					"clip-rule": "evenodd"
				})], -1)]], 8, Cv)])
			], 2)]))), 128))]),
			_.value && g.value !== null ? (U(), W("div", {
				key: 0,
				ref_key: "editorRef",
				ref: w,
				onClick: t[16] ||= mc(() => {}, ["stop"]),
				class: "w-full bg-slate-950/90 border border-emerald-700/60 rounded-xl shadow-xl p-3.5 sm:p-4 flex flex-col gap-3.5 min-w-0"
			}, [
				G("div", wv, [G("div", Tv, [G("div", Ev, F(ge(_.value)), 1), G("div", Dv, F(_.value.topic), 1)]), G("button", {
					type: "button",
					onClick: t[6] ||= (e) => g.value = null,
					class: "text-slate-400 hover:text-slate-200 text-sm cursor-pointer shrink-0"
				}, " × ")]),
				G("div", Ov, [
					t[25] ||= G("label", { class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider" }, " Device Profile ", -1),
					G("select", {
						value: _.value.profile,
						onChange: t[7] ||= (e) => ae(g.value, { profile: e.target.value }),
						class: "w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
					}, [(U(), W(H, null, V(r, (e) => G("option", {
						key: e.value,
						value: e.value
					}, F(e.label), 9, Av)), 64))], 40, kv),
					G("div", jv, [t[24] ||= G("span", { class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider" }, " Active Button Mappings ", -1), he(_.value).length === 0 ? (U(), W("div", Mv, " No mappings configured yet. Add custom action overrides below. ")) : (U(), W("div", Nv, [(U(!0), W(H, null, V(he(_.value), ([e, t]) => (U(), W("span", {
						key: e,
						class: "text-[10px] font-mono bg-slate-950 border border-slate-800 text-slate-300 px-1.5 py-0.5 rounded break-all"
					}, [K(F(e) + " → ", 1), G("span", Pv, F(t), 1)]))), 128))]))])
				]),
				G("div", Fv, [
					G("div", Iv, [G("label", {
						for: `step-${g.value}`,
						class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider"
					}, " Click Step (%) ", 8, Lv), G("input", {
						id: `step-${g.value}`,
						type: "number",
						min: "1",
						max: "50",
						value: _.value.step ?? 10,
						onInput: t[8] ||= (e) => oe(g.value, "step", e.target.value, 1, 50),
						class: "w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs font-mono text-slate-100 focus:outline-none focus:border-emerald-500"
					}, null, 40, Rv)]),
					G("div", zv, [G("label", {
						for: `hold-rate-${g.value}`,
						class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider"
					}, " Hold Speed (%/s) ", 8, Bv), G("input", {
						id: `hold-rate-${g.value}`,
						type: "number",
						min: "5",
						max: "50",
						value: _.value.hold_rate ?? 20,
						onInput: t[9] ||= (e) => oe(g.value, "hold_rate", e.target.value, 5, 50),
						class: "w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs font-mono text-slate-100 focus:outline-none focus:border-emerald-500"
					}, null, 40, Vv)]),
					G("div", Hv, [G("label", {
						for: `min-hold-${g.value}`,
						class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider"
					}, " Hold Dim Floor (%) ", 8, Uv), G("input", {
						id: `min-hold-${g.value}`,
						type: "number",
						min: "0",
						max: "20",
						value: _.value.min_hold_brightness ?? 1,
						onInput: t[10] ||= (e) => oe(g.value, "min_hold_brightness", e.target.value, 0, 20),
						class: "w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs font-mono text-slate-100 focus:outline-none focus:border-emerald-500"
					}, null, 40, Wv)])
				]),
				t[31] ||= G("p", { class: "text-[10px] text-slate-400 -mt-2" }, [
					K(" Hold Dim Floor: "),
					G("code", { class: "text-slate-300" }, "0%"),
					K(" turns lights off when dimmed all the way down; "),
					G("code", { class: "text-slate-300" }, "1–20%"),
					K(" clamps at the lowest dim level. ")
				], -1),
				G("div", Gv, [t[26] ||= G("label", { class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider" }, " Companion Rooms (Optional) ", -1), E.value.length === 0 ? (U(), W("div", Kv, " Add another room to enable companion-room long-press controls. ")) : (U(), W("div", qv, [(U(!0), W(H, null, V(E.value, (e) => (U(), W("button", {
					key: e,
					type: "button",
					onClick: (t) => ce(g.value, e),
					class: P(["text-[11px] px-2 py-0.5 rounded-full border transition cursor-pointer font-mono", se(_.value, e) ? "bg-indigo-600 border-indigo-500 text-white" : "bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200"])
				}, F(e), 11, Jv))), 128))]))]),
				G("div", Yv, [G("button", {
					type: "button",
					onClick: t[11] ||= (e) => v.value = !v.value,
					class: "flex items-center justify-between text-[11px] font-semibold text-slate-300 hover:text-white cursor-pointer"
				}, [G("span", null, [t[27] ||= K(" Custom Action Overrides ", -1), _.value.actions && Object.keys(_.value.actions).length > 0 ? (U(), W("span", Xv, " (" + F(Object.keys(_.value.actions).length) + ") ", 1)) : q("", !0)]), G("span", Zv, F(v.value ? "▲" : "▼"), 1)]), v.value ? (U(), W("div", Qv, [
					ue(_.value).length > 0 ? (U(), W("div", $v, [G("span", ey, " Supported Actions for " + F(n[_.value.profile]), 1), G("div", ty, [(U(!0), W(H, null, V(ue(_.value), ([e, t]) => (U(), W("div", {
						key: e,
						class: P(["flex flex-wrap sm:flex-nowrap items-center gap-1.5 min-w-0 bg-slate-900/60 border rounded-lg px-2 py-1", fe(_.value, e) ? "border-emerald-700/80" : "border-slate-800"])
					}, [G("div", ny, [G("span", ry, F(e), 1), fe(_.value, e) ? (U(), W("span", iy, " override ")) : q("", !0)]), G("div", ay, [G("select", {
						"aria-label": `Operation for ${e}`,
						value: _.value.actions?.[e] ?? t,
						onChange: (t) => le(g.value, e, t.target.value),
						class: "min-w-0 max-w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-[11px] font-mono text-slate-200 focus:outline-none focus:border-emerald-500"
					}, [(U(), W(H, null, V(i, (e) => G("option", {
						key: e,
						value: e
					}, F(e) + F(e === t ? " (default)" : ""), 9, sy)), 64))], 40, oy), fe(_.value, e) ? (U(), W("button", {
						key: 0,
						type: "button",
						onClick: (t) => me(g.value, e),
						class: "text-slate-400 hover:text-amber-300 px-1 text-xs cursor-pointer shrink-0",
						title: `Reset ${e} to default (${t})`
					}, " ↺ ", 8, cy)) : q("", !0)])], 2))), 128))])])) : q("", !0),
					de(_.value).length > 0 ? (U(), W("div", ly, [t[29] ||= G("span", { class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider" }, " Additional Custom Actions ", -1), (U(!0), W(H, null, V(de(_.value), ([e, n]) => (U(), W("div", {
						key: e,
						class: "flex flex-wrap sm:flex-nowrap items-center gap-1.5 min-w-0 bg-slate-900/60 border border-indigo-800/70 rounded-lg px-2 py-1"
					}, [G("div", uy, [G("span", dy, F(e), 1), t[28] ||= G("span", { class: "text-[9px] bg-indigo-950/80 border border-indigo-800 text-indigo-300 px-1 py-0.2 rounded shrink-0" }, " custom ", -1)]), G("div", fy, [G("select", {
						"aria-label": `Operation for ${e}`,
						value: n,
						onChange: (t) => le(g.value, e, t.target.value),
						class: "min-w-0 max-w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-[11px] font-mono text-slate-200 focus:outline-none focus:border-emerald-500"
					}, [(U(), W(H, null, V(i, (e) => G("option", {
						key: e,
						value: e
					}, F(e), 9, my)), 64))], 40, py), G("button", {
						type: "button",
						onClick: (t) => me(g.value, e),
						class: "text-slate-500 hover:text-rose-400 px-1 text-xs cursor-pointer shrink-0",
						title: `Remove override ${e}`
					}, " × ", 8, hy)])]))), 128))])) : q("", !0),
					G("div", gy, [t[30] ||= G("label", { class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider" }, " Add Custom Action ", -1), G("div", _y, [
						B(G("input", {
							"onUpdate:modelValue": t[12] ||= (e) => y.value = e,
							onKeydown: t[13] ||= gc(mc((e) => pe(g.value), ["prevent"]), ["enter"]),
							type: "text",
							list: `z2m-action-suggestions-${g.value}`,
							"aria-label": "Custom Z2M action token",
							placeholder: "arrow_right_hold",
							class: "flex-1 min-w-[120px] bg-slate-900 border border-slate-700 rounded px-2 py-1 text-[11px] font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500"
						}, null, 40, vy), [[Y, y.value]]),
						G("datalist", { id: `z2m-action-suggestions-${g.value}` }, [(U(!0), W(H, null, V(cn(o), (e) => (U(), W("option", {
							key: e,
							value: e
						}, null, 8, by))), 128))], 8, yy),
						G("div", xy, [B(G("select", {
							"onUpdate:modelValue": t[14] ||= (e) => b.value = e,
							"aria-label": "Override operation",
							class: "flex-1 min-w-0 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-[11px] font-mono text-slate-200"
						}, [(U(), W(H, null, V(i, (e) => G("option", {
							key: e,
							value: e
						}, F(e), 9, Sy)), 64))], 512), [[cc, b.value]]), G("button", {
							type: "button",
							onClick: t[15] ||= (e) => pe(g.value),
							disabled: !y.value.trim(),
							class: "shrink-0 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 text-[11px] font-semibold cursor-pointer"
						}, " + ", 8, Cy)])
					])])
				])) : q("", !0)])
			], 512)) : q("", !0)
		]));
	}
}), Ty = {
	key: 0,
	class: "border-b border-slate-800 pb-4 mb-4 flex flex-col gap-3"
}, Ey = { class: "flex items-center justify-between flex-wrap gap-2" }, Dy = { class: "flex items-center gap-3" }, Oy = { class: "flex items-center gap-2" }, ky = { class: "text-base font-bold text-slate-100" }, Ay = {
	key: 0,
	class: "text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full border border-slate-700"
}, jy = { class: "text-[11px] font-mono text-slate-400" }, My = { class: "flex items-center gap-2" }, Ny = { class: "bg-slate-950/80 border border-slate-800 rounded-lg p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3" }, Py = { class: "flex items-center gap-2 flex-wrap flex-1" }, Fy = ["value"], Iy = ["value"], Ly = {
	key: 0,
	class: "shrink-0"
}, Ry = {
	key: 0,
	class: "bg-amber-950/30 border border-amber-800/60 rounded-lg px-3 py-2 text-xs flex items-center gap-2 text-amber-200"
}, zy = { class: "flex-1" }, By = { class: "underline" }, Vy = {
	key: 1,
	class: "border-b border-slate-800 pb-4 mb-4 flex items-center justify-between flex-wrap gap-4"
}, Hy = { class: "text-base sm:text-lg font-bold text-slate-100 flex items-center gap-2" }, Uy = { class: "text-xs bg-amber-950 text-amber-300 border border-amber-800 px-2 py-0.5 rounded-full font-mono font-semibold" }, Wy = { class: "flex flex-col gap-4" }, Gy = { class: "flex items-center justify-between flex-wrap gap-2 bg-slate-950/60 border border-slate-800 p-1.5 rounded-xl" }, Ky = { class: "flex items-center gap-1.5 overflow-x-auto max-w-full pb-0.5" }, qy = ["onClick"], Jy = {
	key: 0,
	class: "flex items-center gap-2 shrink-0"
}, Yy = {
	key: 0,
	class: "flex flex-col gap-4"
}, Xy = { class: "bg-slate-950/70 border border-slate-800 rounded-lg p-3.5 flex flex-col gap-3" }, Zy = { class: "flex items-start justify-between flex-wrap gap-2" }, Qy = { class: "flex items-center gap-2" }, $y = { class: "text-sm font-bold text-amber-300 font-mono" }, eb = { class: "text-[11px] text-slate-400 mt-0.5" }, tb = { class: "font-mono text-slate-300" }, nb = { class: "text-slate-300 font-medium" }, rb = { class: "relative" }, ib = {
	key: 0,
	class: "absolute right-0 mt-2 w-72 sm:w-80 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-30 p-3 flex flex-col gap-2.5"
}, ab = { class: "flex items-center justify-between border-b border-slate-800 pb-1.5" }, ob = { class: "text-xs font-bold text-slate-200" }, sb = { class: "max-h-48 overflow-y-auto flex flex-col gap-1 pr-1" }, cb = ["onClick"], lb = { class: "truncate" }, ub = { class: "text-slate-200 font-medium group-hover:text-amber-300 truncate" }, db = { class: "text-[10px] text-slate-500 font-mono truncate" }, fb = {
	key: 0,
	class: "text-center py-3 text-xs text-slate-500"
}, pb = { class: "flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-800/60" }, mb = { class: "text-[11px] font-semibold text-slate-400" }, hb = {
	key: 0,
	class: "text-xs text-slate-500 italic"
}, gb = { class: "text-[11px] font-sans font-medium text-slate-200" }, _b = { class: "text-[9px] text-slate-500" }, vb = ["onClick"], yb = { class: "relative select-none bg-slate-950/90 border border-slate-800 rounded-xl p-3 flex flex-col gap-2" }, bb = ["viewBox"], xb = {
	stroke: "rgba(255, 255, 255, 0.08)",
	"stroke-dasharray": "3 3"
}, Sb = [
	"y1",
	"x2",
	"y2"
], Cb = [
	"x1",
	"x2",
	"y2"
], wb = {
	"font-size": "11",
	fill: "rgba(255, 255, 255, 0.45)",
	"font-family": "monospace"
}, Tb = ["x", "y"], Eb = ["x", "y"], Db = ["x", "y"], Ob = ["d"], kb = ["d"], Ab = { key: 0 }, jb = [
	"x1",
	"x2",
	"y2"
], Mb = ["cx", "cy"], Nb = [
	"cx",
	"cy",
	"r",
	"stroke-width",
	"onMouseenter",
	"onMousedown",
	"onDblclick"
], Pb = { class: "flex flex-wrap items-center gap-2 bg-slate-950/60 border border-slate-800 p-2.5 rounded-lg" }, Fb = ["onUpdate:modelValue"], Ib = ["onUpdate:modelValue"], Lb = ["onClick"], Rb = { class: "bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 flex flex-col gap-3" }, zb = { class: "flex items-center justify-between flex-wrap gap-2" }, Bb = { class: "grid grid-cols-1 md:grid-cols-3 gap-3 items-center bg-slate-900/60 border border-slate-800/80 rounded-lg p-3" }, Vb = { class: "md:col-span-2 flex flex-col gap-1.5" }, Hb = { class: "flex justify-between items-center text-xs" }, Ub = { class: "font-mono font-bold text-sky-400" }, Wb = { class: "flex items-center gap-3 bg-slate-950 border border-slate-800 rounded-lg p-2.5" }, Gb = { class: "flex flex-col" }, Kb = { class: "text-sm font-bold text-amber-300 font-mono" }, qb = { class: "text-[10px] text-slate-500" }, Jb = 24, Yb = 18, Xb = 1800, Zb = 5e3, Qb = /* @__PURE__ */ Jr({
	__name: "DimToWarmManager",
	props: {
		curves: {},
		programs: {},
		focusLightId: { default: null },
		mode: { default: "page" },
		liveMode: { default: "off" }
	},
	emits: [
		"update:curves",
		"close",
		"openFullView",
		"toggleLiveDtw"
	],
	setup(e, { emit: t }) {
		let n = e, r = J(() => Object.keys(n.curves)), i = J(() => n.focusLightId && Object.values(n.curves).find((e) => e.lights.includes(n.focusLightId)) || null), a = J(() => n.focusLightId ? Pc.getLight(n.focusLightId) : null), o = /* @__PURE__ */ R("");
		Lr(() => n.focusLightId, (e) => {
			if (e) {
				let t = Object.values(n.curves).find((t) => t.lights.includes(e));
				if (t) {
					o.value = t.name;
					return;
				}
			}
			o.value && n.curves[o.value] || (o.value = r.value[0] || "");
		}, { immediate: !0 }), Lr(r, (e) => {
			e.includes(o.value) || (o.value = e[0] || "");
		}, { immediate: !0 });
		let s = J(() => o.value && n.curves[o.value] || null), c = J(() => s.value ? u(s.value) : {
			totalLights: 0,
			rooms: []
		}), l = J(() => i.value ? u(i.value) : null);
		function u(e) {
			let t = /* @__PURE__ */ new Set();
			for (let r of e.lights) for (let e of n.programs) e.lights.includes(r) && t.add(e.name);
			return {
				totalLights: e.lights.length,
				rooms: Array.from(t)
			};
		}
		let d = /* @__PURE__ */ R(50), f = J(() => s.value ? Gc(s.value.points, d.value) : 2700), p = J(() => el(f.value, d.value > 0 ? 1 : .3));
		Lr([
			d,
			f,
			() => n.liveMode
		], () => {
			if (n.liveMode === "dim_to_warm" && s.value && s.value.lights.length > 0) {
				let e = s.value.lights.map((e) => ({
					entityId: e,
					brightnessPct: d.value,
					kelvin: f.value
				}));
				Qc.syncFixtures(e);
			}
		});
		let m = /* @__PURE__ */ R(800), h = /* @__PURE__ */ R(256), g = /* @__PURE__ */ R(null), _ = /* @__PURE__ */ R(null), v = /* @__PURE__ */ R(null), y = null;
		function b() {
			if (!g.value) return;
			let e = g.value.getBoundingClientRect();
			e.width > 0 && e.height > 0 && (m.value = Math.round(e.width), h.value = Math.round(e.height));
		}
		ui(() => {
			b(), typeof ResizeObserver < "u" && (y = new ResizeObserver(() => b()), g.value && y.observe(g.value));
		}), mi(() => {
			y && y.disconnect(), window.removeEventListener("mousemove", A), window.removeEventListener("mouseup", j);
		});
		function x(e) {
			return Jb + e / 100 * (m.value - 48);
		}
		function S(e) {
			return h.value - Yb - e / 100 * (h.value - 36);
		}
		function C(e) {
			return S(Math.max(0, Math.min(100, (e - Xb) / 3200 * 100)));
		}
		function w(e) {
			let t = (e - Jb) / (m.value - 48);
			return Math.max(0, Math.min(100, Math.round(t * 100)));
		}
		function T(e) {
			let t = (h.value - Yb - e) / (h.value - 36), n = Math.max(0, Math.min(100, t * 100));
			return Math.round(Xb + n / 100 * 3200);
		}
		let ee = J(() => !s.value || !s.value.points.length ? "" : [...s.value.points].sort((e, t) => e[0] - t[0]).reduce((e, t, n) => {
			let r = x(t[0]), i = C(t[1]);
			return n === 0 ? `M ${r},${i}` : `${e} L ${r},${i}`;
		}, "")), te = J(() => {
			let e = ee.value;
			if (!e || !s.value || !s.value.points.length) return "";
			let t = [...s.value.points].sort((e, t) => e[0] - t[0]), n = x(t[0][0]);
			return `${e} L ${x(t[t.length - 1][0])},${h.value - Yb} L ${n},${h.value - Yb} Z`;
		}), E = J(() => !s.value || !s.value.points.length ? Xb : Math.min(...s.value.points.map((e) => e[1]))), D = J(() => !s.value || !s.value.points.length ? Zb : Math.max(...s.value.points.map((e) => e[1])));
		function ne() {
			s.value && s.value.points.sort((e, t) => e[0] - t[0]);
		}
		function O(e, t) {
			t.preventDefault(), _.value = e, s.value && s.value.points[e] && (d.value = s.value.points[e][0]), window.addEventListener("mousemove", A), window.addEventListener("mouseup", j);
		}
		function k(e) {
			if (_.value !== null || !g.value || !s.value) return;
			let t = tl(g.value, e);
			if (t.x >= 14 && t.x <= m.value - Jb + 10 && t.y >= 8 && t.y <= h.value - Yb + 10) {
				let e = w(t.x), n = T(t.y);
				s.value.points.push([e, n]), s.value.points.sort((e, t) => e[0] - t[0]), d.value = e;
				let r = s.value.points.findIndex((t) => t[0] === e && t[1] === n);
				_.value = r >= 0 ? r : null, window.addEventListener("mousemove", A), window.addEventListener("mouseup", j);
			}
		}
		function A(e) {
			if (_.value === null || !g.value || !s.value) return;
			let t = tl(g.value, e), n = w(t.x), r = T(t.y);
			s.value.points[_.value] = [n, r], d.value = n;
		}
		function j() {
			ne(), _.value = null, window.removeEventListener("mousemove", A), window.removeEventListener("mouseup", j);
		}
		function re(e) {
			!s.value || s.value.points.length <= 2 || (s.value.points.splice(e, 1), _.value = null);
		}
		let M = /* @__PURE__ */ R(!1), N = /* @__PURE__ */ R(""), ie = J(() => {
			if (!s.value) return [];
			let e = new Set(s.value.lights), t = Pc.getAllLights().filter((t) => !e.has(t.entity_id));
			if (N.value.trim()) {
				let e = N.value.trim().toLowerCase();
				t = t.filter((t) => t.name.toLowerCase().includes(e) || t.entity_id.toLowerCase().includes(e) || t.area_name && t.area_name.toLowerCase().includes(e));
			}
			return t;
		});
		function ae(e) {
			if (s.value) {
				for (let t of Object.values(n.curves)) t.lights = t.lights.filter((t) => t !== e);
				s.value.lights.push(e), M.value = !1;
			}
		}
		function se(e) {
			s.value && (s.value.lights = s.value.lights.filter((t) => t !== e));
		}
		function ce(e) {
			return Pc.getFriendlyName(e);
		}
		function le(e) {
			for (let t of n.programs) if (t.lights.includes(e)) return t.name;
			return "Unassigned";
		}
		function ue(e) {
			let t = n.focusLightId;
			if (t) {
				if (e === "__none__") for (let e of Object.values(n.curves)) e.lights = e.lights.filter((e) => e !== t);
				else if (e === "__new__") {
					let e = prompt("Enter a name for the new Dim-to-Warm curve:", `${t.replace("light.", "")}_dtw`);
					if (!e) return;
					for (let e of Object.values(n.curves)) e.lights = e.lights.filter((e) => e !== t);
					n.curves[e] = {
						name: e,
						lights: [t],
						points: [
							[1, 2e3],
							[40, 2700],
							[100, 4e3]
						]
					}, o.value = e;
				} else {
					for (let e of Object.values(n.curves)) e.lights = e.lights.filter((e) => e !== t);
					n.curves[e] && (n.curves[e].lights.push(t), o.value = e);
				}
			}
		}
		function de() {
			let e = n.focusLightId;
			if (!e || !i.value) return;
			let t = i.value, r = `${t.name}_${e.replace("light.", "")}`, a = prompt("Enter name for the forked curve:", r);
			a && (t.lights = t.lights.filter((t) => t !== e), n.curves[a] = {
				name: a,
				lights: [e],
				points: JSON.parse(JSON.stringify(t.points))
			}, o.value = a);
		}
		function fe() {
			let e = prompt("Enter a unique name for the new global Dim-to-Warm curve:", "warm_glow");
			e && (n.curves[e] ? alert(`A curve named "${e}" already exists.`) : (n.curves[e] = {
				name: e,
				lights: [],
				points: [
					[1, 2e3],
					[40, 2700],
					[100, 4e3]
				]
			}, o.value = e));
		}
		function pe() {
			if (!s.value) return;
			let e = prompt("Enter a name for the cloned curve:", `${s.value.name}_copy`);
			e && (n.curves[e] = {
				name: e,
				lights: [],
				points: JSON.parse(JSON.stringify(s.value.points))
			}, o.value = e);
		}
		function me() {
			if (!s.value) return;
			if (r.value.length <= 1) {
				alert("You must keep at least one Dim-to-Warm curve.");
				return;
			}
			let e = s.value.name;
			s.value.lights.length > 0 && !window.confirm(`"${e}" is currently assigned to ${s.value.lights.length} lights. Are you sure you want to delete it?`) || (delete n.curves[e], o.value = r.value[0] || "");
		}
		return (t, n) => (U(), W("div", { class: P(["bg-slate-900 border rounded-xl shadow-xl flex flex-col transition-all", e.mode === "contextual" ? "border-amber-500/60 shadow-amber-500/10 p-5 max-w-4xl w-full" : "border-slate-800 p-6 w-full"]) }, [e.mode === "contextual" && a.value ? (U(), W("div", Ty, [
			G("div", Ey, [G("div", Dy, [n[9] ||= G("div", { class: "w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-300 text-lg" }, " 💡 ", -1), G("div", null, [G("div", Oy, [G("h2", ky, F(a.value.name), 1), a.value.area_name ? (U(), W("span", Ay, F(a.value.area_name), 1)) : q("", !0)]), G("div", jy, F(a.value.entity_id) + " • Supported: " + F(a.value.min_color_temp_kelvin) + "-" + F(a.value.max_color_temp_kelvin) + "K ", 1)])]), G("div", My, [G("button", {
				onClick: n[0] ||= (e) => t.$emit("openFullView"),
				class: "text-xs px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition cursor-pointer flex items-center gap-1",
				title: "Open in full-page Global Curves manager"
			}, [...n[10] ||= [G("span", null, "↗ Full View", -1)]]), G("button", {
				onClick: n[1] ||= (e) => t.$emit("close"),
				class: "text-slate-400 hover:text-slate-200 text-xl px-2 py-0.5 rounded hover:bg-slate-800 transition cursor-pointer",
				title: "Close"
			}, " × ")])]),
			G("div", Ny, [G("div", Py, [n[13] ||= G("span", { class: "text-xs font-semibold text-slate-300 whitespace-nowrap" }, "Assigned Hardware Curve:", -1), G("select", {
				value: i.value?.name || "__none__",
				onChange: n[2] ||= (e) => ue(e.target.value),
				class: "bg-slate-900 border border-slate-700 text-amber-300 font-medium rounded-lg px-2.5 py-1 text-xs focus:border-amber-500 focus:outline-none cursor-pointer"
			}, [
				n[11] ||= G("option", { value: "__none__" }, "None (Fixed / Room Schedule Kelvin)", -1),
				(U(!0), W(H, null, V(r.value, (t) => (U(), W("option", {
					key: t,
					value: t
				}, F(t) + " (" + F((e.curves[t]?.lights || []).length) + " lights) ", 9, Iy))), 128)),
				n[12] ||= G("option", { value: "__new__" }, "+ Create New Curve for this light...", -1)
			], 40, Fy)]), i.value && i.value.lights.length > 1 ? (U(), W("div", Ly, [G("button", {
				onClick: de,
				class: "text-xs px-2.5 py-1 rounded-lg bg-amber-950/80 hover:bg-amber-900 border border-amber-700/80 text-amber-300 font-medium transition cursor-pointer flex items-center gap-1",
				title: "Create an isolated copy of this curve so edits do not affect other lights"
			}, [...n[14] ||= [G("span", null, "🍴 Fork / Clone Curve for this light", -1)]])])) : q("", !0)]),
			l.value && l.value.totalLights > 1 ? (U(), W("div", Ry, [n[21] ||= G("span", { class: "text-base shrink-0" }, "⚠️", -1), G("div", zy, [
				n[15] ||= G("strong", null, "Shared Hardware Profile:", -1),
				n[16] ||= K(" This curve is assigned to ", -1),
				G("strong", null, F(l.value.totalLights) + " fixtures", 1),
				n[17] ||= K(" across ", -1),
				G("span", By, F(l.value.rooms.join(", ") || "multiple rooms"), 1),
				n[18] ||= K(". Edits below apply ", -1),
				n[19] ||= G("strong", null, "globally", -1),
				n[20] ||= K(" to all of them. Click \"Fork / Clone\" above if you only want to customize this light. ", -1)
			])])) : q("", !0)
		])) : e.mode === "page" ? (U(), W("div", Vy, [G("div", null, [G("h2", Hy, [n[22] ||= G("span", null, "🌡️ Global Dim-to-Warm Curves", -1), G("span", Uy, F(r.value.length) + " Profile" + F(r.value.length === 1 ? "" : "s"), 1)]), n[23] ||= G("p", { class: "text-xs text-slate-400 mt-1" }, " Global hardware profiles mapping fixture brightness (0–100%) to physical color temperature (Kelvin). Shared across all rooms with the same fixture or bulb model. ", -1)]), G("div", { class: "flex items-center gap-2" }, [G("button", {
			onClick: fe,
			class: "text-xs px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-semibold transition cursor-pointer flex items-center gap-1.5 shadow-sm shadow-amber-600/20"
		}, [...n[24] ||= [G("span", null, "+ New Global Curve", -1)]])])])) : q("", !0), G("div", Wy, [G("div", Gy, [G("div", Ky, [(U(!0), W(H, null, V(r.value, (t) => (U(), W("button", {
			key: t,
			onClick: (e) => o.value = t,
			class: P(["text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-2 whitespace-nowrap", o.value === t ? "bg-amber-600 text-white shadow-sm" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"])
		}, [G("span", null, "🌡️ " + F(t), 1), G("span", { class: P(["text-[10px] px-1.5 py-0.2 rounded-full font-mono", o.value === t ? "bg-amber-800 text-amber-100" : "bg-slate-900 text-slate-400"]) }, F((e.curves[t]?.lights || []).length), 3)], 10, qy))), 128))]), e.mode === "page" ? (U(), W("div", Jy, [s.value ? (U(), W("button", {
			key: 0,
			onClick: pe,
			class: "text-xs text-slate-400 hover:text-slate-200 px-2.5 py-1 rounded-lg hover:bg-slate-800 transition cursor-pointer",
			title: "Duplicate this curve"
		}, " Duplicate ")) : q("", !0), s.value && r.value.length > 1 ? (U(), W("button", {
			key: 1,
			onClick: me,
			class: "text-xs text-rose-400 hover:text-rose-300 px-2 py-1 rounded-lg hover:bg-rose-950/40 transition cursor-pointer",
			title: "Delete this curve"
		}, " Delete ")) : q("", !0)])) : q("", !0)]), s.value ? (U(), W("div", Yy, [
			G("div", Xy, [G("div", Zy, [G("div", null, [G("div", Qy, [n[25] ||= G("span", { class: "text-xs font-bold text-slate-200 uppercase tracking-wider" }, "Active Curve:", -1), G("span", $y, F(s.value.name), 1)]), G("div", eb, [
				n[26] ||= K(" Range: ", -1),
				G("span", tb, F(E.value) + "K → " + F(D.value) + "K ", 1),
				n[27] ||= K(" • Used in: ", -1),
				G("span", nb, F(c.value.rooms.length > 0 ? c.value.rooms.join(", ") : "No rooms"), 1)
			])]), G("div", rb, [G("button", {
				onClick: n[3] ||= (e) => M.value = !M.value,
				class: "text-xs px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition cursor-pointer flex items-center gap-1.5"
			}, [...n[28] ||= [G("span", null, "+ Assign Fixtures", -1), G("span", { class: "text-[10px] opacity-70" }, "▾", -1)]]), M.value ? (U(), W("div", ib, [
				G("div", ab, [G("span", ob, "Assign Fixtures to " + F(s.value.name), 1), G("button", {
					onClick: n[4] ||= (e) => M.value = !1,
					class: "text-slate-400 hover:text-white"
				}, "×")]),
				B(G("input", {
					"onUpdate:modelValue": n[5] ||= (e) => N.value = e,
					type: "text",
					placeholder: "Filter lights by name or area...",
					class: "bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
				}, null, 512), [[Y, N.value]]),
				G("div", sb, [(U(!0), W(H, null, V(ie.value, (e) => (U(), W("button", {
					key: e.entity_id,
					onClick: (t) => ae(e.entity_id),
					class: "text-left bg-slate-950/60 hover:bg-slate-800 p-2 rounded-lg border border-slate-800/80 transition flex items-center justify-between text-xs cursor-pointer group"
				}, [G("div", lb, [G("div", ub, F(e.name), 1), G("div", db, F(e.entity_id), 1)]), n[29] ||= G("span", { class: "text-amber-400 font-bold text-xs shrink-0 ml-2" }, "+ Add", -1)], 8, cb))), 128)), ie.value.length === 0 ? (U(), W("div", fb, " No unassigned lights found. ")) : q("", !0)])
			])) : q("", !0)])]), G("div", pb, [
				G("span", mb, "Assigned Fixtures (" + F(s.value.lights.length) + "):", 1),
				s.value.lights.length === 0 ? (U(), W("div", hb, " No fixtures assigned to this curve yet. Click \"+ Assign Fixtures\" above. ")) : q("", !0),
				(U(!0), W(H, null, V(s.value.lights, (e) => (U(), W("div", {
					key: e,
					class: "group text-xs bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 pl-2 pr-1 py-0.5 rounded-md font-mono flex items-center gap-1.5 shadow-sm"
				}, [
					n[30] ||= G("span", { class: "w-1.5 h-1.5 rounded-full bg-amber-400" }, null, -1),
					G("span", gb, F(ce(e)), 1),
					G("span", _b, "(" + F(le(e)) + ")", 1),
					G("button", {
						onClick: (t) => se(e),
						class: "text-slate-500 hover:text-rose-400 ml-0.5 p-0.5 rounded cursor-pointer transition",
						title: "Unassign light from curve"
					}, " × ", 8, vb)
				]))), 128))
			])]),
			G("div", yb, [
				n[32] ||= G("div", { class: "flex items-center justify-between text-xs text-slate-400 px-1" }, [G("span", { class: "font-medium text-slate-300" }, "Curve Graph: Fixture Brightness → Color Temperature"), G("span", { class: "text-[11px] text-slate-500" }, "Click canvas to add point. Drag points to adjust. Double-click to remove.")], -1),
				(U(), W("svg", {
					ref_key: "svgRef",
					ref: g,
					viewBox: `0 0 ${m.value} ${h.value}`,
					class: "w-full h-64 cursor-crosshair overflow-visible block touch-none select-none rounded-lg bg-slate-950",
					onMousedown: k
				}, [
					n[31] ||= G("defs", null, [G("linearGradient", {
						id: "dtwCurveGradient",
						x1: "0%",
						y1: "0%",
						x2: "0%",
						y2: "100%"
					}, [G("stop", {
						offset: "0%",
						"stop-color": "#f59e0b",
						"stop-opacity": "0.3"
					}), G("stop", {
						offset: "100%",
						"stop-color": "#f59e0b",
						"stop-opacity": "0.0"
					})])], -1),
					G("g", xb, [(U(), W(H, null, V([
						0,
						25,
						50,
						75,
						100
					], (e) => G("line", {
						key: "h" + e,
						x1: Jb,
						y1: S(e),
						x2: m.value - Jb,
						y2: S(e)
					}, null, 8, Sb)), 64)), (U(), W(H, null, V([
						0,
						25,
						50,
						75,
						100
					], (e) => G("line", {
						key: "v" + e,
						x1: x(e),
						y1: Yb,
						x2: x(e),
						y2: h.value - Yb
					}, null, 8, Cb)), 64))]),
					G("g", wb, [
						G("text", {
							x: 30,
							y: S(100) + 12
						}, F(Zb) + "K", 8, Tb),
						G("text", {
							x: 30,
							y: S(50) - 4
						}, F(3400) + "K", 9, Eb),
						G("text", {
							x: 30,
							y: S(0) - 4
						}, F(Xb) + "K", 8, Db)
					]),
					G("path", {
						d: te.value,
						fill: "url(#dtwCurveGradient)"
					}, null, 8, Ob),
					G("path", {
						d: ee.value,
						fill: "none",
						stroke: "#f59e0b",
						"stroke-width": "3"
					}, null, 8, kb),
					d.value === null ? q("", !0) : (U(), W("g", Ab, [G("line", {
						x1: x(d.value),
						y1: Yb,
						x2: x(d.value),
						y2: h.value - Yb,
						stroke: "#38bdf8",
						"stroke-width": "1.5",
						"stroke-dasharray": "4 2"
					}, null, 8, jb), G("circle", {
						cx: x(d.value),
						cy: C(f.value),
						r: "6",
						fill: "#38bdf8",
						stroke: "#ffffff",
						"stroke-width": "2"
					}, null, 8, Mb)])),
					(U(!0), W(H, null, V(s.value.points, (e, t) => (U(), W("g", { key: t }, [G("circle", {
						cx: x(e[0]),
						"\\n": "",
						cy: C(e[1]),
						r: v.value === t || _.value === t ? 8 : 6,
						fill: "#f59e0b",
						stroke: "#ffffff",
						"stroke-width": _.value === t || v.value === t ? 3 : 2,
						class: "cursor-grab active:cursor-grabbing",
						onMouseenter: (e) => v.value = t,
						onMouseleave: n[6] ||= (e) => v.value = null,
						onMousedown: mc((e) => O(t, e), ["stop"]),
						onDblclick: mc((e) => re(t), ["stop"])
					}, null, 40, Nb)]))), 128))
				], 40, bb)),
				n[33] ||= G("div", { class: "flex justify-between text-[11px] text-slate-400 font-mono px-2" }, [
					G("span", null, "0% Fixture Brightness"),
					G("span", null, "Dim-to-Warm Ramp"),
					G("span", null, "100% Brightness")
				], -1)
			]),
			G("div", Pb, [n[37] ||= G("span", { class: "text-xs font-semibold text-slate-400" }, "Control Points:", -1), (U(!0), W(H, null, V(s.value.points, (e, t) => (U(), W("div", {
				key: t,
				class: "flex items-center gap-1 bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs font-mono"
			}, [
				n[34] ||= G("span", { class: "text-slate-500" }, "Bri:", -1),
				B(G("input", {
					type: "number",
					min: "0",
					max: "100",
					"onUpdate:modelValue": (t) => e[0] = t,
					onChange: ne,
					class: "w-11 bg-slate-950 border border-slate-700 text-center rounded px-0.5 py-0.5 text-xs text-amber-300 font-semibold"
				}, null, 40, Fb), [[
					Y,
					e[0],
					void 0,
					{ number: !0 }
				]]),
				n[35] ||= G("span", { class: "text-slate-400" }, "%", -1),
				n[36] ||= G("span", { class: "text-slate-500 ml-1" }, "K:", -1),
				B(G("input", {
					type: "number",
					min: Xb,
					max: Zb,
					"onUpdate:modelValue": (t) => e[1] = t,
					class: "w-14 bg-slate-950 border border-slate-700 text-center rounded px-0.5 py-0.5 text-xs text-amber-300 font-semibold"
				}, null, 8, Ib), [[
					Y,
					e[1],
					void 0,
					{ number: !0 }
				]]),
				s.value.points.length > 2 ? (U(), W("button", {
					key: 0,
					onClick: (e) => re(t),
					class: "text-rose-400 hover:text-rose-300 ml-1 cursor-pointer font-bold",
					title: "Remove point"
				}, " × ", 8, Lb)) : q("", !0)
			]))), 128))]),
			G("div", Rb, [G("div", zb, [n[38] ||= G("div", { class: "flex items-center gap-2" }, [G("span", { class: "text-xs font-bold text-slate-200 flex items-center gap-1.5" }, [G("span", null, "🔦 Live Fixture Calibration")]), G("span", { class: "text-[11px] text-slate-400" }, " Drive assigned fixtures with a test brightness slider to physically verify warmth. ")], -1), G("button", {
				onClick: n[7] ||= (e) => t.$emit("toggleLiveDtw"),
				class: P(["text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5 border", e.liveMode === "dim_to_warm" ? "bg-amber-600 hover:bg-amber-500 text-white border-amber-400 shadow-md shadow-amber-600/30" : "bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-700"])
			}, [G("span", { class: P(["w-2 h-2 rounded-full", e.liveMode === "dim_to_warm" ? "bg-white animate-ping" : "bg-amber-500"]) }, null, 2), G("span", null, F(e.liveMode === "dim_to_warm" ? "Stop Live Test" : "Start Live Hardware Test"), 1)], 2)]), G("div", Bb, [G("div", Vb, [
				G("div", Hb, [n[39] ||= G("span", { class: "font-semibold text-slate-300" }, "Test Brightness:", -1), G("span", Ub, F(d.value) + "%", 1)]),
				B(G("input", {
					type: "range",
					min: "1",
					max: "100",
					"onUpdate:modelValue": n[8] ||= (e) => d.value = e,
					class: "accent-sky-400 cursor-pointer"
				}, null, 512), [[
					Y,
					d.value,
					void 0,
					{ number: !0 }
				]]),
				n[40] ||= G("div", { class: "flex justify-between text-[10px] text-slate-500 font-mono" }, [
					G("span", null, "1% (Deep Warmth)"),
					G("span", null, "50%"),
					G("span", null, "100% (Full Output)")
				], -1)
			]), G("div", Wb, [G("div", {
				class: "w-10 h-10 rounded-lg border border-white/20 shadow-md shrink-0 transition-colors",
				style: oe({ backgroundColor: p.value })
			}, null, 4), G("div", Gb, [
				n[41] ||= G("span", { class: "text-[10px] text-slate-400 font-mono uppercase" }, "Calculated Kelvin", -1),
				G("span", Kb, F(f.value) + " K", 1),
				G("span", qb, "at " + F(d.value) + "% output", 1)
			])])])])
		])) : q("", !0)])], 2));
	}
}), $b = { class: "min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans overflow-x-clip" }, ex = { class: "border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-40 px-4 sm:px-6 py-3.5 flex items-center justify-between flex-wrap gap-3 sm:gap-4" }, tx = {
	key: 0,
	class: "flex flex-wrap items-center gap-1.5 sm:gap-2 bg-slate-950/80 border border-slate-800 p-1 rounded-xl max-w-full"
}, nx = { class: "flex flex-wrap items-center gap-1" }, rx = ["onClick"], ix = { class: "flex items-center gap-3" }, ax = ["disabled"], ox = { class: "flex items-center gap-1.5 text-xs bg-emerald-950/60 border border-emerald-800/60 text-emerald-300 px-2.5 py-1 rounded-full font-mono" }, sx = {
	key: 1,
	role: "status",
	class: "p-6 text-amber-300"
}, cx = { class: "flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 flex flex-col gap-6 min-w-0" }, lx = {
	key: 0,
	class: "flex flex-col gap-6"
}, ux = {
	key: 1,
	class: "flex flex-col gap-6"
}, dx = { class: "bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row items-stretch md:items-start justify-between gap-6" }, fx = { class: "flex items-center gap-4 flex-wrap shrink-0" }, px = { class: "flex items-center gap-1" }, mx = { class: "flex items-center gap-1" }, hx = { class: "flex-1 min-w-0 w-full flex flex-col gap-4" }, gx = { class: "border-t border-slate-800/80 pt-3" }, _x = { class: "border-t border-slate-900 bg-slate-950 p-6 text-center text-xs text-slate-500" }, vx = /* @__PURE__ */ Jr({
	__name: "App",
	setup(e) {
		let t = Nc.embedded.value;
		t && Pc.clear();
		let n = /* @__PURE__ */ R(t ? {
			programs: [],
			curves: {},
			brightness_curves: {}
		} : JSON.parse(JSON.stringify(kc))), r = /* @__PURE__ */ R("room"), i = /* @__PURE__ */ R(0), a = /* @__PURE__ */ R(null), o = /* @__PURE__ */ R("off"), s = Nc.connected, c = /* @__PURE__ */ R(!t), l = /* @__PURE__ */ R(""), u = !1, d = 0, f = /* @__PURE__ */ R(!1), p = /* @__PURE__ */ R(!1), m = /* @__PURE__ */ R("");
		async function h() {
			if (c.value && s.value) {
				f.value = !0, p.value = !1, m.value = "";
				try {
					await Nc.saveConfig(n.value), p.value = !0, window.setTimeout(() => {
						p.value = !1;
					}, 4e3);
				} catch (e) {
					m.value = e instanceof Error ? e.message : "Unable to apply configuration", window.setTimeout(() => {
						m.value = "";
					}, 6e3);
				} finally {
					f.value = !1;
				}
			}
		}
		async function g() {
			let e = ++d;
			c.value = !1, l.value = "";
			try {
				let [t] = await Promise.all([u ? Promise.resolve(null) : Nc.loadConfig(), Pc.refreshFromHomeAssistant(() => e === d)]);
				if (e !== d || !s.value) return;
				t && (n.value = t), u = !0, c.value = !0;
			} catch (t) {
				if (e !== d) return;
				l.value = t instanceof Error ? t.message : "Unable to load Home Assistant data";
			}
		}
		t && Lr(s, (e) => {
			e ? g() : (d++, c.value = !1, o.value = "off", Qc.stopLiveSession().catch(() => {}));
		}, { immediate: !0 }), mi(() => {
			d++;
		});
		let _ = J(() => Pc.getAllLights()), v = J(() => n.value.programs[i.value] || n.value.programs[0]);
		function y(e) {
			i.value = e, r.value = "room";
		}
		function b(e) {
			a.value = e;
		}
		function x() {
			a.value = null, r.value = "dim_to_warm";
		}
		async function S() {
			(!t || c.value) && (o.value === "room" ? (o.value = "off", await Qc.stopLiveSession()) : (o.value = "room", await Qc.startLiveSession(v.value?.name), k()));
		}
		async function C() {
			(!t || c.value) && (o.value === "dim_to_warm" ? (o.value = "off", await Qc.stopLiveSession()) : (o.value = "dim_to_warm", await Qc.startLiveSession()));
		}
		let w = /* @__PURE__ */ R(840), T = /* @__PURE__ */ R(70), ee = /* @__PURE__ */ R((/* @__PURE__ */ new Date()).toISOString().slice(0, 10)), te = /* @__PURE__ */ R(0), E = /* @__PURE__ */ R(0), D = J(() => v.value ? Bc(v.value.schedule, /* @__PURE__ */ new Date(`${ee.value}T12:00:00`), te.value, E.value) : []), ne = J(() => v.value ? Kc(D.value, w.value) : {
			brightness: 50,
			temp: 2700
		}), O = J(() => ne.value.temp);
		Lr(ne, () => {
			T.value = ne.value.brightness;
		});
		function k() {
			if (o.value !== "room" || !v.value) return;
			let e = v.value.lights.map((e) => {
				let t = qc({
					lightId: e,
					roomBrightness: T.value,
					scheduleTemp: O.value,
					brightnessCurves: n.value.brightness_curves,
					dimToWarmCurves: n.value.curves
				});
				return {
					entityId: e,
					brightnessPct: t.brightness,
					kelvin: t.temp
				};
			});
			Qc.syncFixtures(e);
		}
		Lr([
			w,
			T,
			() => v.value?.lights,
			() => n.value.brightness_curves,
			() => n.value.curves
		], () => {
			o.value === "room" && k();
		}, { deep: !0 });
		function A() {
			let e = prompt("Enter a name for the new room/program:", "bedroom");
			if (!e) return;
			let t = e.toLowerCase().replace(/[^a-z0-9]/g, "_"), a = Pc.getLightsByArea(t), o = a.length > 0 ? a.map((e) => e.entity_id) : [];
			n.value.programs.push({
				name: e,
				lights: o,
				transition_time: 120,
				transition_interval: 60,
				z2m_switches: [],
				schedule: [
					{
						id: "s1",
						time: "07:00",
						brightness: 30,
						temp: 2200
					},
					{
						id: "s2",
						time: "09:00",
						brightness: 100,
						temp: 4e3
					},
					{
						id: "s3",
						time: "21:00",
						brightness: 40,
						temp: 2400
					},
					{
						id: "s4",
						time: "23:00",
						brightness: 10,
						temp: 2e3
					}
				]
			}), i.value = n.value.programs.length - 1, r.value = "room";
		}
		return (e, u) => (U(), W("div", $b, [
			m.value || p.value ? (U(), W("div", {
				key: 0,
				role: "status",
				class: P(["fixed top-20 right-5 z-50 max-w-md rounded-lg border px-4 py-3 text-sm shadow-xl", m.value ? "border-rose-700 bg-rose-950 text-rose-200" : "border-emerald-700 bg-emerald-950 text-emerald-200"])
			}, F(m.value || "Configuration applied to Home Assistant."), 3)) : q("", !0),
			G("header", ex, [
				u[24] ||= ko("<div class=\"flex items-center gap-3\"><div class=\"w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white shadow-md shadow-indigo-500/20\"> 🌅 </div><div><h1 class=\"text-sm font-bold tracking-tight text-white flex items-center gap-2\"> Scheduled Scenes Studio <span class=\"text-[10px] bg-indigo-950 text-indigo-400 border border-indigo-800 px-1.5 py-0.5 rounded-full font-mono font-semibold\"> v0.3.0 </span></h1><p class=\"text-[11px] text-slate-400\"> Graphical Configuration, Circadian Schedules &amp; Global Hardware Curves </p></div></div>", 1),
				!cn(t) || c.value ? (U(), W("div", tx, [
					G("div", nx, [(U(!0), W(H, null, V(n.value.programs, (e, t) => (U(), W("button", {
						key: e.name,
						onClick: (e) => y(t),
						class: P(["text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5", r.value === "room" && i.value === t ? "bg-indigo-600 text-white shadow-sm" : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"])
					}, [u[18] ||= G("span", null, "🛋️", -1), G("span", null, F(e.name), 1)], 10, rx))), 128)), G("button", {
						onClick: A,
						class: "text-xs text-slate-400 hover:text-slate-200 hover:bg-slate-900 px-2.5 py-1.5 rounded-lg transition cursor-pointer",
						title: "Add another room"
					}, " + Add Room ")]),
					u[21] ||= G("div", { class: "hidden sm:block h-4 w-px bg-slate-800 mx-1" }, null, -1),
					G("button", {
						onClick: u[0] ||= (e) => r.value = "dim_to_warm",
						class: P(["text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5 border", r.value === "dim_to_warm" ? "bg-amber-600 text-white border-amber-500 shadow-sm shadow-amber-600/30" : "bg-transparent border-transparent text-amber-400 hover:bg-slate-900 hover:text-amber-300"])
					}, [
						u[19] ||= G("span", null, "🌡️", -1),
						u[20] ||= G("span", null, "Global Dim-to-Warm", -1),
						G("span", { class: P(["text-[10px] px-1.5 py-0.2 rounded-full font-mono font-semibold", r.value === "dim_to_warm" ? "bg-amber-800 text-amber-100" : "bg-amber-950 text-amber-300 border border-amber-800"]) }, F(Object.keys(n.value.curves).length), 3)
					], 2)
				])) : q("", !0),
				G("div", ix, [
					o.value === "off" ? q("", !0) : (U(), W("div", {
						key: 0,
						class: P(["flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-mono border animate-pulse", o.value === "room" ? "bg-rose-950/80 border-rose-700 text-rose-300" : "bg-amber-950/80 border-amber-700 text-amber-300"])
					}, [u[22] ||= G("span", { class: "w-2 h-2 rounded-full bg-white" }, null, -1), G("span", null, "LIVE: " + F(o.value === "room" ? "Room Sync" : "DTW Calibration"), 1)], 2)),
					cn(t) ? (U(), W("button", {
						key: 1,
						onClick: h,
						disabled: f.value || !c.value,
						class: P(["text-xs px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer disabled:opacity-60", m.value ? "bg-rose-700 text-white" : p.value ? "bg-emerald-700 text-white" : "bg-indigo-600 hover:bg-indigo-500 text-white"])
					}, F(f.value ? "Applying…" : m.value || (p.value ? "Applied to Home Assistant" : "Apply to Home Assistant")), 11, ax)) : q("", !0),
					G("div", ox, [u[23] ||= G("span", { class: "w-2 h-2 rounded-full bg-emerald-400 animate-pulse" }, null, -1), G("span", null, F(cn(t) ? cn(s) ? c.value ? "Home Assistant" : l.value ? "Home Assistant error" : "Connecting to Home Assistant" : "Home Assistant disconnected" : "Standalone Demo"), 1)])
				])
			]),
			cn(t) && !c.value ? (U(), W("div", sx, [K(F(cn(s) ? l.value || "Loading Home Assistant configuration…" : "Waiting for Home Assistant connection.") + " ", 1), cn(s) && l.value ? (U(), W("button", {
				key: 0,
				onClick: g,
				class: "ml-3 underline"
			}, "Retry")) : q("", !0)])) : q("", !0),
			B(G("main", cx, [r.value === "dim_to_warm" ? (U(), W("div", lx, [wo(Qb, {
				mode: "page",
				curves: n.value.curves,
				programs: n.value.programs,
				"live-mode": o.value,
				onToggleLiveDtw: C
			}, null, 8, [
				"curves",
				"programs",
				"live-mode"
			]), wo(a_, {
				config: n.value,
				"onUpdate:config": u[1] ||= (e) => n.value = e
			}, null, 8, ["config"])])) : v.value ? (U(), W("div", ux, [
				G("div", dx, [G("div", fx, [
					G("div", null, [u[25] ||= G("label", { class: "text-[11px] font-semibold text-slate-400 block uppercase tracking-wider" }, "Room Name", -1), B(G("input", {
						"onUpdate:modelValue": u[2] ||= (e) => v.value.name = e,
						class: "bg-slate-950 border border-slate-700 text-slate-100 font-bold rounded px-2.5 py-1 text-sm focus:border-indigo-500 focus:outline-none"
					}, null, 512), [[Y, v.value.name]])]),
					G("div", null, [u[27] ||= G("label", { class: "text-[11px] font-semibold text-slate-400 block uppercase tracking-wider" }, "Transition Time", -1), G("div", px, [B(G("input", {
						type: "number",
						"onUpdate:modelValue": u[3] ||= (e) => v.value.transition_time = e,
						class: "w-16 bg-slate-950 border border-slate-700 text-slate-100 rounded px-2 py-1 text-xs font-mono focus:border-indigo-500 focus:outline-none"
					}, null, 512), [[
						Y,
						v.value.transition_time,
						void 0,
						{ number: !0 }
					]]), u[26] ||= G("span", { class: "text-xs text-slate-400" }, "s", -1)])]),
					G("div", null, [u[29] ||= G("label", { class: "text-[11px] font-semibold text-slate-400 block uppercase tracking-wider" }, "Check Interval", -1), G("div", mx, [B(G("input", {
						type: "number",
						"onUpdate:modelValue": u[4] ||= (e) => v.value.transition_interval = e,
						class: "w-16 bg-slate-950 border border-slate-700 text-slate-100 rounded px-2 py-1 text-xs font-mono focus:border-indigo-500 focus:outline-none"
					}, null, 512), [[
						Y,
						v.value.transition_interval,
						void 0,
						{ number: !0 }
					]]), u[28] ||= G("span", { class: "text-xs text-slate-400" }, "s", -1)])])
				]), G("div", hx, [wo(z_, {
					modelValue: v.value.lights,
					"onUpdate:modelValue": u[5] ||= (e) => v.value.lights = e,
					"room-name": v.value.name,
					curves: n.value.curves,
					onOpenLightDtw: b
				}, null, 8, [
					"modelValue",
					"room-name",
					"curves"
				]), G("div", gx, [wo(wy, {
					"model-value": v.value.z2m_switches ?? [],
					"room-name": v.value.name,
					"available-programs": n.value.programs.map((e) => e.name),
					"onUpdate:modelValue": u[6] ||= (e) => v.value.z2m_switches = e
				}, null, 8, [
					"model-value",
					"room-name",
					"available-programs"
				])])])]),
				wo(fh, {
					steps: v.value.schedule,
					"simulation-date": ee.value,
					"resolved-steps": D.value,
					"scrub-minutes": w.value,
					latitude: te.value,
					longitude: E.value,
					"onUpdate:steps": u[7] ||= (e) => v.value.schedule = e
				}, null, 8, [
					"steps",
					"simulation-date",
					"resolved-steps",
					"scrub-minutes",
					"latitude",
					"longitude"
				]),
				wo(rg, {
					modelValue: w.value,
					"onUpdate:modelValue": u[8] ||= (e) => w.value = e,
					"room-brightness": T.value,
					"onUpdate:roomBrightness": u[9] ||= (e) => T.value = e,
					"room-schedule-temp": O.value,
					"light-ids": v.value.lights,
					"mock-lights": _.value,
					"brightness-curves": n.value.brightness_curves,
					"dim-to-warm-curves": n.value.curves,
					"live-mode": o.value,
					"season-date": ee.value,
					"onUpdate:seasonDate": u[10] ||= (e) => ee.value = e,
					latitude: te.value,
					"onUpdate:latitude": u[11] ||= (e) => te.value = e,
					longitude: E.value,
					"onUpdate:longitude": u[12] ||= (e) => E.value = e,
					onToggleLiveRoom: S,
					onOpenLightDtw: b
				}, null, 8, [
					"modelValue",
					"room-brightness",
					"room-schedule-temp",
					"light-ids",
					"mock-lights",
					"brightness-curves",
					"dim-to-warm-curves",
					"live-mode",
					"season-date",
					"latitude",
					"longitude"
				]),
				wo(Yg, {
					"brightness-curves": n.value.brightness_curves,
					"room-lights": v.value.lights,
					onOpenGlobalDtw: u[13] ||= (e) => r.value = "dim_to_warm",
					"onUpdate:previewRoomBrightness": u[14] ||= (e) => T.value = e
				}, null, 8, ["brightness-curves", "room-lights"]),
				wo(a_, {
					config: n.value,
					"onUpdate:config": u[15] ||= (e) => n.value = e
				}, null, 8, ["config"])
			])) : q("", !0)], 512), [[ws, !cn(t) || c.value]]),
			a.value ? (U(), W("div", {
				key: 2,
				class: "fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4",
				onClick: u[17] ||= mc((e) => a.value = null, ["self"])
			}, [wo(Qb, {
				mode: "contextual",
				"focus-light-id": a.value,
				curves: n.value.curves,
				programs: n.value.programs,
				"live-mode": o.value,
				onToggleLiveDtw: C,
				onClose: u[16] ||= (e) => a.value = null,
				onOpenFullView: x
			}, null, 8, [
				"focus-light-id",
				"curves",
				"programs",
				"live-mode"
			])])) : q("", !0),
			G("footer", _x, " ha-scheduled-scenes • " + F(cn(t) ? "Home Assistant Studio" : "Standalone Demo"), 1)
		]));
	}
}), yx = "/*! tailwindcss v4.3.3 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:inline))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-duration:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace;--color-amber-100:oklch(96.2% .059 95.617);--color-amber-200:oklch(92.4% .12 95.746);--color-amber-300:oklch(87.9% .169 91.605);--color-amber-400:oklch(82.8% .189 84.429);--color-amber-500:oklch(76.9% .188 70.08);--color-amber-600:oklch(66.6% .179 58.318);--color-amber-700:oklch(55.5% .163 48.998);--color-amber-800:oklch(47.3% .137 46.201);--color-amber-900:oklch(41.4% .112 45.904);--color-amber-950:oklch(27.9% .077 45.635);--color-emerald-200:oklch(90.5% .093 164.15);--color-emerald-300:oklch(84.5% .143 164.978);--color-emerald-400:oklch(76.5% .177 163.223);--color-emerald-500:oklch(69.6% .17 162.48);--color-emerald-600:oklch(59.6% .145 163.225);--color-emerald-700:oklch(50.8% .118 165.612);--color-emerald-800:oklch(43.2% .095 166.913);--color-emerald-950:oklch(26.2% .051 172.552);--color-cyan-500:oklch(71.5% .143 215.221);--color-sky-400:oklch(74.6% .16 232.661);--color-indigo-300:oklch(78.5% .115 274.713);--color-indigo-400:oklch(67.3% .182 276.935);--color-indigo-500:oklch(58.5% .233 277.117);--color-indigo-600:oklch(51.1% .262 276.966);--color-indigo-800:oklch(39.8% .195 277.366);--color-indigo-950:oklch(25.7% .09 281.288);--color-rose-200:oklch(89.2% .058 10.001);--color-rose-300:oklch(81% .117 11.638);--color-rose-400:oklch(71.2% .194 13.428);--color-rose-500:oklch(64.5% .246 16.439);--color-rose-600:oklch(58.6% .253 17.585);--color-rose-700:oklch(51.4% .222 16.935);--color-rose-800:oklch(45.5% .188 13.697);--color-rose-900:oklch(41% .159 10.272);--color-rose-950:oklch(27.1% .105 12.094);--color-slate-100:oklch(96.8% .007 247.896);--color-slate-200:oklch(92.9% .013 255.508);--color-slate-300:oklch(86.9% .022 252.894);--color-slate-400:oklch(70.4% .04 256.788);--color-slate-500:oklch(55.4% .046 257.417);--color-slate-600:oklch(44.6% .043 257.281);--color-slate-700:oklch(37.2% .044 257.287);--color-slate-800:oklch(27.9% .041 260.031);--color-slate-900:oklch(20.8% .042 265.755);--color-slate-950:oklch(12.9% .042 264.695);--color-black:#000;--color-white:#fff;--spacing:.25rem;--container-md:28rem;--container-xl:36rem;--container-2xl:42rem;--container-4xl:56rem;--container-7xl:80rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-base:1rem;--text-base--line-height:calc(1.5 / 1);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--tracking-tight:-.025em;--tracking-wider:.05em;--leading-tight:1.25;--leading-relaxed:1.625;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--animate-ping:ping 1s cubic-bezier(0, 0, .2, 1) infinite;--animate-pulse:pulse 2s cubic-bezier(.4, 0, .6, 1) infinite;--blur-sm:8px;--blur-md:12px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}body{font-feature-settings:\"cv02\", \"cv03\", \"cv04\", \"cv11\"}}@layer components;@layer utilities{.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.sticky{position:sticky}.inset-0{inset:0}.top-0{top:0}.top-1\\/2{top:50%}.top-20{top:calc(var(--spacing) * 20)}.top-full{top:100%}.right-0{right:0}.right-2{right:calc(var(--spacing) * 2)}.right-5{right:calc(var(--spacing) * 5)}.left-0{left:0}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.container{width:100%}@media (width>=40rem){.container{max-width:40rem}}@media (width>=48rem){.container{max-width:48rem}}@media (width>=64rem){.container{max-width:64rem}}@media (width>=80rem){.container{max-width:80rem}}@media (width>=96rem){.container{max-width:96rem}}.mx-1{margin-inline:var(--spacing)}.mx-auto{margin-inline:auto}.-mt-2{margin-top:calc(var(--spacing) * -2)}.mt-0\\.5{margin-top:calc(var(--spacing) * .5)}.mt-1{margin-top:var(--spacing)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mb-4{margin-bottom:calc(var(--spacing) * 4)}.ml-0\\.5{margin-left:calc(var(--spacing) * .5)}.ml-1{margin-left:var(--spacing)}.ml-2{margin-left:calc(var(--spacing) * 2)}.ml-3{margin-left:calc(var(--spacing) * 3)}.ml-auto{margin-left:auto}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-block{display:inline-block}.inline-flex{display:inline-flex}.h-1\\.5{height:calc(var(--spacing) * 1.5)}.h-2{height:calc(var(--spacing) * 2)}.h-2\\.5{height:calc(var(--spacing) * 2.5)}.h-3\\.5{height:calc(var(--spacing) * 3.5)}.h-4{height:calc(var(--spacing) * 4)}.h-5{height:calc(var(--spacing) * 5)}.h-6{height:calc(var(--spacing) * 6)}.h-8{height:calc(var(--spacing) * 8)}.h-10{height:calc(var(--spacing) * 10)}.h-48{height:calc(var(--spacing) * 48)}.h-64{height:calc(var(--spacing) * 64)}.h-full{height:100%}.max-h-48{max-height:calc(var(--spacing) * 48)}.max-h-56{max-height:calc(var(--spacing) * 56)}.max-h-96{max-height:calc(var(--spacing) * 96)}.min-h-screen{min-height:100vh}.w-1\\.5{width:calc(var(--spacing) * 1.5)}.w-2{width:calc(var(--spacing) * 2)}.w-2\\.5{width:calc(var(--spacing) * 2.5)}.w-3\\.5{width:calc(var(--spacing) * 3.5)}.w-5{width:calc(var(--spacing) * 5)}.w-6{width:calc(var(--spacing) * 6)}.w-8{width:calc(var(--spacing) * 8)}.w-10{width:calc(var(--spacing) * 10)}.w-11{width:calc(var(--spacing) * 11)}.w-14{width:calc(var(--spacing) * 14)}.w-16{width:calc(var(--spacing) * 16)}.w-20{width:calc(var(--spacing) * 20)}.w-24{width:calc(var(--spacing) * 24)}.w-36{width:calc(var(--spacing) * 36)}.w-72{width:calc(var(--spacing) * 72)}.w-\\[min\\(20rem\\,calc\\(100vw-2rem\\)\\)\\]{width:min(20rem,100vw - 2rem)}.w-full{width:100%}.w-px{width:1px}.max-w-2xl{max-width:var(--container-2xl)}.max-w-4xl{max-width:var(--container-4xl)}.max-w-7xl{max-width:var(--container-7xl)}.max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 2rem)}.max-w-full{max-width:100%}.max-w-md{max-width:var(--container-md)}.max-w-xl{max-width:var(--container-xl)}.min-w-0{min-width:0}.min-w-\\[120px\\]{min-width:120px}.min-w-\\[160px\\]{min-width:160px}.flex-1{flex:1}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.animate-ping{animation:var(--animate-ping)}.animate-pulse{animation:var(--animate-pulse)}.cursor-crosshair{cursor:crosshair}.cursor-default{cursor:default}.cursor-grab{cursor:grab}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.scrollbar-none{scrollbar-width:none}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-2\\.5{gap:calc(var(--spacing) * 2.5)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-3\\.5{gap:calc(var(--spacing) * 3.5)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-6{gap:calc(var(--spacing) * 6)}.gap-x-2{column-gap:calc(var(--spacing) * 2)}.gap-y-1{row-gap:var(--spacing)}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-x-clip{overflow-x:clip}.overflow-y-auto{overflow-y:auto}.rounded{border-radius:.25rem}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.rounded-xl{border-radius:var(--radius-xl)}.border{border-style:var(--tw-border-style);border-width:1px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-amber-400{border-color:var(--color-amber-400)}.border-amber-500{border-color:var(--color-amber-500)}.border-amber-500\\/30{border-color:#f99c004d}@supports (color:color-mix(in lab, red, red)){.border-amber-500\\/30{border-color:color-mix(in oklab, var(--color-amber-500) 30%, transparent)}}.border-amber-500\\/60{border-color:#f99c0099}@supports (color:color-mix(in lab, red, red)){.border-amber-500\\/60{border-color:color-mix(in oklab, var(--color-amber-500) 60%, transparent)}}.border-amber-700{border-color:var(--color-amber-700)}.border-amber-700\\/80{border-color:#b75000cc}@supports (color:color-mix(in lab, red, red)){.border-amber-700\\/80{border-color:color-mix(in oklab, var(--color-amber-700) 80%, transparent)}}.border-amber-800{border-color:var(--color-amber-800)}.border-amber-800\\/50{border-color:#953d0080}@supports (color:color-mix(in lab, red, red)){.border-amber-800\\/50{border-color:color-mix(in oklab, var(--color-amber-800) 50%, transparent)}}.border-amber-800\\/60{border-color:#953d0099}@supports (color:color-mix(in lab, red, red)){.border-amber-800\\/60{border-color:color-mix(in oklab, var(--color-amber-800) 60%, transparent)}}.border-amber-800\\/80{border-color:#953d00cc}@supports (color:color-mix(in lab, red, red)){.border-amber-800\\/80{border-color:color-mix(in oklab, var(--color-amber-800) 80%, transparent)}}.border-amber-900\\/60{border-color:#7b330699}@supports (color:color-mix(in lab, red, red)){.border-amber-900\\/60{border-color:color-mix(in oklab, var(--color-amber-900) 60%, transparent)}}.border-emerald-500{border-color:var(--color-emerald-500)}.border-emerald-700{border-color:var(--color-emerald-700)}.border-emerald-700\\/60{border-color:#00795699}@supports (color:color-mix(in lab, red, red)){.border-emerald-700\\/60{border-color:color-mix(in oklab, var(--color-emerald-700) 60%, transparent)}}.border-emerald-700\\/80{border-color:#007956cc}@supports (color:color-mix(in lab, red, red)){.border-emerald-700\\/80{border-color:color-mix(in oklab, var(--color-emerald-700) 80%, transparent)}}.border-emerald-800{border-color:var(--color-emerald-800)}.border-emerald-800\\/60{border-color:#005f4699}@supports (color:color-mix(in lab, red, red)){.border-emerald-800\\/60{border-color:color-mix(in oklab, var(--color-emerald-800) 60%, transparent)}}.border-emerald-800\\/70{border-color:#005f46b3}@supports (color:color-mix(in lab, red, red)){.border-emerald-800\\/70{border-color:color-mix(in oklab, var(--color-emerald-800) 70%, transparent)}}.border-emerald-800\\/80{border-color:#005f46cc}@supports (color:color-mix(in lab, red, red)){.border-emerald-800\\/80{border-color:color-mix(in oklab, var(--color-emerald-800) 80%, transparent)}}.border-indigo-500{border-color:var(--color-indigo-500)}.border-indigo-800{border-color:var(--color-indigo-800)}.border-indigo-800\\/60{border-color:#372aac99}@supports (color:color-mix(in lab, red, red)){.border-indigo-800\\/60{border-color:color-mix(in oklab, var(--color-indigo-800) 60%, transparent)}}.border-indigo-800\\/70{border-color:#372aacb3}@supports (color:color-mix(in lab, red, red)){.border-indigo-800\\/70{border-color:color-mix(in oklab, var(--color-indigo-800) 70%, transparent)}}.border-indigo-800\\/80{border-color:#372aaccc}@supports (color:color-mix(in lab, red, red)){.border-indigo-800\\/80{border-color:color-mix(in oklab, var(--color-indigo-800) 80%, transparent)}}.border-rose-400{border-color:var(--color-rose-400)}.border-rose-500\\/40{border-color:#ff235766}@supports (color:color-mix(in lab, red, red)){.border-rose-500\\/40{border-color:color-mix(in oklab, var(--color-rose-500) 40%, transparent)}}.border-rose-500\\/70{border-color:#ff2357b3}@supports (color:color-mix(in lab, red, red)){.border-rose-500\\/70{border-color:color-mix(in oklab, var(--color-rose-500) 70%, transparent)}}.border-rose-700{border-color:var(--color-rose-700)}.border-rose-700\\/70{border-color:#c20039b3}@supports (color:color-mix(in lab, red, red)){.border-rose-700\\/70{border-color:color-mix(in oklab, var(--color-rose-700) 70%, transparent)}}.border-rose-800{border-color:var(--color-rose-800)}.border-rose-800\\/50{border-color:#a3003780}@supports (color:color-mix(in lab, red, red)){.border-rose-800\\/50{border-color:color-mix(in oklab, var(--color-rose-800) 50%, transparent)}}.border-rose-800\\/60{border-color:#a3003799}@supports (color:color-mix(in lab, red, red)){.border-rose-800\\/60{border-color:color-mix(in oklab, var(--color-rose-800) 60%, transparent)}}.border-rose-900\\/50{border-color:#8b083680}@supports (color:color-mix(in lab, red, red)){.border-rose-900\\/50{border-color:color-mix(in oklab, var(--color-rose-900) 50%, transparent)}}.border-rose-900\\/60{border-color:#8b083699}@supports (color:color-mix(in lab, red, red)){.border-rose-900\\/60{border-color:color-mix(in oklab, var(--color-rose-900) 60%, transparent)}}.border-slate-700{border-color:var(--color-slate-700)}.border-slate-700\\/60{border-color:#31415899}@supports (color:color-mix(in lab, red, red)){.border-slate-700\\/60{border-color:color-mix(in oklab, var(--color-slate-700) 60%, transparent)}}.border-slate-700\\/80{border-color:#314158cc}@supports (color:color-mix(in lab, red, red)){.border-slate-700\\/80{border-color:color-mix(in oklab, var(--color-slate-700) 80%, transparent)}}.border-slate-800{border-color:var(--color-slate-800)}.border-slate-800\\/60{border-color:#1d293d99}@supports (color:color-mix(in lab, red, red)){.border-slate-800\\/60{border-color:color-mix(in oklab, var(--color-slate-800) 60%, transparent)}}.border-slate-800\\/80{border-color:#1d293dcc}@supports (color:color-mix(in lab, red, red)){.border-slate-800\\/80{border-color:color-mix(in oklab, var(--color-slate-800) 80%, transparent)}}.border-slate-900{border-color:var(--color-slate-900)}.border-transparent{border-color:#0000}.border-white\\/20{border-color:#fff3}@supports (color:color-mix(in lab, red, red)){.border-white\\/20{border-color:color-mix(in oklab, var(--color-white) 20%, transparent)}}.border-white\\/40{border-color:#fff6}@supports (color:color-mix(in lab, red, red)){.border-white\\/40{border-color:color-mix(in oklab, var(--color-white) 40%, transparent)}}.bg-amber-400{background-color:var(--color-amber-400)}.bg-amber-500{background-color:var(--color-amber-500)}.bg-amber-500\\/20{background-color:#f99c0033}@supports (color:color-mix(in lab, red, red)){.bg-amber-500\\/20{background-color:color-mix(in oklab, var(--color-amber-500) 20%, transparent)}}.bg-amber-600{background-color:var(--color-amber-600)}.bg-amber-600\\/80{background-color:#dd7400cc}@supports (color:color-mix(in lab, red, red)){.bg-amber-600\\/80{background-color:color-mix(in oklab, var(--color-amber-600) 80%, transparent)}}.bg-amber-800{background-color:var(--color-amber-800)}.bg-amber-950{background-color:var(--color-amber-950)}.bg-amber-950\\/30{background-color:#4619014d}@supports (color:color-mix(in lab, red, red)){.bg-amber-950\\/30{background-color:color-mix(in oklab, var(--color-amber-950) 30%, transparent)}}.bg-amber-950\\/60{background-color:#46190199}@supports (color:color-mix(in lab, red, red)){.bg-amber-950\\/60{background-color:color-mix(in oklab, var(--color-amber-950) 60%, transparent)}}.bg-amber-950\\/70{background-color:#461901b3}@supports (color:color-mix(in lab, red, red)){.bg-amber-950\\/70{background-color:color-mix(in oklab, var(--color-amber-950) 70%, transparent)}}.bg-amber-950\\/80{background-color:#461901cc}@supports (color:color-mix(in lab, red, red)){.bg-amber-950\\/80{background-color:color-mix(in oklab, var(--color-amber-950) 80%, transparent)}}.bg-black\\/70{background-color:#000000b3}@supports (color:color-mix(in lab, red, red)){.bg-black\\/70{background-color:color-mix(in oklab, var(--color-black) 70%, transparent)}}.bg-black\\/75{background-color:#000000bf}@supports (color:color-mix(in lab, red, red)){.bg-black\\/75{background-color:color-mix(in oklab, var(--color-black) 75%, transparent)}}.bg-cyan-500{background-color:var(--color-cyan-500)}.bg-emerald-400{background-color:var(--color-emerald-400)}.bg-emerald-500{background-color:var(--color-emerald-500)}.bg-emerald-600{background-color:var(--color-emerald-600)}.bg-emerald-700{background-color:var(--color-emerald-700)}.bg-emerald-950{background-color:var(--color-emerald-950)}.bg-emerald-950\\/60{background-color:#002c2299}@supports (color:color-mix(in lab, red, red)){.bg-emerald-950\\/60{background-color:color-mix(in oklab, var(--color-emerald-950) 60%, transparent)}}.bg-emerald-950\\/70{background-color:#002c22b3}@supports (color:color-mix(in lab, red, red)){.bg-emerald-950\\/70{background-color:color-mix(in oklab, var(--color-emerald-950) 70%, transparent)}}.bg-emerald-950\\/80{background-color:#002c22cc}@supports (color:color-mix(in lab, red, red)){.bg-emerald-950\\/80{background-color:color-mix(in oklab, var(--color-emerald-950) 80%, transparent)}}.bg-indigo-400{background-color:var(--color-indigo-400)}.bg-indigo-500{background-color:var(--color-indigo-500)}.bg-indigo-600{background-color:var(--color-indigo-600)}.bg-indigo-950{background-color:var(--color-indigo-950)}.bg-indigo-950\\/70{background-color:#1e1a4db3}@supports (color:color-mix(in lab, red, red)){.bg-indigo-950\\/70{background-color:color-mix(in oklab, var(--color-indigo-950) 70%, transparent)}}.bg-indigo-950\\/80{background-color:#1e1a4dcc}@supports (color:color-mix(in lab, red, red)){.bg-indigo-950\\/80{background-color:color-mix(in oklab, var(--color-indigo-950) 80%, transparent)}}.bg-rose-500{background-color:var(--color-rose-500)}.bg-rose-600{background-color:var(--color-rose-600)}.bg-rose-700{background-color:var(--color-rose-700)}.bg-rose-950{background-color:var(--color-rose-950)}.bg-rose-950\\/30{background-color:#4d02184d}@supports (color:color-mix(in lab, red, red)){.bg-rose-950\\/30{background-color:color-mix(in oklab, var(--color-rose-950) 30%, transparent)}}.bg-rose-950\\/50{background-color:#4d021880}@supports (color:color-mix(in lab, red, red)){.bg-rose-950\\/50{background-color:color-mix(in oklab, var(--color-rose-950) 50%, transparent)}}.bg-rose-950\\/70{background-color:#4d0218b3}@supports (color:color-mix(in lab, red, red)){.bg-rose-950\\/70{background-color:color-mix(in oklab, var(--color-rose-950) 70%, transparent)}}.bg-rose-950\\/80{background-color:#4d0218cc}@supports (color:color-mix(in lab, red, red)){.bg-rose-950\\/80{background-color:color-mix(in oklab, var(--color-rose-950) 80%, transparent)}}.bg-rose-950\\/90{background-color:#4d0218e6}@supports (color:color-mix(in lab, red, red)){.bg-rose-950\\/90{background-color:color-mix(in oklab, var(--color-rose-950) 90%, transparent)}}.bg-slate-800{background-color:var(--color-slate-800)}.bg-slate-900{background-color:var(--color-slate-900)}.bg-slate-900\\/60{background-color:#0f172b99}@supports (color:color-mix(in lab, red, red)){.bg-slate-900\\/60{background-color:color-mix(in oklab, var(--color-slate-900) 60%, transparent)}}.bg-slate-900\\/80{background-color:#0f172bcc}@supports (color:color-mix(in lab, red, red)){.bg-slate-900\\/80{background-color:color-mix(in oklab, var(--color-slate-900) 80%, transparent)}}.bg-slate-900\\/90{background-color:#0f172be6}@supports (color:color-mix(in lab, red, red)){.bg-slate-900\\/90{background-color:color-mix(in oklab, var(--color-slate-900) 90%, transparent)}}.bg-slate-950{background-color:var(--color-slate-950)}.bg-slate-950\\/40{background-color:#02061866}@supports (color:color-mix(in lab, red, red)){.bg-slate-950\\/40{background-color:color-mix(in oklab, var(--color-slate-950) 40%, transparent)}}.bg-slate-950\\/60{background-color:#02061899}@supports (color:color-mix(in lab, red, red)){.bg-slate-950\\/60{background-color:color-mix(in oklab, var(--color-slate-950) 60%, transparent)}}.bg-slate-950\\/70{background-color:#020618b3}@supports (color:color-mix(in lab, red, red)){.bg-slate-950\\/70{background-color:color-mix(in oklab, var(--color-slate-950) 70%, transparent)}}.bg-slate-950\\/80{background-color:#020618cc}@supports (color:color-mix(in lab, red, red)){.bg-slate-950\\/80{background-color:color-mix(in oklab, var(--color-slate-950) 80%, transparent)}}.bg-slate-950\\/90{background-color:#020618e6}@supports (color:color-mix(in lab, red, red)){.bg-slate-950\\/90{background-color:color-mix(in oklab, var(--color-slate-950) 90%, transparent)}}.bg-transparent{background-color:#0000}.bg-white{background-color:var(--color-white)}.p-0\\.5{padding:calc(var(--spacing) * .5)}.p-1{padding:var(--spacing)}.p-1\\.5{padding:calc(var(--spacing) * 1.5)}.p-2{padding:calc(var(--spacing) * 2)}.p-2\\.5{padding:calc(var(--spacing) * 2.5)}.p-3{padding:calc(var(--spacing) * 3)}.p-3\\.5{padding:calc(var(--spacing) * 3.5)}.p-4{padding:calc(var(--spacing) * 4)}.p-5{padding:calc(var(--spacing) * 5)}.p-6{padding:calc(var(--spacing) * 6)}.px-0\\.5{padding-inline:calc(var(--spacing) * .5)}.px-1{padding-inline:var(--spacing)}.px-1\\.5{padding-inline:calc(var(--spacing) * 1.5)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-3\\.5{padding-inline:calc(var(--spacing) * 3.5)}.px-4{padding-inline:calc(var(--spacing) * 4)}.py-0\\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-3{padding-block:calc(var(--spacing) * 3)}.py-3\\.5{padding-block:calc(var(--spacing) * 3.5)}.py-4{padding-block:calc(var(--spacing) * 4)}.pt-1{padding-top:var(--spacing)}.pt-2{padding-top:calc(var(--spacing) * 2)}.pt-2\\.5{padding-top:calc(var(--spacing) * 2.5)}.pt-3{padding-top:calc(var(--spacing) * 3)}.pr-1{padding-right:var(--spacing)}.pr-1\\.5{padding-right:calc(var(--spacing) * 1.5)}.pr-7{padding-right:calc(var(--spacing) * 7)}.pb-0\\.5{padding-bottom:calc(var(--spacing) * .5)}.pb-1{padding-bottom:var(--spacing)}.pb-1\\.5{padding-bottom:calc(var(--spacing) * 1.5)}.pb-2{padding-bottom:calc(var(--spacing) * 2)}.pb-3{padding-bottom:calc(var(--spacing) * 3)}.pb-4{padding-bottom:calc(var(--spacing) * 4)}.pl-2{padding-left:calc(var(--spacing) * 2)}.pl-2\\.5{padding-left:calc(var(--spacing) * 2.5)}.pl-6{padding-left:calc(var(--spacing) * 6)}.text-center{text-align:center}.text-left{text-align:left}.font-mono{font-family:var(--font-mono)}.font-sans{font-family:var(--font-sans)}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[9px\\]{font-size:9px}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.leading-none{--tw-leading:1;line-height:1}.leading-relaxed{--tw-leading:var(--leading-relaxed);line-height:var(--leading-relaxed)}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-tight{--tw-tracking:var(--tracking-tight);letter-spacing:var(--tracking-tight)}.tracking-wider{--tw-tracking:var(--tracking-wider);letter-spacing:var(--tracking-wider)}.break-all{word-break:break-all}.whitespace-nowrap{white-space:nowrap}.text-amber-100{color:var(--color-amber-100)}.text-amber-200{color:var(--color-amber-200)}.text-amber-300{color:var(--color-amber-300)}.text-amber-400{color:var(--color-amber-400)}.text-emerald-200{color:var(--color-emerald-200)}.text-emerald-300{color:var(--color-emerald-300)}.text-emerald-400{color:var(--color-emerald-400)}.text-indigo-300{color:var(--color-indigo-300)}.text-indigo-400{color:var(--color-indigo-400)}.text-rose-200{color:var(--color-rose-200)}.text-rose-300{color:var(--color-rose-300)}.text-rose-300\\/90{color:#ffa2aee6}@supports (color:color-mix(in lab, red, red)){.text-rose-300\\/90{color:color-mix(in oklab, var(--color-rose-300) 90%, transparent)}}.text-rose-400{color:var(--color-rose-400)}.text-sky-400{color:var(--color-sky-400)}.text-slate-100{color:var(--color-slate-100)}.text-slate-200{color:var(--color-slate-200)}.text-slate-300{color:var(--color-slate-300)}.text-slate-400{color:var(--color-slate-400)}.text-slate-500{color:var(--color-slate-500)}.text-white{color:var(--color-white)}.uppercase{text-transform:uppercase}.italic{font-style:italic}.underline{text-decoration-line:underline}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.placeholder-slate-500::placeholder{color:var(--color-slate-500)}.placeholder-slate-600::placeholder{color:var(--color-slate-600)}.accent-amber-400{accent-color:var(--color-amber-400)}.accent-emerald-500{accent-color:var(--color-emerald-500)}.accent-indigo-500{accent-color:var(--color-indigo-500)}.accent-sky-400{accent-color:var(--color-sky-400)}.opacity-0{opacity:0}.opacity-60{opacity:.6}.opacity-70{opacity:.7}.opacity-80{opacity:.8}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-inner{--tw-shadow:inset 0 2px 4px 0 var(--tw-shadow-color,#0000000d);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a), 0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-md{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a), 0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-sm{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-xl{--tw-shadow:0 20px 25px -5px var(--tw-shadow-color,#0000001a), 0 8px 10px -6px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-amber-500\\/10{--tw-shadow-color:#f99c001a}@supports (color:color-mix(in lab, red, red)){.shadow-amber-500\\/10{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-amber-500) 10%, transparent) var(--tw-shadow-alpha), transparent)}}.shadow-amber-600\\/20{--tw-shadow-color:#dd740033}@supports (color:color-mix(in lab, red, red)){.shadow-amber-600\\/20{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-amber-600) 20%, transparent) var(--tw-shadow-alpha), transparent)}}.shadow-amber-600\\/30{--tw-shadow-color:#dd74004d}@supports (color:color-mix(in lab, red, red)){.shadow-amber-600\\/30{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-amber-600) 30%, transparent) var(--tw-shadow-alpha), transparent)}}.shadow-emerald-500\\/20{--tw-shadow-color:#00bb7f33}@supports (color:color-mix(in lab, red, red)){.shadow-emerald-500\\/20{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-emerald-500) 20%, transparent) var(--tw-shadow-alpha), transparent)}}.shadow-indigo-500\\/20{--tw-shadow-color:#625fff33}@supports (color:color-mix(in lab, red, red)){.shadow-indigo-500\\/20{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-indigo-500) 20%, transparent) var(--tw-shadow-alpha), transparent)}}.shadow-indigo-600\\/30{--tw-shadow-color:#4f39f64d}@supports (color:color-mix(in lab, red, red)){.shadow-indigo-600\\/30{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-indigo-600) 30%, transparent) var(--tw-shadow-alpha), transparent)}}.shadow-rose-500\\/10{--tw-shadow-color:#ff23571a}@supports (color:color-mix(in lab, red, red)){.shadow-rose-500\\/10{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-rose-500) 10%, transparent) var(--tw-shadow-alpha), transparent)}}.shadow-rose-600\\/25{--tw-shadow-color:#e7004440}@supports (color:color-mix(in lab, red, red)){.shadow-rose-600\\/25{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-rose-600) 25%, transparent) var(--tw-shadow-alpha), transparent)}}.filter{filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.backdrop-blur{--tw-backdrop-blur:blur(8px);-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-blur-md{--tw-backdrop-blur:blur(var(--blur-md));-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-blur-sm{--tw-backdrop-blur:blur(var(--blur-sm));-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}.select-none{-webkit-user-select:none;user-select:none}@media (hover:hover){.group-hover\\:text-amber-300:is(:where(.group):hover *){color:var(--color-amber-300)}.group-hover\\:text-emerald-300:is(:where(.group):hover *){color:var(--color-emerald-300)}.group-hover\\:text-indigo-300:is(:where(.group):hover *){color:var(--color-indigo-300)}.group-hover\\:opacity-100:is(:where(.group):hover *){opacity:1}}.selection\\:bg-indigo-500 ::selection{background-color:var(--color-indigo-500)}.selection\\:bg-indigo-500::selection{background-color:var(--color-indigo-500)}.selection\\:text-white ::selection{color:var(--color-white)}.selection\\:text-white::selection{color:var(--color-white)}@media (hover:hover){.hover\\:border-amber-400:hover{border-color:var(--color-amber-400)}.hover\\:border-amber-500:hover{border-color:var(--color-amber-500)}.hover\\:border-emerald-500\\/50:hover{border-color:#00bb7f80}@supports (color:color-mix(in lab, red, red)){.hover\\:border-emerald-500\\/50:hover{border-color:color-mix(in oklab, var(--color-emerald-500) 50%, transparent)}}.hover\\:border-indigo-500\\/50:hover{border-color:#625fff80}@supports (color:color-mix(in lab, red, red)){.hover\\:border-indigo-500\\/50:hover{border-color:color-mix(in oklab, var(--color-indigo-500) 50%, transparent)}}.hover\\:border-slate-600:hover{border-color:var(--color-slate-600)}.hover\\:border-slate-700:hover{border-color:var(--color-slate-700)}.hover\\:bg-amber-500:hover{background-color:var(--color-amber-500)}.hover\\:bg-amber-900:hover{background-color:var(--color-amber-900)}.hover\\:bg-amber-900\\/80:hover{background-color:#7b3306cc}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-amber-900\\/80:hover{background-color:color-mix(in oklab, var(--color-amber-900) 80%, transparent)}}.hover\\:bg-emerald-500:hover{background-color:var(--color-emerald-500)}.hover\\:bg-indigo-500:hover{background-color:var(--color-indigo-500)}.hover\\:bg-rose-500:hover{background-color:var(--color-rose-500)}.hover\\:bg-rose-950\\/40:hover{background-color:#4d021866}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-rose-950\\/40:hover{background-color:color-mix(in oklab, var(--color-rose-950) 40%, transparent)}}.hover\\:bg-slate-700:hover{background-color:var(--color-slate-700)}.hover\\:bg-slate-800:hover{background-color:var(--color-slate-800)}.hover\\:bg-slate-900:hover{background-color:var(--color-slate-900)}.hover\\:text-amber-300:hover{color:var(--color-amber-300)}.hover\\:text-amber-400:hover{color:var(--color-amber-400)}.hover\\:text-emerald-300:hover{color:var(--color-emerald-300)}.hover\\:text-rose-300:hover{color:var(--color-rose-300)}.hover\\:text-rose-400:hover{color:var(--color-rose-400)}.hover\\:text-slate-200:hover{color:var(--color-slate-200)}.hover\\:text-white:hover{color:var(--color-white)}}.focus\\:border-amber-500:focus{border-color:var(--color-amber-500)}.focus\\:border-emerald-500:focus{border-color:var(--color-emerald-500)}.focus\\:border-indigo-500:focus{border-color:var(--color-indigo-500)}.focus\\:outline-none:focus{--tw-outline-style:none;outline-style:none}.active\\:cursor-grabbing:active{cursor:grabbing}.disabled\\:opacity-40:disabled{opacity:.4}.disabled\\:opacity-60:disabled{opacity:.6}@media (hover:hover){.disabled\\:hover\\:bg-slate-800:disabled:hover{background-color:var(--color-slate-800)}}@media (width>=40rem){.sm\\:right-0{right:0}.sm\\:left-auto{left:auto}.sm\\:ml-0{margin-left:0}.sm\\:ml-1{margin-left:var(--spacing)}.sm\\:block{display:block}.sm\\:h-56{height:calc(var(--spacing) * 56)}.sm\\:h-64{height:calc(var(--spacing) * 64)}.sm\\:w-48{width:calc(var(--spacing) * 48)}.sm\\:w-80{width:calc(var(--spacing) * 80)}.sm\\:w-96{width:calc(var(--spacing) * 96)}.sm\\:flex-initial{flex:0 auto}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:flex-nowrap{flex-wrap:nowrap}.sm\\:items-center{align-items:center}.sm\\:gap-2{gap:calc(var(--spacing) * 2)}.sm\\:gap-4{gap:calc(var(--spacing) * 4)}.sm\\:p-4{padding:calc(var(--spacing) * 4)}.sm\\:p-6{padding:calc(var(--spacing) * 6)}.sm\\:px-6{padding-inline:calc(var(--spacing) * 6)}.sm\\:text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}}@media (width>=48rem){.md\\:col-span-2{grid-column:span 2/span 2}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.md\\:flex-row{flex-direction:row}.md\\:items-start{align-items:flex-start}}@media (width>=64rem){.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}}}@property --tw-translate-x{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-y{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-z{syntax:\"*\";inherits:false;initial-value:0}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-tracking{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-backdrop-blur{syntax:\"*\";inherits:false}@property --tw-backdrop-brightness{syntax:\"*\";inherits:false}@property --tw-backdrop-contrast{syntax:\"*\";inherits:false}@property --tw-backdrop-grayscale{syntax:\"*\";inherits:false}@property --tw-backdrop-hue-rotate{syntax:\"*\";inherits:false}@property --tw-backdrop-invert{syntax:\"*\";inherits:false}@property --tw-backdrop-opacity{syntax:\"*\";inherits:false}@property --tw-backdrop-saturate{syntax:\"*\";inherits:false}@property --tw-backdrop-sepia{syntax:\"*\";inherits:false}@property --tw-duration{syntax:\"*\";inherits:false}@keyframes ping{75%,to{opacity:0;transform:scale(2)}}@keyframes pulse{50%{opacity:.5}}", bx = class extends HTMLElement {
	app;
	currentHass;
	set hass(e) {
		this.currentHass = e, this.isConnected && Nc.setHass(e);
	}
	connectedCallback() {
		if (this.app) return;
		Nc.setEmbedded(!0), Nc.setHass(this.currentHass);
		let e = this.shadowRoot ?? this.attachShadow({ mode: "open" });
		e.replaceChildren();
		let t = document.createElement("style");
		t.textContent = yx;
		let n = document.createElement("div");
		e.append(t, n), this.app = bc(vx), this.app.mount(n);
	}
	disconnectedCallback() {
		this.app?.unmount(), this.app = void 0, Nc.setHass(void 0);
	}
};
customElements.get("scheduled-scenes-panel") || customElements.define("scheduled-scenes-panel", bx);
