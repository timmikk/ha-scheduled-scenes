// node_modules/.pnpm/@vue+shared@3.5.44/node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var t = {}, n = [], r = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), S = (e) => x(e).slice(8, -1), C = (e) => x(e) === "[object Object]", w = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, T = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ee = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, te = /-\w/g, E = ee((e) => e.replace(te, (e) => e.slice(1).toUpperCase())), D = /\B([A-Z])/g, O = ee((e) => e.replace(D, "-$1").toLowerCase()), ne = ee((e) => e.charAt(0).toUpperCase() + e.slice(1)), k = ee((e) => e ? `on${ne(e)}` : ""), A = (e, t) => !Object.is(e, t), j = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, M = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, re = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, ie, ae = () => ie ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function N(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? le(r) : N(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var oe = /;(?![^(]*\))/g, se = /:([^]+)/, ce = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function le(e) {
	let t = {};
	return e.replace(ce, (e) => e.startsWith("/*") ? "" : e).split(oe).forEach((e) => {
		if (e) {
			let n = e.split(se);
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
var ue = /* @__PURE__ */ e("itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly");
function de(e) {
	return !!e || e === "";
}
function fe(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = ge(e[i], t[i], n);
	return r;
}
function pe(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && ge(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function me(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? pe(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
		if (i && !a || !i && a || !ge(e[r], t[r], n)) return !1;
	}
	return String(e) === String(t);
}
function he(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function ge(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? he(e, t, n, fe) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : he(e, t, n, me) : String(e) === String(t))));
}
function _e(e, t) {
	return e.findIndex((e) => ge(e, t));
}
var ve = (e) => !!(e && e.__v_isRef === !0), F = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? ve(e) ? F(e.value) : JSON.stringify(e, ye, 2) : String(e), ye = (e, t) => ve(t) ? ye(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[be(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => be(e)) } : _(t) ? be(t) : v(t) && !d(t) && !C(t) ? String(t) : t, be = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, xe, Se = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && xe && (xe.active ? (this.parent = xe, this.index = (xe.scopes || (xe.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = xe;
			try {
				return xe = this, e();
			} finally {
				xe = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = xe, xe = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (xe === this) xe = this.prevScope;
			else {
				let e = xe;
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
function Ce() {
	return xe;
}
var I, we = /* @__PURE__ */ new WeakSet(), Te = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, xe && (xe.active ? xe.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, we.has(this) && (we.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ke(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, He(this), Me(this);
		let e = I, t = Re;
		I = this, Re = !0;
		try {
			return this.fn();
		} finally {
			Ne(this), I = e, Re = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Ie(e);
			this.deps = this.depsTail = void 0, He(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? we.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		Pe(this) && this.run();
	}
	get dirty() {
		return Pe(this);
	}
}, Ee = 0, De, Oe;
function ke(e, t = !1) {
	e.flags |= 8, t ? (e.next = Oe, Oe = e) : (e.next = De, De = e);
}
function Ae() {
	Ee++;
}
function je() {
	if (--Ee > 0) return;
	if (Oe) {
		let e = Oe;
		for (Oe = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; De;) {
		let t = De;
		for (De = void 0; t;) {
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
function Me(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ne(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Ie(r), Le(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function Pe(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Fe(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Fe(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === Ue) || (e.globalVersion = Ue, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Pe(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = I, r = Re;
	I = e, Re = !0;
	try {
		Me(e);
		let n = e.fn(e._value);
		(t.version === 0 || A(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		I = n, Re = r, Ne(e), e.flags &= -3;
	}
}
function Ie(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Ie(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Le(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var Re = !0, ze = [];
function Be() {
	ze.push(Re), Re = !1;
}
function Ve() {
	let e = ze.pop();
	Re = e === void 0 || e;
}
function He(e) {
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
var Ue = 0, We = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, Ge = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!I || !Re || I === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== I) t = this.activeLink = new We(I, this), I.deps ? (t.prevDep = I.depsTail, I.depsTail.nextDep = t, I.depsTail = t) : I.deps = I.depsTail = t, Ke(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = I.depsTail, t.nextDep = void 0, I.depsTail.nextDep = t, I.depsTail = t, I.deps === t && (I.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, Ue++, this.notify(e);
	}
	notify(e) {
		Ae();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			je();
		}
	}
};
function Ke(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) Ke(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var qe = /* @__PURE__ */ new WeakMap(), Je = /* @__PURE__ */ Symbol(""), Ye = /* @__PURE__ */ Symbol(""), Xe = /* @__PURE__ */ Symbol("");
function Ze(e, t, n) {
	if (Re && I) {
		let t = qe.get(e);
		t || qe.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new Ge()), r.map = t, r.key = n), r.track();
	}
}
function Qe(e, t, n, r, i, a) {
	let o = qe.get(e);
	if (!o) {
		Ue++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Ae(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && w(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === Xe || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(Xe)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(Je)), f(e) && s(o.get(Ye)));
				break;
			case "delete":
				i || (s(o.get(Je)), f(e) && s(o.get(Ye)));
				break;
			case "set": f(e) && s(o.get(Je));
		}
	}
	je();
}
function $e(e) {
	let t = /* @__PURE__ */ L(e);
	return t === e || (Ze(t, "iterate", Xe), /* @__PURE__ */ zt(e)) ? t : /* @__PURE__ */ Rt(e) ? /* @__PURE__ */ Lt(e) ? t.map((e) => Ut(Ht(e))) : t.map(Ut) : t.map(Ht);
}
function et(e) {
	return Ze(e = /* @__PURE__ */ L(e), "iterate", Xe), e;
}
function tt(e, t) {
	return /* @__PURE__ */ Rt(e) ? Ut(/* @__PURE__ */ Lt(e) ? Ht(t) : t) : Ht(t);
}
var nt = {
	__proto__: null,
	[Symbol.iterator]() {
		return rt(this, Symbol.iterator, (e) => tt(this, e));
	},
	concat(...e) {
		return $e(this).concat(...e.map((e) => d(e) ? $e(e) : e));
	},
	entries() {
		return rt(this, "entries", (e) => (e[1] = tt(this, e[1]), e));
	},
	every(e, t) {
		return ot(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return ot(this, "filter", e, t, (e) => e.map((e) => tt(this, e)), arguments);
	},
	find(e, t) {
		return ot(this, "find", e, t, (e) => tt(this, e), arguments);
	},
	findIndex(e, t) {
		return ot(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return ot(this, "findLast", e, t, (e) => tt(this, e), arguments);
	},
	findLastIndex(e, t) {
		return ot(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return ot(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return ct(this, "includes", e);
	},
	indexOf(...e) {
		return ct(this, "indexOf", e);
	},
	join(e) {
		return $e(this).join(e);
	},
	lastIndexOf(...e) {
		return ct(this, "lastIndexOf", e);
	},
	map(e, t) {
		return ot(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return lt(this, "pop");
	},
	push(...e) {
		return lt(this, "push", e);
	},
	reduce(e, ...t) {
		return st(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return st(this, "reduceRight", e, t);
	},
	shift() {
		return lt(this, "shift");
	},
	some(e, t) {
		return ot(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return lt(this, "splice", e);
	},
	toReversed() {
		return $e(this).toReversed();
	},
	toSorted(e) {
		return $e(this).toSorted(e);
	},
	toSpliced(...e) {
		return $e(this).toSpliced(...e);
	},
	unshift(...e) {
		return lt(this, "unshift", e);
	},
	values() {
		return rt(this, "values", (e) => tt(this, e));
	}
};
function rt(e, t, n) {
	let r = et(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ zt(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => it(a.next(), n), i !== at[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => it(a._next(), n);
	}
	return a;
}
function it(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var at = Array.prototype;
function ot(e, t, n, r, i, a) {
	let o = et(e), s = o !== e && !/* @__PURE__ */ zt(e), c = o[t];
	if (c !== at[t]) {
		let t = c.apply(e, a);
		return s ? Ht(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, tt(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function st(e, t, n, r) {
	let i = et(e), a = i !== e && !/* @__PURE__ */ zt(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = tt(e, t)), n.call(this, t, tt(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? tt(e, c) : c;
}
function ct(e, t, n) {
	let r = /* @__PURE__ */ L(e);
	Ze(r, "iterate", Xe);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ Bt(n[0]) ? (n[0] = /* @__PURE__ */ L(n[0]), r[t](...n)) : i;
}
function lt(e, t, n = []) {
	Be(), Ae();
	let r = (/* @__PURE__ */ L(e))[t].apply(e, n);
	return je(), Ve(), r;
}
var ut = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), dt = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function ft(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ L(this);
	return Ze(t, "has", e), t.hasOwnProperty(e);
}
var pt = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? jt : At : i ? kt : Ot).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = nt[t])) return e;
			if (t === "hasOwnProperty") return ft;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ Wt(e) ? e : n);
		if ((_(t) ? dt.has(t) : ut(t)) || (r || Ze(e, "get", t), i)) return o;
		if (/* @__PURE__ */ Wt(o)) {
			let e = a && w(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ Ft(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ Ft(o) : /* @__PURE__ */ Nt(o) : o;
	}
}, mt = class extends pt {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && w(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ Rt(i);
			if (!/* @__PURE__ */ zt(n) && !/* @__PURE__ */ Rt(n) && (i = /* @__PURE__ */ L(i), n = /* @__PURE__ */ L(n)), !a && /* @__PURE__ */ Wt(i) && !/* @__PURE__ */ Wt(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ Wt(e) ? e : r);
		return e === /* @__PURE__ */ L(r) && s && (o ? A(n, i) && Qe(e, "set", t, n, i) : Qe(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && Qe(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _(t) && dt.has(t) || Ze(e, "has", t), n;
	}
	ownKeys(e) {
		return Ze(e, "iterate", d(e) ? "length" : Je), Reflect.ownKeys(e);
	}
}, ht = class extends pt {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, gt = /* @__PURE__ */ new mt(), _t = /* @__PURE__ */ new ht(), vt = /* @__PURE__ */ new mt(!0), yt = (e) => e, bt = (e) => Reflect.getPrototypeOf(e);
function xt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ L(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? yt : t ? Ut : Ht;
		return !t && Ze(a, "iterate", l ? Ye : Je), s(Object.create(u), { next() {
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
function St(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function Ct(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ L(r), a = /* @__PURE__ */ L(n);
			e || (A(n, a) && Ze(i, "get", n), Ze(i, "get", a));
			let { has: o } = bt(i), s = t ? yt : e ? Ut : Ht;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && Ze(/* @__PURE__ */ L(t), "iterate", Je), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ L(n), i = /* @__PURE__ */ L(t);
			return e || (A(t, i) && Ze(r, "has", t), Ze(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ L(a), s = t ? yt : e ? Ut : Ht;
			return !e && Ze(o, "iterate", Je), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return s(n, e ? {
		add: St("add"),
		set: St("set"),
		delete: St("delete"),
		clear: St("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ L(this), r = bt(n), i = /* @__PURE__ */ L(e), a = !t && !/* @__PURE__ */ zt(e) && !/* @__PURE__ */ Rt(e) ? i : e;
			return r.has.call(n, a) || A(e, a) && r.has.call(n, e) || A(i, a) && r.has.call(n, i) || (n.add(a), Qe(n, "add", a, a)), this;
		},
		set(e, n) {
			t || /* @__PURE__ */ zt(n) || /* @__PURE__ */ Rt(n) || (n = /* @__PURE__ */ L(n));
			let r = /* @__PURE__ */ L(this), { has: i, get: a } = bt(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ L(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? A(n, s) && Qe(r, "set", e, n, s) : Qe(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ L(this), { has: n, get: r } = bt(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ L(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && Qe(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ L(this), t = e.size !== 0, n = e.clear();
			return t && Qe(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = xt(r, e, t);
	}), n;
}
function wt(e, t) {
	let n = Ct(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var Tt = { get: /* @__PURE__ */ wt(!1, !1) }, Et = { get: /* @__PURE__ */ wt(!1, !0) }, Dt = { get: /* @__PURE__ */ wt(!0, !1) }, Ot = /* @__PURE__ */ new WeakMap(), kt = /* @__PURE__ */ new WeakMap(), At = /* @__PURE__ */ new WeakMap(), jt = /* @__PURE__ */ new WeakMap();
function Mt(e) {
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
function Nt(e) {
	return /* @__PURE__ */ Rt(e) ? e : It(e, !1, gt, Tt, Ot);
}
// @__NO_SIDE_EFFECTS__
function Pt(e) {
	return It(e, !1, vt, Et, kt);
}
// @__NO_SIDE_EFFECTS__
function Ft(e) {
	return It(e, !0, _t, Dt, At);
}
function It(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Mt(S(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function Lt(e) {
	return /* @__PURE__ */ Rt(e) ? /* @__PURE__ */ Lt(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Rt(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function zt(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function Bt(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function L(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ L(t) : e;
}
function Vt(e) {
	return !u(e, "__v_skip") && Object.isExtensible(e) && M(e, "__v_skip", !0), e;
}
var Ht = (e) => v(e) ? /* @__PURE__ */ Nt(e) : e, Ut = (e) => v(e) ? /* @__PURE__ */ Ft(e) : e;
// @__NO_SIDE_EFFECTS__
function Wt(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function R(e) {
	return Kt(e, !1);
}
// @__NO_SIDE_EFFECTS__
function Gt(e) {
	return Kt(e, !0);
}
function Kt(e, t) {
	return /* @__PURE__ */ Wt(e) ? e : new qt(e, t);
}
var qt = class {
	constructor(e, t) {
		this.dep = new Ge(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ L(e), this._value = t ? e : Ht(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ zt(e) || /* @__PURE__ */ Rt(e);
		e = n ? e : /* @__PURE__ */ L(e), A(e, t) && (this._rawValue = e, this._value = n ? e : Ht(e), this.dep.trigger());
	}
};
function Jt(e) {
	e.dep && e.dep.trigger();
}
function Yt(e) {
	return /* @__PURE__ */ Wt(e) ? e.value : e;
}
var Xt = {
	get: (e, t, n) => t === "__v_raw" ? e : Yt(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ Wt(i) && !/* @__PURE__ */ Wt(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function Zt(e) {
	return /* @__PURE__ */ Lt(e) ? e : new Proxy(e, Xt);
}
var Qt = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new Ge(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = Ue - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && I !== this) return ke(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Fe(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function $t(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new Qt(r, i, n);
}
var en = {}, tn = /* @__PURE__ */ new WeakMap(), nn = void 0;
function rn(e, t = !1, n = nn) {
	if (n) {
		let t = tn.get(n);
		t || tn.set(n, t = []), t.push(e);
	}
}
function an(e, n, i = t) {
	let { immediate: a, deep: o, once: s, scheduler: l, augmentJob: u, call: f } = i, p = (e) => o ? e : /* @__PURE__ */ zt(e) || o === !1 || o === 0 ? on(e, 1) : on(e), m, g, _, v, y = !1, b = !1;
	if (/* @__PURE__ */ Wt(e) ? (g = () => e.value, y = /* @__PURE__ */ zt(e)) : /* @__PURE__ */ Lt(e) ? (g = () => p(e), y = !0) : d(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ Lt(e) || /* @__PURE__ */ zt(e)), g = () => e.map((e) => {
		if (/* @__PURE__ */ Wt(e)) return e.value;
		if (/* @__PURE__ */ Lt(e)) return p(e);
		if (h(e)) return f ? f(e, 2) : e();
	})) : g = h(e) ? n ? f ? () => f(e, 2) : e : () => {
		if (_) {
			Be();
			try {
				_();
			} finally {
				Ve();
			}
		}
		let t = nn;
		nn = m;
		try {
			return f ? f(e, 3, [v]) : e(v);
		} finally {
			nn = t;
		}
	} : r, n && o) {
		let e = g, t = o === !0 ? Infinity : o;
		g = () => on(e(), t);
	}
	let x = Ce(), S = () => {
		m.stop(), x && x.active && c(x.effects, m);
	};
	if (s && n) {
		let e = n;
		n = (...t) => {
			try {
				return e(...t);
			} finally {
				S();
			}
		};
	}
	let C = b ? Array(e.length).fill(en) : en, w = (e) => {
		if (m.flags & 1 && (m.dirty || e)) {
			if (n) {
				let t = m.run();
				if (e || o || y || (b ? t.some((e, t) => A(e, C[t])) : A(t, C))) {
					let e = nn;
					Be();
					try {
						_ && _(), nn = m;
						let e = [
							t,
							C === en ? void 0 : b && C[0] === en ? [] : C,
							v
						];
						C = t, f ? f(n, 3, e) : n(...e);
					} finally {
						nn = e, Ve();
					}
				}
			} else m.run();
		}
	};
	return u && u(w), m = new Te(g), m.scheduler = l ? () => l(w, !1) : w, v = (e) => rn(e, !1, m), _ = m.onStop = () => {
		let e = tn.get(m);
		if (e) {
			if (f) f(e, 4);
			else for (let t of e) t();
			tn.delete(m);
		}
	}, n ? a ? w(!0) : C = m.run() : l ? l(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function on(e, t = Infinity, n) {
	if (t <= 0 || !v(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ Wt(e)) on(e.value, t, n);
	else if (d(e)) for (let r = 0; r < e.length; r++) on(e[r], t, n);
	else if (p(e) || f(e)) e.forEach((e) => {
		on(e, t, n);
	});
	else if (C(e)) {
		for (let r in e) on(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && on(e[r], t, n);
	}
	return e;
}
// node_modules/.pnpm/@vue+runtime-core@3.5.44/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function sn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		ln(e, t, n);
	}
}
function cn(e, t, n, r) {
	if (h(e)) {
		let i = sn(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			ln(e, t, n);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(cn(e[a], t, n, r));
		return i;
	}
}
function ln(e, n, r, i = !0) {
	let a = n ? n.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = n && n.appContext.config || t;
	if (n) {
		let t = n.parent, i = n.proxy, a = `https://vuejs.org/error-reference/#runtime-${r}`;
		for (; t;) {
			let n = t.ec;
			if (n) {
				for (let t = 0; t < n.length; t++) if (n[t](e, i, a) === !1) return;
			}
			t = t.parent;
		}
		if (o) {
			Be(), sn(o, null, 10, [
				e,
				i,
				a
			]), Ve();
			return;
		}
	}
	un(e, r, a, i, s);
}
function un(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var dn = [], fn = -1, pn = [], mn = null, hn = 0, gn = /* @__PURE__ */ Promise.resolve(), _n = null;
function vn(e) {
	let t = _n || gn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function yn(e) {
	let t = fn + 1, n = dn.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = dn[r], a = Dn(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function bn(e) {
	if (!(e.flags & 1)) {
		let t = Dn(e), n = dn[dn.length - 1];
		!n || !(e.flags & 2) && t >= Dn(n) ? dn.push(e) : dn.splice(yn(t), 0, e), e.flags |= 1, xn();
	}
}
function xn() {
	_n ||= gn.then(On);
}
function Sn(e) {
	if (!d(e)) mn && e.id === -1 ? mn.splice(hn + 1, 0, e) : e.flags & 1 || (pn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) pn.push(e[t]);
	xn();
}
function Cn(e, t, n, r = fn + 1) {
	for (; r < dn.length; r++) {
		let n = dn[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			dn.splice(r, 1), r = e ? r - 1 : fn, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function wn(e, t, n = 0) {
	if (pn.length) {
		let e = pn, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < pn.length; i++) {
				let a = pn[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? pn[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => Dn(e) - Dn(t));
		if (pn.length = r, mn) {
			for (let e = 0; e < i.length; e++) mn.push(i[e]);
			return;
		}
		for (mn = i, hn = 0; hn < mn.length; hn++) {
			let e = mn[hn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		mn = null, hn = 0;
	}
}
var Tn = !1;
function En(e, t) {
	if (Tn) {
		e();
		return;
	}
	let n = t === void 0 ? void 0 : new Set(pn);
	e(), Tn = !0;
	try {
		Cn(void 0, t), wn(void 0, n, t);
	} finally {
		Tn = !1;
	}
}
var Dn = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function On(e) {
	try {
		for (fn = 0; fn < dn.length; fn++) {
			let e = dn[fn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), sn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; fn < dn.length; fn++) {
			let e = dn[fn];
			e && (e.flags &= -2);
		}
		fn = -1, dn.length = 0, wn(e), _n = null, (dn.length || pn.length) && On(e);
	}
}
var kn = null, An = null;
function jn(e) {
	let t = kn;
	return kn = e, An = e && e.type.__scopeId || null, t;
}
function Mn(e, t = kn, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && Vi(-1);
		let i = jn(t), a = Li.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = Li.length; e > a; e--) zi();
			jn(i), r._d && Vi(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function z(e, n) {
	if (kn === null) return e;
	let r = Sa(kn), i = e.dirs ||= [];
	for (let e = 0; e < n.length; e++) {
		let [a, o, s, c = t] = n[e];
		a && (h(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && on(o), i.push({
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
function Nn(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (Be(), cn(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), Ve());
	}
}
function Pn(e, t) {
	if (ca) {
		let n = ca.provides, r = ca.parent && ca.parent.provides;
		r === n && (n = ca.provides = Object.create(r)), n[e] = t;
	}
}
function Fn(e, t, n = !1) {
	let r = la();
	if (r || Ur) {
		let i = Ur ? Ur._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var In = /* @__PURE__ */ Symbol.for("v-scx"), Ln = () => Fn(In);
function Rn(e, t, n) {
	return zn(e, t, n);
}
function zn(e, n, i = t) {
	let { immediate: a, deep: o, flush: c, once: l } = i, u = s({}, i), d = n && a || !n && c !== "post", f;
	if (ha) {
		if (c === "sync") {
			let e = Ln();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = r, e.resume = r, e.pause = r, e;
		}
	}
	let p = ca;
	u.call = (e, t, n) => cn(e, p, t, n);
	let m = !1;
	c === "post" ? u.scheduler = (e) => {
		e.i = p, xi(e, p && p.suspense);
	} : c !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : bn(e);
	}), u.augmentJob = (e) => {
		n && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = an(e, n, u);
	return ha && (f ? f.push(h) : d && h()), h;
}
function Bn(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? Vn(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = fa(this), s = zn(i, a.bind(r), n);
	return o(), s;
}
function Vn(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Hn = /* @__PURE__ */ Symbol("_vte"), Un = (e) => e.__isTeleport, Wn = /* @__PURE__ */ Symbol("_leaveCb");
function Gn(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== Fi) {
			t = n;
			break;
		}
	}
	return t;
}
function Kn(e) {
	if (!nr(e)) return Un(e.type) && e.children ? Gn(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function qn(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		qn(Un(n.type) && Kn(n) || n, t);
	} else if (e.shapeFlag & 128) e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	else if (e.transition = t, e.type === V && d(e.children)) {
		let n = Xr(e.children, !1);
		n && qn(n, t);
	}
}
function Jn(e) {
	if (e.component) return Jn(e.component.subTree);
	if (e.type === V) {
		let t = d(e.children) && Xr(e.children, !1);
		return t ? Jn(t) : void 0;
	}
	if (e.type !== Fi) return e;
}
// @__NO_SIDE_EFFECTS__
function Yn(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function Xn(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function Zn(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var Qn = /* @__PURE__ */ new WeakMap();
function $n(e, n, r, a, o = !1) {
	if (d(e)) {
		e.forEach((e, t) => $n(e, n && (d(n) ? n[t] : n), r, a, o));
		return;
	}
	if (tr(a) && !o) {
		a.shapeFlag & 512 && a.type.__asyncResolved && a.component.subTree.component && $n(e, n, r, a.component.subTree);
		return;
	}
	let s = a.shapeFlag & 4 ? Sa(a.component) : a.el, l = o ? null : s, { i: f, r: p } = e, m = n && n.r, _ = f.refs === t ? f.refs = {} : f.refs, v = f.setupState, y = /* @__PURE__ */ L(v), b = v === t ? i : (e) => !Zn(_, e) && u(y, e), x = (e, t) => !(t && Zn(_, t));
	if (m != null && m !== p) {
		if (er(n), g(m)) _[m] = null, b(m) && (v[m] = null);
		else if (/* @__PURE__ */ Wt(m)) {
			let e = n;
			x(m, e.k) && (m.value = null), e.k && (_[e.k] = null);
		}
	}
	if (h(p)) sn(p, f, 12, [l, _]);
	else {
		let t = g(p), n = /* @__PURE__ */ Wt(p);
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
				} else t ? (_[p] = l, b(p) && (v[p] = l)) : n && (x(p, e.k) && (p.value = l), e.k && (_[e.k] = l));
			};
			if (l) {
				let t = () => {
					i(), Qn.delete(e);
				};
				t.id = -1, Qn.set(e, t), xi(t, r);
			} else er(e), i();
		}
	}
}
function er(e) {
	let t = Qn.get(e);
	t && (t.flags |= 8, Qn.delete(e));
}
ae().requestIdleCallback, ae().cancelIdleCallback;
var tr = (e) => !!e.type.__asyncLoader, nr = (e) => e.type.__isKeepAlive;
function rr(e, t) {
	ar(e, "a", t);
}
function ir(e, t) {
	ar(e, "da", t);
}
function ar(e, t, n = ca) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (sr(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) nr(e.parent.vnode) && or(r, t, n, e), e = e.parent;
	}
}
function or(e, t, n, r) {
	let i = sr(t, e, r, !0);
	mr(() => {
		c(r[t], i);
	}, n);
}
function sr(e, t, n = ca, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			Be();
			let i = fa(n), a = cn(t, n, e, r);
			return i(), Ve(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var cr = (e) => (t, n = ca) => {
	ha && e !== "sp" || sr(e, (...e) => t(...e), n);
}, lr = cr("bm"), ur = cr("m"), dr = cr("bu"), fr = cr("u"), pr = cr("bum"), mr = cr("um"), hr = cr("sp"), gr = cr("rtg"), _r = cr("rtc");
function vr(e, t = ca) {
	sr("ec", e, t);
}
var yr = /* @__PURE__ */ Symbol.for("v-ndc");
function B(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ Lt(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ zt(e), s = /* @__PURE__ */ Rt(e), e = et(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? Ut(Ht(e[n])) : Ht(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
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
var br = (e) => e ? ma(e) ? Sa(e) : br(e.parent) : null, xr = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => br(e.parent),
	$root: (e) => br(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Ar(e),
	$forceUpdate: (e) => e.f ||= () => {
		bn(e.update);
	},
	$nextTick: (e) => e.n ||= vn.bind(e.proxy),
	$watch: (e) => Bn.bind(e)
}), Sr = (e, n) => e !== t && !e.__isScriptSetup && u(e, n), Cr = {
	get({ _: e }, n) {
		if (n === "__v_skip") return !0;
		let { ctx: r, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (n[0] !== "$") {
			let e = s[n];
			if (e !== void 0) switch (e) {
				case 1: return i[n];
				case 2: return a[n];
				case 4: return r[n];
				case 3: return o[n];
			}
			else if (Sr(i, n)) return s[n] = 1, i[n];
			else if (a !== t && u(a, n)) return s[n] = 2, a[n];
			else if (u(o, n)) return s[n] = 3, o[n];
			else if (r !== t && u(r, n)) return s[n] = 4, r[n];
			else Tr && (s[n] = 0);
		}
		let d = xr[n], f, p;
		if (d) return n === "$attrs" && Ze(e.attrs, "get", ""), d(e);
		if ((f = c.__cssModules) && (f = f[n])) return f;
		if (r !== t && u(r, n)) return s[n] = 4, r[n];
		if (p = l.config.globalProperties, u(p, n)) return p[n];
	},
	set({ _: e }, n, r) {
		let { data: i, setupState: a, ctx: o } = e;
		return Sr(a, n) ? (a[n] = r, !0) : i !== t && u(i, n) ? (i[n] = r, !0) : u(e.props, n) || n[0] === "$" && n.slice(1) in e ? !1 : (o[n] = r, !0);
	},
	has({ _: { data: e, setupState: n, accessCache: r, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(r[c] || e !== t && c[0] !== "$" && u(e, c) || Sr(n, c) || u(o, c) || u(i, c) || u(xr, c) || u(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function wr(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var Tr = !0;
function Er(e) {
	let t = Ar(e), n = e.proxy, i = e.ctx;
	Tr = !1, t.beforeCreate && Or(t.beforeCreate, e, "bc");
	let { data: a, computed: o, methods: s, watch: c, provide: l, inject: u, created: f, beforeMount: p, mounted: m, beforeUpdate: g, updated: _, activated: y, deactivated: b, beforeDestroy: x, beforeUnmount: S, destroyed: C, unmounted: w, render: T, renderTracked: ee, renderTriggered: te, errorCaptured: E, serverPrefetch: D, expose: O, inheritAttrs: ne, components: k, directives: A, filters: j } = t;
	if (u && Dr(u, i, null), s) for (let e in s) {
		let t = s[e];
		h(t) && (i[e] = t.bind(n));
	}
	if (a) {
		let t = a.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ Nt(t));
	}
	if (Tr = !0, o) for (let e in o) {
		let t = o[e], a = q({
			get: h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : r,
			set: !h(t) && h(t.set) ? t.set.bind(n) : r
		});
		Object.defineProperty(i, e, {
			enumerable: !0,
			configurable: !0,
			get: () => a.value,
			set: (e) => a.value = e
		});
	}
	if (c) for (let e in c) kr(c[e], i, n, e);
	if (l) {
		let e = h(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			Pn(t, e[t]);
		});
	}
	f && Or(f, e, "c");
	function M(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (M(lr, p), M(ur, m), M(dr, g), M(fr, _), M(rr, y), M(ir, b), M(vr, E), M(_r, ee), M(gr, te), M(pr, S), M(mr, w), M(hr, D), d(O)) {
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
	T && e.render === r && (e.render = T), ne != null && (e.inheritAttrs = ne), k && (e.components = k), A && (e.directives = A), D && Xn(e);
}
function Dr(e, t, n = r) {
	d(e) && (e = Fr(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? Fn(r.from || n, r.default, !0) : Fn(r.from || n) : Fn(r), /* @__PURE__ */ Wt(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function Or(e, t, n) {
	cn(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function kr(e, t, n, r) {
	let i = r.includes(".") ? Vn(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && Rn(i, n);
	} else if (h(e)) Rn(i, e.bind(n));
	else if (v(e)) {
		if (d(e)) e.forEach((e) => kr(e, t, n, r));
		else {
			let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
			h(r) && Rn(i, r, e);
		}
	}
}
function Ar(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => jr(c, e, o, !0)), jr(c, t, o)), v(t) && a.set(t, c), c;
}
function jr(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && jr(e, a, n, !0), i && i.forEach((t) => jr(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = Mr[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Mr = {
	data: Nr,
	props: Rr,
	emits: Rr,
	methods: Lr,
	computed: Lr,
	beforeCreate: Ir,
	created: Ir,
	beforeMount: Ir,
	mounted: Ir,
	beforeUpdate: Ir,
	updated: Ir,
	beforeDestroy: Ir,
	beforeUnmount: Ir,
	destroyed: Ir,
	unmounted: Ir,
	activated: Ir,
	deactivated: Ir,
	errorCaptured: Ir,
	serverPrefetch: Ir,
	components: Lr,
	directives: Lr,
	watch: zr,
	provide: Nr,
	inject: Pr
};
function Nr(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function Pr(e, t) {
	return Lr(Fr(e), Fr(t));
}
function Fr(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function Ir(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function Lr(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Rr(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), wr(e), wr(t ?? {})) : t;
}
function zr(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = s(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = Ir(e[r], t[r]);
	return n;
}
function Br() {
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
var Vr = 0;
function Hr(e, t) {
	return function(n, r = null) {
		h(n) || (n = s({}, n)), r != null && !v(r) && (r = null);
		let i = Br(), a = /* @__PURE__ */ new WeakSet(), o = [], c = !1, l = i.app = {
			_uid: Vr++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: wa,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && h(e.install) ? (a.add(e), e.install(l, ...t)) : h(e) && (a.add(e), e(l, ...t))), l;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), l;
			},
			component(e, t) {
				return t ? (i.components[e] = t, l) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, l) : i.directives[e];
			},
			mount(a, o, s) {
				if (!c) {
					let u = l._ceVNode || Ji(n, r);
					return u.appContext = i, s === !0 ? s = "svg" : s === !1 && (s = void 0), o && t ? t(u, a) : e(u, a, s), c = !0, l._container = a, a.__vue_app__ = l, Sa(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				c && (cn(o, l._instance, 16), e(null, l._container), delete l._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, l;
			},
			runWithContext(e) {
				let t = Ur;
				Ur = l;
				try {
					return e();
				} finally {
					Ur = t;
				}
			}
		};
		return l;
	};
}
var Ur = null, Wr = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${E(t)}Modifiers`] || e[`${O(t)}Modifiers`];
function Gr(e, n, ...r) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || t, a = r, o = n.startsWith("update:"), s = o && Wr(i, n.slice(7));
	s && (s.trim && (a = r.map((e) => g(e) ? e.trim() : e)), s.number && (a = a.map(re)));
	let c, l = i[c = k(n)] || i[c = k(E(n))];
	!l && o && (l = i[c = k(O(n))]), l && cn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, cn(u, e, 6, a);
	}
}
var Kr = /* @__PURE__ */ new WeakMap();
function qr(e, t, n = !1) {
	let r = n ? Kr : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = qr(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function Jr(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, O(t)) || u(e, t));
}
function Yr(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = jn(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = $i(u.call(t, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = $i(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : Zr(c);
		}
	} catch (t) {
		Li.length = 0, ln(t, e, 1), v = Ji(Fi);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = Qr(y, a)), b = Zi(b, y, !1, !0));
	}
	return n.dirs && (b = Zi(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && qn(Un(b.type) && Kn(b) || b, n.transition), v = b, jn(_), v;
}
function Xr(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (Wi(r)) {
			if (r.type !== Fi || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var Zr = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, Qr = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function $r(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? ei(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (ti(o, r, n) && !Jr(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || ei(r, o, l) : !!o;
	return !1;
}
function ei(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || ti(t, e, a) && !Jr(n, a)) return !0;
	}
	return !1;
}
function ti(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !ge(r, i) : r !== i;
}
function ni({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var ri = {}, ii = () => Object.create(ri), ai = (e) => Object.getPrototypeOf(e) === ri;
function oi(e, t, n, r = !1) {
	let i = {}, a = ii();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), ci(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Pt(i) : e.type.props ? i : a, e.attrs = a;
}
function si(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ L(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (Jr(e.emitsOptions, o)) continue;
				let d = t[o];
				if (c) {
					if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
					else {
						let t = E(o);
						i[t] = li(c, s, t, d, e, !1);
					}
				} else d !== a[o] && (a[o] = d, l = !0);
			}
		}
	} else {
		ci(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) t && (u(t, a) || (r = O(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = li(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
	}
	l && Qe(e.attrs, "set", "");
}
function ci(e, n, r, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (n) for (let t in n) {
		if (T(t)) continue;
		let l = n[t], d;
		a && u(a, d = E(t)) ? !o || !o.includes(d) ? r[d] = l : (c ||= {})[d] = l : Jr(e.emitsOptions, t) || t in i && l === i[t] || (i[t] = l, s = !0);
	}
	if (o) {
		let n = /* @__PURE__ */ L(r), i = c || t;
		for (let t = 0; t < o.length; t++) {
			let s = o[t];
			r[s] = li(a, n, s, i[s], e, !u(i, s));
		}
	}
	return s;
}
function li(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = fa(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === O(n)) && (r = !0));
	}
	return r;
}
var ui = /* @__PURE__ */ new WeakMap();
function di(e, r, i = !1) {
	let a = i ? ui : r.propsCache, o = a.get(e);
	if (o) return o;
	let c = e.props, l = {}, f = [], p = !1;
	if (!h(e)) {
		let t = (e) => {
			p = !0;
			let [t, n] = di(e, r, !0);
			s(l, t), n && f.push(...n);
		};
		!i && r.mixins.length && r.mixins.forEach(t), e.extends && t(e.extends), e.mixins && e.mixins.forEach(t);
	}
	if (!c && !p) return v(e) && a.set(e, n), n;
	if (d(c)) for (let e = 0; e < c.length; e++) {
		let n = E(c[e]);
		fi(n) && (l[n] = t);
	}
	else if (c) for (let e in c) {
		let t = E(e);
		if (fi(t)) {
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
	let m = [l, f];
	return v(e) && a.set(e, m), m;
}
function fi(e) {
	return e[0] !== "$" && !T(e);
}
var pi = (e) => e === "_" || e === "_ctx" || e === "$stable", mi = (e) => d(e) ? e.map($i) : [$i(e)], hi = (e, t, n) => {
	if (t._n) return t;
	let r = Mn((...e) => mi(t(...e)), n);
	return r._c = !1, r;
}, gi = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (pi(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = hi(n, i, r);
		else if (i != null) {
			let e = mi(i);
			t[n] = () => e;
		}
	}
}, _i = (e, t) => {
	let n = mi(t);
	e.slots.default = () => n;
}, vi = (e, t, n) => {
	for (let r in t) (n || !pi(r)) && (e[r] = t[r]);
}, yi = (e, t, n) => {
	let r = e.slots = ii();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (vi(r, t, n), n && M(r, "_", e, !0)) : gi(t, r);
	} else t && _i(e, t);
}, bi = (e, n, r) => {
	let { vnode: i, slots: a } = e, o = !0, s = t;
	if (i.shapeFlag & 32) {
		let e = n._;
		e ? r && e === 1 ? o = !1 : vi(a, n, r) : (o = !n.$stable, gi(n, a)), s = n;
	} else n && (_i(e, n), s = { default: 1 });
	if (o) for (let e in a) !pi(e) && s[e] == null && delete a[e];
}, xi = Ni;
function Si(e) {
	return Ci(e);
}
function Ci(e, i) {
	let a = ae();
	a.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = r, insertStaticContent: _ } = e, v = (e, t, r, i = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !Gi(e, t) && (i = me(e), P(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === n && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case Pi:
				y(e, t, r, i);
				break;
			case Fi:
				b(e, t, r, i);
				break;
			case Ii:
				e ?? x(t, r, i, s);
				break;
			case V:
				k(e, t, r, i, a, o, s, c, l);
				break;
			default: f & 1 ? w(e, t, r, i, a, o, s, c, l) : f & 6 ? A(e, t, r, i, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, r, i, a, o, s, c, l, ge);
		}
		d != null && a ? $n(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && $n(e.ref, null, o, e, !0);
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
	}, S = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, C = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, w = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) ee(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), D(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, ee = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && E(e.children, d, null, r, i, wi(e, a), s, u), _ && Nn(e, null, r, "created"), te(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !T(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && ra(f, r, e);
		}
		_ && Nn(e, null, r, "beforeMount");
		let v = Ei(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && xi(() => {
			try {
				f && ra(f, r, e), v && g.enter(d), _ && Nn(e, null, r, "mounted");
			} finally {}
		}, i);
	}, te = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Mi(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				te(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, E = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? ea(e[l]) : $i(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, D = (e, n, r, i, a, o, s) => {
		let l = n.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = n;
		u |= e.patchFlag & 16;
		let m = e.props || t, h = n.props || t, g;
		if (r && Ti(r, !1), (g = h.onVnodeBeforeUpdate) && ra(g, r, n, e), f && Nn(n, e, r, "beforeUpdate"), r && Ti(r, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? O(e.dynamicChildren, d, l, r, i, wi(n, a), o) : s || oe(e, n, l, null, r, i, wi(n, a), o, !1), u > 0) {
			if (u & 16) ne(l, m, h, r, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = n.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let n = e[t], i = m[n], o = h[n];
					(o !== i || n === "value") && c(l, n, i, o, a, r);
				}
			}
			u & 1 && e.children !== n.children && p(l, n.children);
		} else !s && d == null && ne(l, m, h, r, a);
		((g = h.onVnodeUpdated) || f) && xi(() => {
			g && ra(g, r, n, e), f && Nn(n, e, r, "updated");
		}, i);
	}, O = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el || ji(c), d = u && (c.type === V || !Gi(c, l) || c.shapeFlag & 198) ? m(u) : n;
			v(c, l, d, null, r, i, a, o, !0);
		}
	}, ne = (e, n, r, i, a) => {
		if (n !== r) {
			if (n !== t) for (let t in n) !T(t) && !(t in r) && c(e, t, n[t], null, a, i);
			for (let t in r) {
				if (T(t)) continue;
				let o = r[t], s = n[t];
				o !== s && t !== "value" && c(e, t, s, o, a, i);
			}
			"value" in r && c(e, "value", n.value, r.value, a);
		}
	}, k = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), E(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (O(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && Di(e, t, !0)) : oe(e, t, n, f, i, a, s, c, l);
	}, A = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : M(t, n, r, i, a, o, c) : re(e, t, c);
	}, M = (e, t, n, r, i, a, o) => {
		let s = e.component = sa(e, r, i);
		if (nr(e) && (s.ctx.renderer = ge), ga(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, ie, o, a), !e.el) {
				let r = s.subTree = Ji(Fi);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else ie(s, e, t, n, i, a, o);
	}, re = (e, t, n) => {
		let r = t.component = e.component;
		if ($r(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, t.placeholder = e.placeholder, N(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
	}, ie = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = ki(e);
					if (n) {
						t && (t.el = c.el, N(e, t, o)), n.asyncDep.then(() => {
							xi(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				Ti(e, !1), t ? (t.el = c.el, N(e, t, o)) : t = c, n && j(n), (d = t.props && t.props.onVnodeBeforeUpdate) && ra(d, s, t, c), Ti(e, !0);
				let f = Yr(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), me(p), e, i, a), t.el = f.el, u === null && ni(e, f.el), r && xi(r, i), (d = t.props && t.props.onVnodeUpdated) && xi(() => ra(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = tr(t);
				if (Ti(e, !1), l && j(l), !m && (o = c && c.onVnodeBeforeMount) && ra(o, d, t), Ti(e, !0), s && ve) {
					let t = () => {
						e.subTree = Yr(e), ve(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = Yr(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && xi(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					xi(() => ra(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && tr(d.vnode) && d.vnode.shapeFlag & 256) && e.a && xi(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Te(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => bn(u), Ti(e, !0), l();
	}, N = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, si(e, t.props, r, n), bi(e, t.children, n), Be(), Cn(e), Ve();
	}, oe = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				ce(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				se(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && pe(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? ce(l, d, n, r, i, a, o, s, c) : pe(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && E(d, n, r, i, a, o, s, c));
	}, se = (e, t, r, i, a, o, s, c, l) => {
		e ||= n, t ||= n;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let n = t[p] = l ? ea(t[p]) : $i(t[p]);
			v(e[p], n, r, null, a, o, s, c, l);
		}
		u > d ? pe(e, a, o, !0, !1, f) : E(t, r, i, a, o, s, c, l, f);
	}, ce = (e, t, r, i, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let n = e[u], i = t[u] = l ? ea(t[u]) : $i(t[u]);
			if (Gi(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let n = e[f], i = t[p] = l ? ea(t[p]) : $i(t[p]);
			if (Gi(n, i)) v(n, i, r, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, n = e < d ? t[e].el : i;
				for (; u <= p;) v(null, t[u] = l ? ea(t[u]) : $i(t[u]), r, n, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) P(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? ea(t[u]) : $i(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let n = e[u];
				if (y >= b) {
					P(n, a, o, !0);
					continue;
				}
				let i;
				if (n.key != null) i = g.get(n.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && Gi(n, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? P(n, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(n, t[i], r, null, a, o, s, c, l), y++);
			}
			let w = x ? Oi(C) : n;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, n = t[e], f = t[e + 1], p = e + 1 < d ? f.el || ji(f) : i;
				C[u] === 0 ? v(null, n, r, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? le(n, r, p, 2) : _--);
			}
		}
	}, le = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) le(e.component.subTree, t, n, r);
		else if (d & 128) e.suspense.move(t, n, r);
		else if (d & 64) c.move(e, t, n, ge);
		else if (c === V) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) le(u[e], t, n, r);
			o(e.anchor, t, n);
		} else if (c === Ii) S(e, t, n);
		else if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[Wn] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), xi(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[Wn];
					a._isLeaving && a[Wn](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, P = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (Be(), $n(s, null, n, e, !0), Ve()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !tr(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && ra(_, t, e), u & 6) fe(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && Nn(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, ge, r) : l && !l.hasOnce && (a !== V || d > 0 && d & 64) ? pe(l, t, n, !1, !0) : (a === V && d & 384 || !i && u & 16) && pe(c, t, n), r && ue(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && xi(() => {
			_ && ra(_, t, e), h && Nn(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, ue = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e, a = t === V;
		if (a && !i) {
			de(n, r);
			return;
		}
		if (t === Ii) {
			C(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let o = a ? Jn(e) : e, c = () => {
			a ? m(n) && de(n, r) : s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (o && o.shapeFlag & 1 && i && !i.persisted) {
			let { leave: e, delayLeave: t } = i, n = o.el, r = () => e(n, c);
			t ? t(n, c, r) : r();
		} else c();
	}, de = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, fe = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Ai(c), Ai(l), r && j(r), i.stop(), a ? (a.flags |= 8, P(o, e, t, n)) : e.vnode.el && o && (o.transition = e.vnode.transition, P(o, e, t, n)), s && xi(s, t), xi(() => {
			e.isUnmounted = !0;
		}, t);
	}, pe = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) P(e[o], t, n, r, i);
	}, me = (e) => {
		if (e.shapeFlag & 6) return me(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Hn];
		return n ? h(n) : t;
	}, he = (e, t, n) => {
		En(() => {
			e == null ? t._vnode && P(t._vnode, null, null, !0) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
		}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : oa());
	}, ge = {
		p: v,
		um: P,
		m: le,
		r: ue,
		mt: M,
		mc: E,
		pc: oe,
		pbc: O,
		n: me,
		o: e
	}, _e, ve;
	return i && ([_e, ve] = i(ge)), {
		render: he,
		hydrate: _e,
		createApp: Hr(he, _e)
	};
}
function wi({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ti({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function Ei(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Di(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = ea(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Di(t, a)), a.type === Pi && (a.patchFlag === -1 && (a = i[e] = ea(a)), a.el = t.el), a.type === Fi && !a.el && (a.el = t.el);
	}
}
function Oi(e) {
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
function ki(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : ki(t);
}
function Ai(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function ji(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? ji(t.subTree) : null;
}
var Mi = (e) => e.__isSuspense;
function Ni(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : Sn(e);
}
var V = /* @__PURE__ */ Symbol.for("v-fgt"), Pi = /* @__PURE__ */ Symbol.for("v-txt"), Fi = /* @__PURE__ */ Symbol.for("v-cmt"), Ii = /* @__PURE__ */ Symbol.for("v-stc"), Li = [], Ri = null;
function H(e = !1) {
	Li.push(Ri = e ? null : []);
}
function zi() {
	Li.pop(), Ri = Li[Li.length - 1] || null;
}
var Bi = 1;
function Vi(e, t = !1) {
	Bi += e, e < 0 && Ri && t && (Ri.hasOnce = !0);
}
function Hi(e) {
	return e.dynamicChildren = Bi > 0 ? Ri || n : null, zi(), Bi > 0 && Ri && Ri.push(e), e;
}
function U(e, t, n, r, i, a) {
	return Hi(W(e, t, n, r, i, a, !0));
}
function Ui(e, t, n, r, i) {
	return Hi(Ji(e, t, n, r, i, !0));
}
function Wi(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function Gi(e, t) {
	return e.type === t.type && e.key === t.key;
}
var Ki = ({ key: e }) => e ?? null, qi = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ Wt(e) || h(e) ? {
	i: kn,
	r: e,
	k: t,
	f: !!n
} : e);
function W(e, t = null, n = null, r = 0, i = null, a = e === V ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && Ki(t),
		ref: t && qi(t),
		scopeId: An,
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
		ctx: kn
	};
	return s ? (ta(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), Bi > 0 && !o && Ri && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && Ri.push(c), c;
}
var Ji = Yi;
function Yi(e, t = null, n = null, r = 0, i = null, a = !1) {
	if (e && e !== yr || (e = Fi), Wi(e)) {
		let r = Zi(e, t, !0);
		return n && ta(r, n), Bi > 0 && !a && Ri && (r.shapeFlag & 6 ? Ri[Ri.indexOf(e)] = r : Ri.push(r)), r.patchFlag = -2, r;
	}
	if (Ca(e) && (e = e.__vccOpts), t) {
		t = Xi(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = P(e)), v(n) && (/* @__PURE__ */ Bt(n) && !d(n) && (n = s({}, n)), t.style = N(n));
	}
	let o = g(e) ? 1 : Mi(e) ? 128 : Un(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return W(e, t, n, r, i, o, a, !0);
}
function Xi(e) {
	return e ? /* @__PURE__ */ Bt(e) || ai(e) ? s({}, e) : e : null;
}
function Zi(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? na(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && Ki(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(qi(t)) : [a, qi(t)] : qi(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== V ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && Zi(e.ssContent),
		ssFallback: e.ssFallback && Zi(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && qn(u, c.clone(u)), u;
}
function G(e = " ", t = 0) {
	return Ji(Pi, null, e, t);
}
function Qi(e, t) {
	let n = Ji(Ii, null, e);
	return n.staticCount = t, n;
}
function K(e = "", t = !1) {
	return t ? (H(), Ui(Fi, null, e)) : Ji(Fi, null, e);
}
function $i(e) {
	return e == null || typeof e == "boolean" ? Ji(Fi) : d(e) ? Ji(V, null, e.slice()) : Wi(e) ? ea(e) : Ji(Pi, null, String(e));
}
function ea(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : Zi(e);
}
function ta(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), ta(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !ai(t) ? t._ctx = kn : r === 3 && kn && (kn.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			ta(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: kn
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [G(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function na(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = P([t.class, r.class]));
		else if (e === "style") t.style = N([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function ra(e, t, n, r = null) {
	cn(e, t, 7, [n, r]);
}
var ia = Br(), aa = 0;
function oa() {
	return aa;
}
function sa(e, n, r) {
	let i = e.type, a = (n ? n.appContext : e.appContext) || ia, o = {
		uid: aa++,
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
		scope: new Se(!0),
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
		propsOptions: di(i, a),
		emitsOptions: qr(i, a),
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
	return o.ctx = { _: o }, o.root = n ? n.root : o, o.emit = Gr.bind(null, o), e.ce && e.ce(o), o;
}
var ca = null, la = () => ca || kn, ua, da;
{
	let e = ae(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	ua = t("__VUE_INSTANCE_SETTERS__", (e) => ca = e), da = t("__VUE_SSR_SETTERS__", (e) => ha = e);
}
var fa = (e) => {
	let t = ca;
	return ua(e), e.scope.on(), () => {
		e.scope.off(), ua(t);
	};
}, pa = () => {
	ca && ca.scope.off(), ua(null);
};
function ma(e) {
	return e.vnode.shapeFlag & 4;
}
var ha = !1;
function ga(e, t = !1, n = !1) {
	t && da(t);
	let { props: r, children: i } = e.vnode, a = ma(e);
	oi(e, r, a, t), yi(e, i, n || t);
	let o = a ? _a(e, t) : void 0;
	return t && da(!1), o;
}
function _a(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, Cr);
	let { setup: r } = n;
	if (r) {
		Be();
		let n = e.setupContext = r.length > 1 ? xa(e) : null, i = fa(e), a = sn(r, e, 0, [e.props, n]), o = y(a);
		if (Ve(), i(), (o || e.sp) && !tr(e) && Xn(e), o) {
			if (a.then(pa, pa), t) return a.then((n) => {
				da(!0);
				try {
					va(e, n, t);
				} finally {
					da(!1);
				}
			}).catch((t) => {
				ln(t, e, 0);
			});
			e.asyncDep = a;
		} else va(e, a, t);
	} else ya(e, t);
}
function va(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = Zt(t)), ya(e, n);
}
function ya(e, t, n) {
	let i = e.type;
	e.render ||= i.render || r;
	{
		let t = fa(e);
		Be();
		try {
			Er(e);
		} finally {
			Ve(), t();
		}
	}
}
var ba = { get(e, t) {
	return Ze(e, "get", ""), e[t];
} };
function xa(e) {
	return {
		attrs: new Proxy(e.attrs, ba),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Sa(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(Zt(Vt(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in xr) return xr[n](e);
		},
		has(e, t) {
			return t in e || t in xr;
		}
	}) : e.proxy;
}
function Ca(e) {
	return h(e) && "__vccOpts" in e;
}
var q = (e, t) => /* @__PURE__ */ $t(e, t, ha), wa = "3.5.44", Ta = void 0, Ea = typeof window < "u" && window.trustedTypes;
if (Ea) try {
	Ta = /* @__PURE__ */ Ea.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var Da = Ta ? (e) => Ta.createHTML(e) : (e) => e, Oa = "http://www.w3.org/2000/svg", ka = "http://www.w3.org/1998/Math/MathML", Aa = typeof document < "u" ? document : null, ja = Aa && /* @__PURE__ */ Aa.createElement("template"), Ma = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? Aa.createElementNS(Oa, e) : t === "mathml" ? Aa.createElementNS(ka, e) : n ? Aa.createElement(e, { is: n }) : Aa.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => Aa.createTextNode(e),
	createComment: (e) => Aa.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => Aa.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			ja.innerHTML = Da(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = ja.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, Na = /* @__PURE__ */ Symbol("_vtc");
function Pa(e, t, n) {
	let r = e[Na];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Fa = /* @__PURE__ */ Symbol("_vod"), Ia = /* @__PURE__ */ Symbol("_vsh"), La = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[Fa] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Ra(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), Ra(e, !0), r.enter(e)) : r.leave(e, () => {
			Ra(e, !1);
		}) : Ra(e, t));
	},
	beforeUnmount(e, { value: t }) {
		Ra(e, t);
	}
};
function Ra(e, t) {
	e.style.display = t ? e[Fa] : "none", e[Ia] = !t;
}
var za = /* @__PURE__ */ Symbol(""), Ba = /(?:^|;)\s*display\s*:/;
function Va(e, t, n) {
	let r = e.style, i = g(n), a = !1;
	if (n && !i) {
		if (t) {
			if (g(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? Ua(r, t, "");
			}
			else for (let e in t) n[e] ?? Ua(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Ua(r, i, "") : qa(e, i, !g(t) && t ? t[i] : void 0, o) || Ua(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[za];
			e && (n += ";" + e), r.cssText = n, a = Ba.test(n);
		}
	} else t && e.removeAttribute("style");
	Fa in e && (i && t === n || (e[Fa] = a ? r.display : ""), e[Ia] && (r.display = "none"));
}
var Ha = /\s*!important$/;
function Ua(e, t, n) {
	if (d(n)) n.forEach((n) => Ua(e, t, n));
	else if (n ??= "", t.startsWith("--")) Ha.test(n) ? e.setProperty(t, n.replace(Ha, ""), "important") : e.setProperty(t, n);
	else {
		let r = Ka(e, t);
		Ha.test(n) ? e.setProperty(O(r), n.replace(Ha, ""), "important") : e[r] = n;
	}
}
var Wa = [
	"Webkit",
	"Moz",
	"ms"
], Ga = {};
function Ka(e, t) {
	let n = Ga[t];
	if (n) return n;
	let r = E(t);
	if (r !== "filter" && r in e) return Ga[t] = r;
	r = ne(r);
	for (let n = 0; n < Wa.length; n++) {
		let i = Wa[n] + r;
		if (i in e) return Ga[t] = i;
	}
	return t;
}
function qa(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var Ja = "http://www.w3.org/1999/xlink";
function Ya(e, t, n, r, i, a = ue(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Ja, t.slice(6, t.length)) : e.setAttributeNS(Ja, t, n) : n == null || a && !de(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function Xa(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? Da(n) : n);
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
		r === "boolean" ? n = de(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function Za(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function Qa(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var $a = /* @__PURE__ */ Symbol("_vei");
function eo(e, t, n, r, i = null) {
	let a = e[$a] || (e[$a] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = ro(t);
		r ? Za(e, n, a[t] = so(r, i), s) : o && (Qa(e, n, o, s), a[t] = void 0);
	}
}
var to = /(Once|Passive|Capture)$/, no = /^on:?(?:Once|Passive|Capture)$/;
function ro(e) {
	let t, n;
	for (; (n = e.match(to)) && !no.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : O(e.slice(2)), t];
}
var io = 0, ao = /* @__PURE__ */ Promise.resolve(), oo = () => io ||= (ao.then(() => io = 0), Date.now());
function so(e, t) {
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
				e && cn(e, t, 5, a);
			}
		} else cn(r, t, 5, [e]);
	};
	return n.value = e, n.attached = oo(), n;
}
var co = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, lo = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? Pa(e, r, c) : t === "style" ? Va(e, n, r) : a(t) ? o(t) || eo(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : uo(e, t, r, c)) ? (Xa(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || Ya(e, t, r, c, s, t !== "value")) : e._isVueCE && (fo(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? Xa(e, E(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Ya(e, t, r, c));
};
function uo(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && co(t) && h(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return co(t) && g(n) ? !1 : t in e;
}
function fo(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = E(t);
	return Array.isArray(n) ? n.some((e) => E(e) === r) : Object.keys(n).some((e) => E(e) === r);
}
var po = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => j(t, e) : t;
};
function mo(e) {
	e.target.composing = !0;
}
function ho(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var go = /* @__PURE__ */ Symbol("_assign"), _o = /* @__PURE__ */ Symbol("_initialValue");
function vo(e, t, n) {
	return t && (e = e.trim()), n && (e = re(e)), e;
}
var J = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[_o] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[_o] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[go] = po(i);
		let a = r || i.props && i.props.type === "number";
		Za(e, t ? "change" : "input", (t) => {
			t.target.composing || e[go](vo(e.value, n, a));
		}), (n || a) && Za(e, "change", () => {
			e.value = vo(e.value, n, a);
		}), t || (Za(e, "compositionstart", mo), Za(e, "compositionend", ho), Za(e, "change", ho));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[_o];
		delete e[_o], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[go](vo(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[go] = po(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? re(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, yo = {
	created(e, { value: t }, n) {
		e.checked = ge(t, n.props.value), e[go] = po(n), Za(e, "change", () => {
			e[go](Co(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[go] = po(r), t !== n && (e.checked = ge(t, r.props.value));
	}
}, bo = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, Za(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? re(Co(e)) : Co(e)), r = e.multiple, i = r ? p(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? d(i) ? t.slice() : t : i];
			try {
				e[go](i);
			} finally {
				vn(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[go] = po(r);
	},
	mounted(e, { value: t }) {
		So(e, t);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[go] = po(n);
	},
	updated(e, { value: t }) {
		let n = e._pendingValue;
		e._pendingValue = void 0, n && n[0] === e.multiple && xo(t, n[1], n[0]) || So(e, t);
	}
};
function xo(e, t, n) {
	if (!n || d(e)) return ge(e, t);
	if (p(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function So(e, t) {
	let n = e.multiple, r = d(t);
	if (!n || r || p(t)) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = Co(a);
			if (n) {
				if (r) {
					let e = typeof o;
					a.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(o)) : _e(t, o) > -1;
				} else a.selected = t.has(o);
			} else if (ge(Co(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function Co(e) {
	return "_value" in e ? e._value : e.value;
}
var wo = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], To = {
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
	exact: (e, t) => wo.some((n) => e[`${n}Key`] && !t.includes(n))
}, Eo = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = To[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, Do = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, Oo = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = O(n.key);
		if (t.some((e) => e === r || Do[e] === r)) return e(n);
	}));
}, ko = /* @__PURE__ */ s({ patchProp: lo }, Ma), Ao;
function jo() {
	return Ao ||= Si(ko);
}
var Mo = ((...e) => {
	let t = jo().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = Po(e);
		if (!r) return;
		let i = t._component;
		h(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, No(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
});
function No(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function Po(e) {
	return g(e) ? document.querySelector(e) : e;
}
// src/mock/data.ts
var Fo = [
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
], Io = [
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
], Lo = [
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
], Ro = {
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
}, zo = /* @__PURE__ */ R(!1), Bo = /* @__PURE__ */ Gt(), Vo = q(() => !!(Bo.value?.callWS && Bo.value.connected !== !1)), Ho = {
	embedded: zo,
	connected: Vo,
	setEmbedded(e) {
		zo.value = e;
	},
	setHass(e) {
		Bo.value = e, Jt(Bo);
	},
	connection() {
		return Vo.value ? Bo.value : void 0;
	},
	isConnected() {
		return Vo.value;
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
}, Uo = new class {
	lights = Io;
	areas = Fo;
	z2mSwitches = Lo;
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
		let t = Ho.connection();
		if (!t) throw Error("Home Assistant connection is not available");
		let [n, r, i] = await Promise.all([
			Ho.listZ2mSwitches(),
			t.callWS({ type: "config/entity_registry/list" }),
			t.callWS({ type: "config/area_registry/list" })
		]);
		if (!Ho.isConnected() || !e()) throw Error("Home Assistant connection changed while loading");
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
function Wo(e, t, n) {
	let r = Math.floor((Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) - Date.UTC(e.getFullYear(), 0, 0)) / 864e5), i = 2 * Math.PI / 365 * (r - 1), a = 229.18 * (75e-6 + .001868 * Math.cos(i) - .032077 * Math.sin(i) - .014615 * Math.cos(2 * i) - .040849 * Math.sin(2 * i));
	return {
		declination: (.006918 - .399912 * Math.cos(i) + .070257 * Math.sin(i) - .006758 * Math.cos(2 * i) + 907e-6 * Math.sin(2 * i) - .002697 * Math.cos(3 * i) + .00148 * Math.sin(3 * i)) * 180 / Math.PI,
		equationOfTime: a
	};
}
function Go(e, t) {
	return 720 - 4 * t - Wo(e, 0, t).equationOfTime;
}
function Ko(e, t, n, r, i = "rising") {
	let { declination: a } = Wo(e, t, n), o = Math.PI / 180, s = t * o, c = a * o, l = r * o, u = (Math.sin(l) - Math.sin(s) * Math.sin(c)) / (Math.cos(s) * Math.cos(c));
	if (u < -1 || u > 1) return null;
	let d = Math.acos(u) * 180 / Math.PI;
	return Go(e, n) + (i === "setting" ? 1 : -1) * 4 * d;
}
function qo(e, t, n, r) {
	let i = e.event ?? "sunrise", a;
	if (a = i === "solar_noon" ? Go(t, r) : i === "solar_midnight" ? (Go(t, r) + 720) % 1440 : i === "elevation" ? Ko(t, n, r, e.elevation ?? 0, e.direction ?? "rising") : Ko(t, n, r, i === "dawn" || i === "dusk" ? -6 : -.833, i === "sunset" || i === "dusk" ? "setting" : "rising"), a === null) return null;
	if (e.offset_unit === "angle" && [
		"elevation",
		"sunrise",
		"sunset",
		"dawn",
		"dusk"
	].includes(i)) {
		let o = i === "elevation" ? e.elevation ?? 0 : i === "dawn" || i === "dusk" ? -6 : -.833, s = e.direction ?? (i === "sunset" || i === "dusk" ? "setting" : "rising");
		a = Ko(t, n, r, o + (e.offset_value ?? 0), s);
	} else e.offset_unit !== "angle" && (a += e.offset_value ?? 0);
	return a === null ? null : (Math.round(a) % 1440 + 1440) % 1440;
}
function Jo(e, t, n, r) {
	if (e.type !== "sun") return null;
	let i = [];
	for (let a = 0; a < 365; a++) {
		let o = new Date(t.getFullYear(), 0, 1 + a), s = qo(e, o, n, r);
		s !== null && i.push(((s - o.getTimezoneOffset()) % 1440 + 1440) % 1440);
	}
	return i.length ? [Math.min(...i), Math.max(...i)] : null;
}
// src/utils/interpolator.ts
function Yo(e, t, n, r) {
	let i = e.map((e, i) => {
		let [a, o] = e.time.split(":").map(Number), s = e.dynamic?.type === "sun" ? qo(e.dynamic, t, n, r) : null, c = s === null ? null : ((s - t.getTimezoneOffset()) % 1440 + 1440) % 1440;
		return {
			step: c === null ? e : {
				...e,
				time: Zo(c)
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
		time: Zo(e.minute),
		resolvedMinuteOfDay: e.minute
	}));
}
function Xo(e) {
	let [t, n] = e.split(":").map((e) => parseInt(e, 10));
	return (t || 0) * 60 + (n || 0);
}
function Zo(e) {
	let t = (Math.round(e) % 1440 + 1440) % 1440;
	return `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;
}
function Qo(e, t, n) {
	return Math.round(e + (t - e) * n);
}
function $o(e, t) {
	if (!e || e.length === 0) return Math.max(0, Math.min(100, Math.round(t)));
	let n = [...e].sort((e, t) => e[0] - t[0]);
	if (t <= n[0][0]) return Math.max(0, Math.min(100, Math.round(n[0][1])));
	if (t >= n[n.length - 1][0]) return Math.max(0, Math.min(100, Math.round(n[n.length - 1][1])));
	for (let e = 0; e < n.length - 1; e++) {
		let [r, i] = n[e], [a, o] = n[e + 1];
		if (t >= r && t <= a) {
			if (a === r) return Math.max(0, Math.min(100, Math.round(i)));
			let e = Qo(i, o, (t - r) / (a - r));
			return Math.max(0, Math.min(100, e));
		}
	}
	return Math.max(0, Math.min(100, Math.round(n[n.length - 1][1])));
}
function es(e, t) {
	if (!e || e.length === 0) return 2700;
	let n = [...e].sort((e, t) => e[0] - t[0]);
	if (t <= n[0][0]) return n[0][1];
	if (t >= n[n.length - 1][0]) return n[n.length - 1][1];
	for (let e = 0; e < n.length - 1; e++) {
		let [r, i] = n[e], [a, o] = n[e + 1];
		if (t >= r && t <= a) return a === r ? i : Qo(i, o, (t - r) / (a - r));
	}
	return n[n.length - 1][1];
}
function ts(e, t) {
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
	let n = [...e].sort((e, t) => Xo(e.time) - Xo(t.time)), r = n[n.length - 1], i = n[0];
	for (let e = 0; e < n.length; e++) t >= Xo(n[e].time) && (r = n[e], i = n[(e + 1) % n.length]);
	let a = Xo(r.time), o = Xo(i.time) - a;
	o <= 0 && (o += 1440);
	let s = t - a;
	s < 0 && (s += 1440);
	let c = Math.max(0, Math.min(1, s / o));
	return {
		brightness: Qo(r.brightness, i.brightness, c),
		temp: Qo(r.temp ?? 2700, i.temp ?? 2700, c),
		startStep: r,
		endStep: i,
		progress: c
	};
}
function ns(e) {
	let { lightId: t, roomBrightness: n, scheduleTemp: r, brightnessCurves: i, dimToWarmCurves: a } = e, o = n, s = Object.values(i).find((e) => e.lights.includes(t));
	s && (o = $o(s.points, n));
	let c = r, l = Object.values(a).find((e) => e.lights.includes(t));
	return l && (c = es(l.points, o)), {
		brightness: o,
		temp: c
	};
}
// src/services/liveOutputService.ts
var rs = "scheduled_scenes_ha_conn", is = 120, as = .15;
function os() {
	try {
		let e = localStorage.getItem(rs);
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
var ss = new class {
	connectionConfig = /* @__PURE__ */ Nt(os());
	liveStates = /* @__PURE__ */ Nt({});
	dispatchCount = /* @__PURE__ */ R(0);
	lastCommandLog = /* @__PURE__ */ R(null);
	lastError = /* @__PURE__ */ R(null);
	lastSentCache = /* @__PURE__ */ new Map();
	pendingTargets = null;
	throttleTimer = null;
	lastFlushTime = 0;
	pausedPrograms = /* @__PURE__ */ new Set();
	transportMode = q(() => Ho.embedded.value ? "ha_embedded" : this.connectionConfig.url.trim() && this.connectionConfig.token.trim() ? "ha_remote" : "mock");
	saveConnectionConfig(e) {
		e.url !== void 0 && (this.connectionConfig.url = e.url.trim().replace(/\/+$/, "")), e.token !== void 0 && (this.connectionConfig.token = e.token.trim()), e.resumeOnExit !== void 0 && (this.connectionConfig.resumeOnExit = e.resumeOnExit);
		try {
			localStorage.setItem(rs, JSON.stringify(this.connectionConfig));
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
		if (t >= is && !this.throttleTimer) this.flushTargets();
		else if (!this.throttleTimer) {
			let e = Math.max(16, is - t);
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
				let { entityId: e } = t, n = Math.max(0, Math.min(100, Math.round(t.brightnessPct))), r = Uo.getLight(e), i = !r?.supported_color_modes || r.supported_color_modes.includes("color_temp"), a;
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
							transition: as
						}), this.recordLog(`${e} → OFF`);
						else {
							let t = {
								entity_id: e,
								brightness_pct: n,
								transition: as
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
			let r = Ho.connection();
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
function cs(e) {
	let t = Math.max(1e3, Math.min(4e4, e)) / 100, n, r, i;
	return t <= 66 ? n = 255 : (n = 329.698727446 * (t - 60) ** -.1332047592, n = Math.min(255, Math.max(0, n))), t <= 66 ? (r = 99.4708025861 * Math.log(t) - 161.1195681661, r = Math.min(255, Math.max(0, r))) : (r = 288.1221695283 * (t - 60) ** -.0755148492, r = Math.min(255, Math.max(0, r))), t >= 66 ? i = 255 : t <= 19 ? i = 0 : (i = 138.5177312231 * Math.log(t - 10) - 305.0447927307, i = Math.min(255, Math.max(0, i))), {
		r: Math.round(n),
		g: Math.round(r),
		b: Math.round(i)
	};
}
function ls(e, t = 1) {
	let { r: n, g: r, b: i } = cs(e);
	return `rgba(${n}, ${r}, ${i}, ${t})`;
}
// src/utils/svg.ts
function us(e, t) {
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
var Y = Symbol("NOT_RESOLVED");
function ds(e, t) {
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
function fs(e, t) {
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
function ps(e, t) {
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
var ms = ds("tag:yaml.org,2002:str", {
	resolve: (e) => e,
	identify: (e) => typeof e == "string"
}), hs = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], gs = ds("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => hs.indexOf(e) === -1 ? Y : null,
	identify: (e) => e === null,
	represent: () => "null"
}), _s = ds("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: ["n"],
	resolve: (e, t) => e === "null" || t && e === "" ? null : Y,
	identify: (e) => e === null,
	represent: () => "null"
}), vs = [
	"",
	"~",
	"null",
	"Null",
	"NULL"
], ys = ds("tag:yaml.org,2002:null", {
	implicit: !0,
	implicitFirstChars: [
		"",
		"~",
		"n",
		"N"
	],
	resolve: (e) => vs.indexOf(e) === -1 ? Y : null,
	identify: (e) => e === null,
	represent: () => "null"
}), bs = [
	"true",
	"True",
	"TRUE"
], xs = [
	"false",
	"False",
	"FALSE"
], Ss = ds("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: [
		"t",
		"T",
		"f",
		"F"
	],
	resolve: (e) => bs.indexOf(e) !== -1 || xs.indexOf(e) === -1 && Y,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), Cs = ["true"], ws = ["false"], Ts = ds("tag:yaml.org,2002:bool", {
	implicit: !0,
	implicitFirstChars: ["t", "f"],
	resolve: (e) => Cs.indexOf(e) !== -1 || ws.indexOf(e) === -1 && Y,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), Es = [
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
], Ds = [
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
], Os = ds("tag:yaml.org,2002:bool", {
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
	resolve: (e) => Es.indexOf(e) !== -1 || Ds.indexOf(e) === -1 && Y,
	identify: (e) => Object.prototype.toString.call(e) === "[object Boolean]",
	represent: (e) => e ? "true" : "false"
}), ks = /* @__PURE__ */ RegExp("^(?:0o[0-7]+|0x[0-9a-fA-F]+|[-+]?[0-9]+)$"), As = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function js(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function Ms(e, t) {
	if (t) {
		if (!As.test(e)) return Y;
	} else if (!ks.test(e)) return Y;
	let n = js(e);
	return Number.isFinite(n) ? n : Y;
}
var Ns = ds("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: Ms,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), Ps = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)$"), Fs = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1]+|[-+]?0o[0-7]+|[-+]?0x[0-9a-fA-F]+|[-+]?[0-9]+)$");
function Is(e) {
	let t = e, n = 1;
	return (t[0] === "-" || t[0] === "+") && (t[0] === "-" && (n = -1), t = t.slice(1)), t.startsWith("0b") ? n * parseInt(t.slice(2), 2) : t.startsWith("0o") ? n * parseInt(t.slice(2), 8) : t.startsWith("0x") ? n * parseInt(t.slice(2), 16) : n * parseInt(t, 10);
}
function Ls(e, t) {
	if (t) {
		if (!Fs.test(e)) return Y;
	} else if (!Ps.test(e)) return Y;
	let n = Is(e);
	return Number.isFinite(n) ? n : Y;
}
var Rs = ds("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: Ls,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), zs = /* @__PURE__ */ RegExp("^(?:[-+]?0b[0-1_]+|[-+]?0[0-7_]+|[-+]?0x[0-9a-fA-F_]+|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+|[-+]?(?:0|[1-9][0-9_]*))$");
function Bs(e) {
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
function Vs(e) {
	if (!zs.test(e)) return Y;
	let t = Bs(e);
	return Number.isFinite(t) ? t : Y;
}
var Hs = ds("tag:yaml.org,2002:int", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		..."0123456789"
	],
	resolve: Vs,
	identify: (e) => Number.isInteger(e) && !Object.is(e, -0) && e.toString(10).indexOf("e") < 0,
	represent: (e) => e.toString(10)
}), Us = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), Ws = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function Gs(e) {
	if (!Us.test(e)) return Y;
	let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? Infinity : -Infinity;
	if (t === ".nan") return NaN;
	let r = n * parseFloat(t);
	return Number.isFinite(r) || Ws.test(e) ? r : Y;
}
function Ks(e) {
	if (isNaN(e)) return ".nan";
	if (e === Infinity) return ".inf";
	if (e === -Infinity) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var qs = ds("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: Gs,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: Ks
}), Js = /* @__PURE__ */ RegExp("^-?(?:0|[1-9][0-9]*)(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?$"), Ys = /* @__PURE__ */ RegExp("^(?:[-+]?[0-9]+(?:\\.[0-9]*)?(?:[eE][-+]?[0-9]+)?|[-+]?\\.[0-9]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function Xs(e, t) {
	if (t) {
		if (!Ys.test(e)) return Y;
		let t = e.toLowerCase(), n = t[0] === "-" ? -1 : 1;
		if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? Infinity : -Infinity;
		if (t === ".nan") return NaN;
		let r = n * parseFloat(t);
		return Number.isFinite(r) ? r : Y;
	}
	if (!Js.test(e)) return Y;
	let n = Number(e);
	return Number.isFinite(n) ? n : Y;
}
function Zs(e) {
	if (isNaN(e)) return ".nan";
	if (e === Infinity) return ".inf";
	if (e === -Infinity) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var Qs = ds("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: ["-", ..."0123456789"],
	resolve: Xs,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: Zs
}), $s = /* @__PURE__ */ RegExp("^(?:[-+]?(?:(?:[0-9][0-9_]*)?\\.[0-9_]*)(?:[eE][-+][0-9]+)?|[-+]?[0-9][0-9_]*(?::[0-5]?[0-9])+\\.[0-9_]*|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$"), ec = /* @__PURE__ */ RegExp("^(?:[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$");
function tc(e) {
	if (!$s.test(e)) return Y;
	let t = e.toLowerCase().replace(/_/g, ""), n = t[0] === "-" ? -1 : 1;
	if ("+-".includes(t[0]) && (t = t.slice(1)), t === ".inf") return n === 1 ? Infinity : -Infinity;
	if (t === ".nan") return NaN;
	let r = 0;
	if (t.includes(":")) {
		for (let e of t.split(":")) r = r * 60 + Number(e);
		r *= n;
	} else r = n * parseFloat(t);
	return Number.isFinite(r) || ec.test(e) ? r : Y;
}
function nc(e) {
	if (isNaN(e)) return ".nan";
	if (e === Infinity) return ".inf";
	if (e === -Infinity) return "-.inf";
	if (Object.is(e, -0)) return "-0.0";
	let t = e.toString(10);
	return /^[-+]?[0-9]+e/.test(t) ? t.replace("e", ".e") : t;
}
var rc = ds("tag:yaml.org,2002:float", {
	implicit: !0,
	implicitFirstChars: [
		"-",
		"+",
		".",
		..."0123456789"
	],
	resolve: tc,
	identify: (e) => typeof e == "number" && (!Number.isInteger(e) || Object.is(e, -0) || e.toString(10).indexOf("e") >= 0),
	represent: nc
}), ic = ds("tag:yaml.org,2002:merge", {
	implicit: !0,
	implicitFirstChars: ["<"],
	resolve: (e, t) => e === "<<" || t && e === "" ? "<<" : Y,
	identify: () => !1
}), ac = /^[A-Za-z0-9+/]*={0,2}$/;
function oc(e) {
	let t = e.replace(/\s/g, "");
	if (t.length % 4 != 0 || !ac.test(t)) return Y;
	let n = atob(t), r = new Uint8Array(n.length);
	for (let e = 0; e < n.length; e++) r[e] = n.charCodeAt(e);
	return r;
}
function sc(e) {
	let t = "";
	for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
	return btoa(t);
}
var cc = ds("tag:yaml.org,2002:binary", {
	resolve: oc,
	identify: (e) => Object.prototype.toString.call(e) === "[object Uint8Array]",
	represent: sc
}), lc = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$"), uc = /* @__PURE__ */ RegExp("^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$");
function dc(e, t, n, r = 0, i = 0, a = 0, o = 0) {
	let s = new Date(Date.UTC(e, t, n, r, i, a, o));
	return s.setUTCFullYear(e, t, n), s;
}
function fc(e) {
	let t = lc.exec(e);
	if (t === null && (t = uc.exec(e)), t === null) return Y;
	let n = +t[1], r = t[2] - 1, i = +t[3];
	if (!t[4]) {
		let e = dc(n, r, i);
		return e.getUTCFullYear() !== n || e.getUTCMonth() !== r || e.getUTCDate() !== i ? Y : e;
	}
	let a = +t[4], o = +t[5], s = +t[6], c = 0;
	if (a > 23 || o > 59 || s > 59) return Y;
	if (t[7]) {
		let e = t[7].slice(0, 3);
		for (; e.length < 3;) e += "0";
		c = +e;
	}
	let l = dc(n, r, i, a, o, s, c);
	if (l.getUTCFullYear() !== n || l.getUTCMonth() !== r || l.getUTCDate() !== i) return Y;
	if (t[9]) {
		let e = +t[10], n = +(t[11] || 0);
		if (e > 23 || n > 59) return Y;
		let r = (e * 60 + n) * 6e4;
		l.setTime(l.getTime() - (t[9] === "-" ? -r : r));
	}
	return l;
}
var pc = ds("tag:yaml.org,2002:timestamp", {
	implicit: !0,
	implicitFirstChars: [..."0123456789"],
	resolve: fc,
	identify: (e) => e instanceof Date,
	represent: (e) => e.toISOString()
}), mc = fs("tag:yaml.org,2002:seq", {
	create: () => [],
	addItem: (e, t) => {
		e.push(t);
	},
	identify: Array.isArray
});
function hc(e) {
	if (typeof e != "object" || !e || Array.isArray(e)) return !1;
	let t = Object.getPrototypeOf(e);
	return t === null || t === Object.prototype;
}
function gc(e, t) {
	let n = {};
	for (let r of t) e[r] !== void 0 && (n[r] = e[r]);
	return n;
}
var _c = fs("tag:yaml.org,2002:omap", {
	create: () => ({
		list: [],
		seen: /* @__PURE__ */ new Set()
	}),
	addItem: (e, t) => {
		let n;
		if (t instanceof Map) {
			if (t.size !== 1) return "cannot resolve an ordered map item";
			n = t.keys().next().value;
		} else if (hc(t)) {
			let e = Object.keys(t);
			if (e.length !== 1) return "cannot resolve an ordered map item";
			n = e[0];
		} else return "cannot resolve an ordered map item";
		return e.seen.has(n) ? "duplicate key in ordered map" : (e.seen.add(n), e.list.push(t), "");
	},
	finalize: (e) => e.list,
	identify: () => !1
}), vc = fs("tag:yaml.org,2002:pairs", {
	create: () => [],
	addItem: (e, t) => {
		if (t instanceof Map) return t.size === 1 ? (e.push(t.entries().next().value), "") : "cannot resolve a pairs item";
		if (Object.prototype.toString.call(t) !== "[object Object]") return "cannot resolve a pairs item";
		let n = t, r = Object.keys(n);
		return r.length === 1 ? (e.push([r[0], n[r[0]]]), "") : "cannot resolve a pairs item";
	},
	identify: () => !1
}), yc = ps("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: hc,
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
}), bc = ps("tag:yaml.org,2002:set", {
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
function xc() {
	return {
		scalar: Object.create(null),
		sequence: Object.create(null),
		mapping: Object.create(null)
	};
}
function Sc() {
	return {
		scalar: [],
		sequence: [],
		mapping: []
	};
}
function Cc(e) {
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
var wc = class e {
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
		let t = Cc(e), n = [], r = xc(), i = Sc();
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
			if (t !== Y) return {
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
}, Tc = new wc([
	ms,
	mc,
	yc
]);
new wc([
	...Tc.tags,
	_s,
	Ts,
	Rs,
	Qs
]);
var Ec = new wc([
	...Tc.tags,
	gs,
	Ss,
	Ns,
	qs
]), Dc = new wc([
	...Tc.tags,
	ys,
	Os,
	Hs,
	rc,
	pc,
	ic,
	cc,
	_c,
	vc,
	bc
]).withTags({
	...Hs,
	resolve: (e, t, n) => {
		let r = Hs.resolve(e, t, n);
		return r === Y ? Ns.resolve(e, t, n) : r;
	}
}, {
	...rc,
	resolve: (e, t, n) => {
		let r = rc.resolve(e, t, n);
		return r === Y ? qs.resolve(e, t, n) : r;
	}
});
ps("tag:yaml.org,2002:map", {
	create: () => /* @__PURE__ */ new Map(),
	addPair: (e, t, n) => (e.set(t, n), ""),
	has: (e, t) => e.has(t),
	keys: (e) => e.keys(),
	get: (e, t) => e.get(t),
	identify: (e) => e instanceof Map || hc(e),
	represent: (e) => {
		if (e instanceof Map) return e;
		let t = /* @__PURE__ */ new Map(), n = e;
		for (let e of Object.keys(n)) t.set(e, n[e]);
		return t;
	}
});
function Oc(e) {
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
ps("tag:yaml.org,2002:map", {
	create: () => ({}),
	identify: hc,
	represent: (e) => {
		let t = /* @__PURE__ */ new Map();
		for (let n of Object.keys(e)) t.set(n, e[n]);
		return t;
	},
	addPair: (e, t, n) => {
		let r = Oc(t);
		return r === null ? "nested arrays are not supported inside keys" : (r === "__proto__" ? Object.defineProperty(e, r, {
			value: n,
			enumerable: !0,
			configurable: !0,
			writable: !0
		}) : e[r] = n, "");
	},
	has: (e, t) => {
		let n = Oc(t);
		return n !== null && Object.prototype.hasOwnProperty.call(e, n);
	},
	keys: (e) => Object.keys(e),
	get: (e, t) => {
		let n = String(t);
		return Object.prototype.hasOwnProperty.call(e, n) ? e[n] : null;
	}
});
var kc = {
	maxLength: 79,
	indent: 1,
	linesBefore: 3,
	linesAfter: 2
};
function Ac(e, t, n, r, i) {
	let a = "", o = "", s = Math.floor(i / 2) - 1;
	return r - t > s && (a = " ... ", t = r - s + a.length), n - r > s && (o = " ...", n = r + s - o.length), {
		str: a + e.slice(t, n).replace(/\t/g, "→") + o,
		pos: r - t + a.length
	};
}
function jc(e, t) {
	return " ".repeat(Math.max(t - e.length, 0)) + e;
}
function Mc(e, t) {
	if (!e.buffer) return null;
	let n = {
		...kc,
		...t
	}, r = /\r?\n|\r|\0/g, i = [0], a = [], o, s = -1;
	for (; o = r.exec(e.buffer);) a.push(o.index), i.push(o.index + o[0].length), e.position <= o.index && s < 0 && (s = i.length - 2);
	s < 0 && (s = i.length - 1);
	let c = "", l = Math.min(e.line + n.linesAfter, a.length).toString().length, u = n.maxLength - (n.indent + l + 3);
	for (let t = 1; t <= n.linesBefore && !(s - t < 0); t++) {
		let r = Ac(e.buffer, i[s - t], a[s - t], e.position - (i[s] - i[s - t]), u);
		c = `${" ".repeat(n.indent)}${jc((e.line - t + 1).toString(), l)} | ${r.str}\n${c}`;
	}
	let d = Ac(e.buffer, i[s], a[s], e.position, u);
	c += `${" ".repeat(n.indent)}${jc((e.line + 1).toString(), l)} | ${d.str}\n`, c += `${"-".repeat(n.indent + l + 3 + d.pos)}^\n`;
	for (let t = 1; t <= n.linesAfter && !(s + t >= a.length); t++) {
		let r = Ac(e.buffer, i[s + t], a[s + t], e.position - (i[s] - i[s + t]), u);
		c += `${" ".repeat(n.indent)}${jc((e.line + t + 1).toString(), l)} | ${r.str}\n`;
	}
	return c.replace(/\n$/, "");
}
function Nc(e, t) {
	let n = "";
	return e.mark ? (e.mark.name && (n += `in "${e.mark.name}" `), n += `(${e.mark.line + 1}:${e.mark.column + 1})`, !t && e.mark.snippet && (n += `\n\n${e.mark.snippet}`), `${e.reason} ${n}`) : e.reason;
}
var Pc = class e extends Error {
	reason;
	mark;
	constructor(e, t) {
		super(), this.name = "YAMLException", this.reason = e, this.mark = t, this.message = Nc(this, !1), Error.captureStackTrace && Error.captureStackTrace(this, this.constructor);
	}
	toString(e) {
		return `${this.name}: ${Nc(this, e)}`;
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
		throw s.snippet = Mc(s), new e(r, s);
	}
}, X = {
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
}, Fc = {
	BLOCK: 1,
	FLOW: 2
}, Ic = {
	CLIP: 1,
	STRIP: 2,
	KEEP: 3
}, Lc = -1;
function Rc(e) {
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
var zc = Array(256), Bc = Array(256);
for (let e = 0; e < 256; e++) zc[e] = +!!Rc(e), Bc[e] = Rc(e);
function Vc(e) {
	return e <= 65535 ? String.fromCharCode(e) : String.fromCharCode((e - 65536 >> 10) + 55296, (e - 65536 & 1023) + 56320);
}
function Hc(e) {
	return e >= 48 && e <= 57 ? e - 48 : (e | 32) - 97 + 10;
}
function Uc(e) {
	return e === 120 ? 2 : e === 117 ? 4 : 8;
}
function Wc(e, t, n) {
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
function Gc(e) {
	return e === 1 ? " " : "\n".repeat(e - 1);
}
function Kc(e, t, n) {
	let r = "", i = t, a = t, o = t;
	for (; i < n;) {
		let t = e.charCodeAt(i);
		if (t === 10 || t === 13) {
			r += e.slice(a, o);
			let t = Wc(e, i, n);
			r += Gc(t.breaks), i = a = o = t.position;
		} else i++, t !== 32 && t !== 9 && (o = i);
	}
	return r + e.slice(a, o);
}
function qc(e, t, n) {
	let r = "", i = t, a = t, o = t;
	for (; i < n;) {
		let t = e.charCodeAt(i);
		if (t === 39) r += e.slice(a, i) + "'", i += 2, a = o = i;
		else if (t === 10 || t === 13) {
			r += e.slice(a, o);
			let t = Wc(e, i, n);
			r += Gc(t.breaks), i = a = o = t.position;
		} else i++, t !== 32 && t !== 9 && (o = i);
	}
	return r + e.slice(a, n);
}
function Jc(e, t, n) {
	let r = "", i = t, a = t, o = t;
	for (; i < n;) {
		let t = e.charCodeAt(i);
		if (t === 92) {
			r += e.slice(a, i), i++;
			let t = e.charCodeAt(i);
			if (t === 10 || t === 13) i = Wc(e, i, n).position;
			else if (t < 256 && zc[t]) r += Bc[t], i++;
			else {
				let n = Uc(t), a = 0;
				for (; n > 0; n--) {
					i++;
					let t = Hc(e.charCodeAt(i));
					a = (a << 4) + t;
				}
				r += Vc(a), i++;
			}
			a = o = i;
		} else if (t === 10 || t === 13) {
			r += e.slice(a, o);
			let t = Wc(e, i, n);
			r += Gc(t.breaks), i = a = o = t.position;
		} else i++, t !== 32 && t !== 9 && (o = i);
	}
	return r + e.slice(a, n);
}
function Yc(e, t, n, r, i, a) {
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
	return i === Ic.KEEP ? l += "\n".repeat(u ? 1 + d : d) : i !== Ic.STRIP && u && (l += "\n"), l;
}
function Xc(e, t) {
	if (t.valueStart === Lc) return "";
	let { valueStart: n, valueEnd: r } = t;
	if (t.fast) return e.slice(n, r);
	switch (t.style) {
		case Z.SINGLE_QUOTED: return qc(e, n, r);
		case Z.DOUBLE_QUOTED: return Jc(e, n, r);
		case Z.LITERAL_BLOCK: return Yc(e, n, r, t.indent, t.chomping, !1);
		case Z.FOLDED_BLOCK: return Yc(e, n, r, t.indent, t.chomping, !0);
		default: return Kc(e, n, r);
	}
}
var Zc = Object.assign(Object.create(null), {
	"!": "!",
	"!!": "tag:yaml.org,2002:"
}), Qc = "-#;/?:@&=+$_.~*'()", $c = Qc + "!,[]", el = "0123456789ABCDEF";
function tl(e) {
	return "%" + el[e >> 4] + el[e & 15];
}
function nl(e, t) {
	let n = t ? Qc : $c, r = "";
	for (let t = 0; t < e.length; t++) {
		let i = e.charCodeAt(t);
		i >= 48 && i <= 57 || i >= 65 && i <= 90 || i >= 97 && i <= 122 || n.includes(e[t]) ? r += e[t] : (i >= 55296 && i <= 56319 && (i = 65536 + ((i & 1023) << 10) + (e.charCodeAt(++t) & 1023)), r += i < 128 ? tl(i) : i < 2048 ? tl(192 | i >> 6) + tl(128 | i & 63) : i < 65536 ? tl(224 | i >> 12) + tl(128 | i >> 6 & 63) + tl(128 | i & 63) : tl(240 | i >> 18) + tl(128 | i >> 12 & 63) + tl(128 | i >> 6 & 63) + tl(128 | i & 63));
	}
	return r;
}
function rl(e) {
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
function il(e, t) {
	if (e.startsWith("!<") && e.endsWith(">")) return rl(e.slice(2, -1));
	let n = e.indexOf("!", 1), r = n === -1 ? "!" : e.slice(0, n + 1);
	return rl(t?.[r] ?? Zc[r] ?? r) + rl(e.slice(r.length));
}
function al(e) {
	let t = e;
	return t.charCodeAt(0) === 33 ? (t = t.slice(1), `!${nl(t, !0)}`) : t.slice(0, 18) === "tag:yaml.org,2002:" ? `!!${nl(t.slice(18), !0)}` : `!<${nl(t, !1)}>`;
}
var ol = -1, sl = "tag:yaml.org,2002:merge", cl = {
	filename: "",
	schema: Ec,
	json: !1,
	maxTotalMergeKeys: 1e4,
	maxAliases: -1
};
function ll(e) {
	return "tagStart" in e && e.tagStart !== ol ? e.tagStart : "anchorStart" in e && e.anchorStart !== ol ? e.anchorStart : "valueStart" in e && e.valueStart !== ol ? e.valueStart : "start" in e ? e.start : 0;
}
function ul(e, t) {
	Pc.throwAt(e.source, e.position, t, e.filename);
}
function dl(e, t, n, r) {
	try {
		return n.finalize(r);
	} catch (n) {
		if (n instanceof Pc) throw n;
		Pc.throwAt(e.source, t, n instanceof Error ? n.message : String(n), e.filename);
	}
}
function fl(e, t) {
	let n = Xc(e.source, t), r = t.tagStart === ol ? "" : e.source.slice(t.tagStart, t.tagEnd), i = e.schema.defaultScalarTag;
	if (r !== "") {
		if (r === "!") return {
			value: n,
			tag: i
		};
		let t = il(r, e.tagHandlers), a = e.schema.lookupScalarTag(t);
		if (a) {
			let r = a.resolve(n, !0, t);
			return r === Y && ul(e, `cannot resolve a node with !<${t}> explicit tag`), {
				value: r,
				tag: a
			};
		}
		let o = e.schema.lookupMappingTag(t) ?? e.schema.lookupSequenceTag(t);
		if (o) {
			n !== "" && ul(e, `cannot resolve a node with !<${t}> explicit tag`);
			let r = o.create(t);
			return {
				value: o.carrierIsResult ? r : dl(e, e.position, o, r),
				tag: o
			};
		}
		ul(e, `unknown scalar tag !<${t}>`);
	}
	return t.style === Z.PLAIN ? e.schema.resolveImplicitScalarTag(n) : {
		value: i.resolve(n, !1, i.tagName),
		tag: i
	};
}
function pl(e, t, n) {
	let r = t.tagStart === ol ? "" : e.source.slice(t.tagStart, t.tagEnd);
	return r === "" || r === "!" ? n : il(r, e.tagHandlers);
}
function ml(e) {
	return e.nodeKind === "mapping";
}
function hl(e) {
	e.totalMergeKeys++, e.maxTotalMergeKeys !== -1 && e.totalMergeKeys > e.maxTotalMergeKeys && ul(e, `merge keys exceeded maxTotalMergeKeys (${e.maxTotalMergeKeys})`);
}
function gl(e, t, n, r) {
	hl(e);
	for (let i of r.keys(n)) {
		if (hl(e), t.tag.has(t.value, i)) continue;
		let a = t.tag.addPair(t.value, i, r.get(n, i));
		a && ul(e, a), t.overridable ??= /* @__PURE__ */ new Set(), t.overridable.add(i);
	}
}
function _l(e, t, n, r) {
	if (e.position = t.keyPosition, ml(r)) gl(e, t, n, r);
	else if (r.nodeKind === "sequence" && Array.isArray(n)) {
		n.length > 100 && ul(e, "abnormal merge sequence size");
		for (let r of n) {
			let n = e.nodeTags.get(r);
			n || ul(e, "cannot merge mappings; the provided source object is unacceptable"), gl(e, t, r, n);
		}
	} else ul(e, "cannot merge mappings; the provided source object is unacceptable");
}
function vl(e, t, n, r, i) {
	if (e.position = t.keyPosition, t.keyIsMerge) {
		_l(e, t, r, i);
		return;
	}
	!e.json && t.tag.has(t.value, n) && !t.overridable?.has(n) && ul(e, "duplicated mapping key");
	let a = t.tag.addPair(t.value, n, r);
	a && ul(e, a), t.overridable?.delete(n);
}
function yl(e, t, n) {
	let r = e.frames[e.frames.length - 1];
	if (r.kind === "document") r.value = t, r.hasValue = !0;
	else if (r.kind === "sequence") {
		ml(n) && e.nodeTags.set(t, n);
		let i = r.tag.addItem(r.value, t, r.index++);
		i && ul(e, i);
	} else if (r.hasKey) {
		let i = r.key;
		r.key = void 0, r.hasKey = !1, vl(e, r, i, t, n);
	} else r.key = t, r.keyPosition = e.position, r.hasKey = !0, r.keyIsMerge = n.tagName === sl;
}
function bl(e, t, n, r, i) {
	if (t.anchorStart !== ol) {
		let a = {
			value: n,
			tag: r,
			isValueFinal: i
		};
		return e.anchors.set(e.source.slice(t.anchorStart, t.anchorEnd), a), a;
	}
	return null;
}
function xl(e, t) {
	let n = {
		...cl,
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
		switch (n.position = ll(e), e.type) {
			case X.DOCUMENT:
				n.anchors = /* @__PURE__ */ new Map(), n.nodeTags = /* @__PURE__ */ new Map(), n.aliasCount = 0, n.tagHandlers = Object.create(null);
				for (let t of e.directives) t.kind === "tag" && (n.tagHandlers[t.handle] = t.prefix);
				n.frames.push({
					kind: "document",
					position: n.position,
					value: void 0,
					hasValue: !1
				});
				break;
			case X.SCALAR: {
				let { value: t, tag: r } = fl(n, e);
				bl(n, e, t, r, !0), yl(n, t, r);
				break;
			}
			case X.SEQUENCE: {
				let t = pl(n, e, "tag:yaml.org,2002:seq"), r = n.schema.lookupSequenceTag(t);
				r || ul(n, `unknown sequence tag !<${t}>`);
				let i = r.create(t), a = bl(n, e, i, r, r.carrierIsResult);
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
			case X.MAPPING: {
				let t = pl(n, e, "tag:yaml.org,2002:map"), r = n.schema.lookupMappingTag(t);
				r || ul(n, `unknown mapping tag !<${t}>`);
				let i = r.create(t), a = bl(n, e, i, r, r.carrierIsResult);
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
			case X.ALIAS: {
				n.maxAliases !== -1 && ++n.aliasCount > n.maxAliases && ul(n, `aliases exceeded maxAliases (${n.maxAliases})`);
				let t = n.source.slice(e.anchorStart, e.anchorEnd), r = n.anchors.get(t);
				r || ul(n, `unidentified alias "${t}"`), r.isValueFinal || ul(n, `recursive alias "${t}" is not supported for tag ${r.tag.tagName} because it uses finalize()`), yl(n, r.value, r.tag);
				break;
			}
			case X.POP: {
				let e = n.frames.pop();
				if (e.kind === "mapping" && e.hasKey && (n.position = e.keyPosition, ul(n, "incomplete mapping pair in event stream")), e.kind === "document") n.documents.push(e.value);
				else {
					let t = e.tag.carrierIsResult ? e.value : dl(n, e.position, e.tag, e.value);
					e.anchor && (e.anchor.value = t, e.anchor.isValueFinal = !0), yl(n, t, e.tag);
				}
				break;
			}
		}
	}
	return n.documents;
}
var Q = -1, Sl = Object.prototype.hasOwnProperty, Cl = 1, wl = 2, Tl = 3, El = 4, Dl = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/, Ol = /[,\[\]{}]/, kl = /^(?:!|!!|![0-9A-Za-z-]+!)$/, Al = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$,_.!~*'()\[\]])`, jl = String.raw`(?:%[0-9A-Fa-f]{2}|[0-9A-Za-z\-#;/?:@&=+$.~*'()_])`, Ml = RegExp(`^(?:${Al})*$`), Nl = RegExp(`^(?:${jl})+$`), Pl = RegExp(`^(?:!(?:${Al})*|${jl}(?:${Al})*)$`), Fl = {
	filename: "",
	maxDepth: 100
};
function Il(e, t, n) {
	e.events.push({
		type: X.DOCUMENT,
		explicitStart: t,
		explicitEnd: n,
		directives: e.directives
	});
}
function Ll(e, t, n, r, i, a, o) {
	e.events.push({
		type: X.SEQUENCE,
		start: t,
		anchorStart: n,
		anchorEnd: r,
		tagStart: i,
		tagEnd: a,
		style: o
	});
}
function Rl(e, t, n, r, i, a, o) {
	e.events.push({
		type: X.MAPPING,
		start: t,
		anchorStart: n,
		anchorEnd: r,
		tagStart: i,
		tagEnd: a,
		style: o
	});
}
function zl(e, t) {
	e.events.splice(t.eventsLength, 0, {
		type: X.MAPPING,
		start: t.position,
		anchorStart: Q,
		anchorEnd: Q,
		tagStart: Q,
		tagEnd: Q,
		style: Fc.FLOW
	});
}
function Bl(e, t, n, r, i, a, o, s, c = Ic.CLIP, l = -1, u = !1) {
	e.events.push({
		type: X.SCALAR,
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
function Vl(e, t, n) {
	e.events.push({
		type: X.ALIAS,
		anchorStart: t,
		anchorEnd: n
	});
}
function Hl(e) {
	e.events.push({ type: X.POP });
}
function Ul(e) {
	Bl(e, Q, Q, Q, Q, Q, Q, Z.PLAIN);
}
function Wl() {
	return {
		anchorStart: Q,
		anchorEnd: Q,
		tagStart: Q,
		tagEnd: Q
	};
}
function Gl(e) {
	return {
		position: e.position,
		line: e.line,
		lineStart: e.lineStart,
		lineIndent: e.lineIndent,
		firstTabInLine: e.firstTabInLine,
		eventsLength: e.events.length
	};
}
function Kl(e, t) {
	e.position = t.position, e.line = t.line, e.lineStart = t.lineStart, e.lineIndent = t.lineIndent, e.firstTabInLine = t.firstTabInLine, e.events.length = t.eventsLength;
}
function $(e, t) {
	Pc.throwAt(e.input.slice(0, e.length), e.position, t, e.filename);
}
function ql(e) {
	return e === 10 || e === 13;
}
function Jl(e) {
	return e === 9 || e === 32;
}
function Yl(e) {
	return Jl(e) || ql(e);
}
function Xl(e) {
	return e === 0 || Yl(e);
}
function Zl(e) {
	return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
}
function Ql(e) {
	return e >= 48 && e <= 57 ? e - 48 : -1;
}
function $l(e) {
	if (e >= 48 && e <= 57) return e - 48;
	let t = e | 32;
	return t >= 97 && t <= 102 ? t - 97 + 10 : -1;
}
function eu(e) {
	return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
}
function tu(e) {
	return e === 48 || e === 97 || e === 98 || e === 116 || e === 9 || e === 110 || e === 118 || e === 102 || e === 114 || e === 101 || e === 32 || e === 34 || e === 47 || e === 92 || e === 78 || e === 95 || e === 76 || e === 80;
}
function nu(e) {
	e.input.charCodeAt(e.position) === 10 ? e.position++ : (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++), e.line++, e.lineStart = e.position, e.lineIndent = 0, e.firstTabInLine = -1;
}
function ru(e, t) {
	let n = 0, r = e.input.charCodeAt(e.position), i = e.position === e.lineStart || Yl(e.input.charCodeAt(e.position - 1));
	for (; r !== 0;) {
		for (; Jl(r);) i = !0, r === 9 && e.firstTabInLine === -1 && (e.firstTabInLine = e.position), r = e.input.charCodeAt(++e.position);
		if (t && i && r === 35) do
			r = e.input.charCodeAt(++e.position);
		while (!ql(r) && r !== 0);
		if (!ql(r)) break;
		for (nu(e), n++, i = !0, r = e.input.charCodeAt(e.position); r === 32;) e.lineIndent++, r = e.input.charCodeAt(++e.position);
	}
	return n;
}
function iu(e, t = e.position) {
	let n = e.input.charCodeAt(t);
	if ((n === 45 || n === 46) && n === e.input.charCodeAt(t + 1) && n === e.input.charCodeAt(t + 2)) {
		let n = e.input.charCodeAt(t + 3);
		return n === 0 || Yl(n);
	}
	return !1;
}
function au(e) {
	e.position === e.lineStart && e.input.charCodeAt(e.position) === 65279 && (e.position++, e.lineStart = e.position);
}
function ou(e) {
	if (e.position !== e.lineStart) return !1;
	if (iu(e)) return !0;
	if (e.input.charCodeAt(e.position) !== 65279) return !1;
	let t = Gl(e);
	au(e), ru(e, !0);
	let n = e.input.charCodeAt(e.position), r = e.position === e.lineStart && (n === 37 || n === 45 && iu(e));
	return Kl(e, t), r;
}
function su(e) {
	let t = e.input.charCodeAt(e.position);
	for (; t !== 0 && !ql(t);) t = e.input.charCodeAt(++e.position);
}
function cu(e, t, n) {
	let r = Dl.exec(e.input.slice(t, n));
	r !== null && (e.position = t + r.index + r[0].length - 1, $(e, "the stream contains non-printable characters"));
}
function lu(e, t, n) {
	if (e.input.charCodeAt(e.position) !== 33) return !1;
	t.tagStart !== Q && $(e, "duplication of a tag property");
	let r = e.position, i = !1, a = !1, o = "!", s = e.input.charCodeAt(++e.position);
	s === 60 ? (i = !0, s = e.input.charCodeAt(++e.position)) : s === 33 && (a = !0, o = "!!", s = e.input.charCodeAt(++e.position));
	let c = e.position, l;
	if (i) {
		for (; s !== 0 && s !== 62;) s = e.input.charCodeAt(++e.position);
		s !== 62 && $(e, "unexpected end of the stream within a verbatim tag"), l = e.input.slice(c, e.position), e.position++;
	} else {
		for (; s !== 0 && !Yl(s) && !(n && Zl(s));) s === 33 && (a ? $(e, "tag suffix cannot contain exclamation marks") : (o = e.input.slice(c - 1, e.position + 1), kl.test(o) || $(e, "named tag handle cannot contain such characters"), a = !0, c = e.position + 1)), s = e.input.charCodeAt(++e.position);
		l = e.input.slice(c, e.position), Ol.test(l) && $(e, "tag suffix cannot contain flow indicator characters");
	}
	return l && !(i ? Ml.test(l) : Nl.test(l)) && $(e, `tag name cannot contain such characters: ${l}`), !i && o !== "!" && o !== "!!" && !Sl.call(e.tagHandlers, o) && $(e, `undeclared tag handle "${o}"`), t.tagStart = r, t.tagEnd = e.position, !0;
}
function uu(e, t) {
	if (e.input.charCodeAt(e.position) !== 38) return !1;
	t.anchorStart !== Q && $(e, "duplication of an anchor property"), e.position++;
	let n = e.position;
	for (; e.input.charCodeAt(e.position) !== 0 && !Yl(e.input.charCodeAt(e.position)) && !Zl(e.input.charCodeAt(e.position));) e.position++;
	return e.position === n && $(e, "name of an anchor node must contain at least one character"), t.anchorStart = n, t.anchorEnd = e.position, !0;
}
function du(e, t) {
	if (e.input.charCodeAt(e.position) !== 42) return !1;
	(t.anchorStart !== Q || t.tagStart !== Q) && $(e, "alias node should not have any properties"), e.position++;
	let n = e.position;
	for (; e.input.charCodeAt(e.position) !== 0 && !Yl(e.input.charCodeAt(e.position)) && !Zl(e.input.charCodeAt(e.position));) e.position++;
	return e.position === n && $(e, "name of an alias node must contain at least one character"), Vl(e, n, e.position), !0;
}
function fu(e, t) {
	ru(e, !1), e.lineIndent < t && $(e, "deficient indentation");
}
function pu(e, t, n) {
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
			return e.position++, Bl(e, r, t, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, Z.SINGLE_QUOTED, Ic.CLIP, -1, i), !0;
		}
		ql(a) ? (i = !1, fu(e, t)) : e.position === e.lineStart && iu(e) ? $(e, "unexpected end of the document within a single quoted scalar") : a !== 9 && a < 32 ? $(e, "expected valid JSON character") : e.position++;
	}
	$(e, "unexpected end of the stream within a single quoted scalar");
}
function mu(e, t, n) {
	if (e.input.charCodeAt(e.position) !== 34) return !1;
	e.position++;
	let r = e.position, i = !0;
	for (; e.input.charCodeAt(e.position) !== 0;) {
		let a = e.input.charCodeAt(e.position);
		if (a === 34) {
			let t = e.position;
			return e.position++, Bl(e, r, t, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, Z.DOUBLE_QUOTED, Ic.CLIP, -1, i), !0;
		}
		if (a === 92) {
			i = !1;
			let n = e.input.charCodeAt(++e.position);
			if (ql(n)) fu(e, t);
			else if (tu(n)) e.position++;
			else {
				let t = eu(n);
				for (t === 0 && $(e, "unknown escape sequence"); t-- > 0;) e.position++, $l(e.input.charCodeAt(e.position)) < 0 && $(e, "expected hexadecimal character");
				e.position++;
			}
		} else ql(a) ? (i = !1, fu(e, t)) : e.position === e.lineStart && iu(e) ? $(e, "unexpected end of the document within a double quoted scalar") : a !== 9 && a < 32 ? $(e, "expected valid JSON character") : e.position++;
	}
	$(e, "unexpected end of the stream within a double quoted scalar");
}
function hu(e, t, n) {
	let r = e.input.charCodeAt(e.position), i = Ic.CLIP, a = -1, o = !1;
	if (r !== 124 && r !== 62) return !1;
	let s = r === 124 ? Z.LITERAL_BLOCK : Z.FOLDED_BLOCK;
	for (e.position++; e.input.charCodeAt(e.position) !== 0;) {
		let n = e.input.charCodeAt(e.position), r = Ql(n);
		if (n === 43 || n === 45) i !== Ic.CLIP && $(e, "repeat of a chomping mode identifier"), i = n === 43 ? Ic.KEEP : Ic.STRIP, e.position++;
		else if (r >= 0) r === 0 && $(e, "bad explicit indentation width of a block scalar; it cannot be less than one"), o && $(e, "repeat of an indentation width identifier"), a = t + r - 1, o = !0, e.position++;
		else break;
	}
	let c = !1;
	for (; Jl(e.input.charCodeAt(e.position));) c = !0, e.position++;
	c && e.input.charCodeAt(e.position) === 35 && su(e), ql(e.input.charCodeAt(e.position)) ? nu(e) : e.input.charCodeAt(e.position) !== 0 && $(e, "a line break is expected");
	let l = o ? a : -1, u = 0, d = e.position, f = e.position;
	for (; e.input.charCodeAt(e.position) !== 0;) {
		let n = e.position, r = 0;
		for (; e.input.charCodeAt(n + r) === 32;) r++;
		let i = e.input.charCodeAt(n + r);
		if (i === 0) {
			l >= 0 ? r > l && (f = n + r) : r > 0 && (f = n + r);
			break;
		}
		if (ou(e)) break;
		if (!o && l === -1 && ql(i) && (u = Math.max(u, r)), !o && l === -1 && !ql(i) && (i === 9 && r < t && (e.position = n + r, $(e, "tab characters must not be used in indentation")), r >= t && r < u && (e.position = n + r, $(e, "bad indentation of a mapping entry"))), l === -1 && i !== 0 && !ql(i) && r < t) {
			e.lineIndent = r, e.position = n + r;
			break;
		}
		!o && i !== 0 && !ql(i) && l === -1 && (l = r);
		let a = l === -1 ? t + 1 : l;
		if (i !== 0 && !ql(i) && r < a) {
			e.lineIndent = r, e.position = n + r;
			break;
		}
		su(e), f = e.position, ql(e.input.charCodeAt(e.position)) && (nu(e), f = e.position);
	}
	return cu(e, d, f), Bl(e, d, f, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, s, i, l), !0;
}
function gu(e, t) {
	let n = e.input.charCodeAt(e.position), r = t === Cl;
	if (n === 0 || Yl(n) || n === 35 || n === 38 || n === 42 || n === 33 || n === 124 || n === 62 || n === 39 || n === 34 || n === 37 || n === 64 || n === 96 || Zl(n)) return !1;
	if (n === 63 || n === 45) {
		let t = e.input.charCodeAt(e.position + 1);
		if (Xl(t) || r && Zl(t)) return !1;
	}
	return !0;
}
function _u(e, t, n, r) {
	if (!gu(e, n)) return !1;
	let i = e.position, a = e.position, o = e.input.charCodeAt(e.position), s = n === Cl, c = !1;
	for (; o !== 0 && !ou(e);) {
		if (o === 58) {
			let t = e.input.charCodeAt(e.position + 1);
			if (Xl(t) || s && Zl(t)) break;
		} else if (o === 35) {
			if (Yl(e.input.charCodeAt(e.position - 1))) break;
		} else if (s && Zl(o)) break;
		else if (ql(o)) {
			let n = e.position, r = e.line, i = e.lineStart, a = e.lineIndent;
			if (ru(e, !1), e.lineIndent >= t) {
				c = !0, o = e.input.charCodeAt(e.position);
				continue;
			}
			e.position = n, e.line = r, e.lineStart = i, e.lineIndent = a;
			break;
		}
		Jl(o) || (a = e.position + 1), o = e.input.charCodeAt(++e.position);
	}
	return a !== i && (cu(e, i, a), Bl(e, i, a, r.anchorStart, r.anchorEnd, r.tagStart, r.tagEnd, Z.PLAIN, Ic.CLIP, -1, !c), !0);
}
function vu(e, t) {
	let n = e.line;
	ru(e, !0), (e.line > n && e.lineIndent < t || e.firstTabInLine !== -1 && e.lineIndent < t) && $(e, "deficient indentation");
}
function yu(e, t, n) {
	let r = e.input.charCodeAt(e.position), i = r === 123, a = e.position, o = !0;
	if (r !== 91 && r !== 123) return !1;
	let s = i ? 125 : 93;
	for (i ? Rl(e, a, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, Fc.FLOW) : Ll(e, a, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, Fc.FLOW), e.position++; e.input.charCodeAt(e.position) !== 0;) {
		vu(e, t);
		let n = e.input.charCodeAt(e.position);
		if (n === s) return e.position++, Hl(e), !0;
		o ? n === 44 && $(e, "expected the node content, but found ','") : $(e, "missed comma between flow collection entries");
		let r = !1, a = !1;
		n === 63 && Yl(e.input.charCodeAt(e.position + 1)) && (r = a = !0, e.position += 1, vu(e, t));
		let c = e.line, l = Gl(e), u = Su(e, t, Cl, !1, !0);
		vu(e, t), n = e.input.charCodeAt(e.position), (i || a || e.line === c) && n === 58 ? (r = !0, e.position++, vu(e, t), i || zl(e, l), u || Ul(e), Su(e, t, Cl, !1, !0) || Ul(e), vu(e, t), i || Hl(e)) : i && r ? (u || Ul(e), Ul(e)) : i ? Ul(e) : r && (zl(e, l), u || Ul(e), Ul(e), Hl(e)), n = e.input.charCodeAt(e.position), n === 44 ? (o = !0, e.position++) : o = !1;
	}
	$(e, "unexpected end of the stream within a flow collection");
}
function bu(e, t, n) {
	if (e.firstTabInLine !== -1 || e.input.charCodeAt(e.position) !== 45 || !Xl(e.input.charCodeAt(e.position + 1))) return !1;
	for (Ll(e, e.position, n.anchorStart, n.anchorEnd, n.tagStart, n.tagEnd, Fc.BLOCK); e.input.charCodeAt(e.position) === 45 && Xl(e.input.charCodeAt(e.position + 1));) {
		e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, $(e, "tab characters must not be used in indentation"));
		let n = e.line;
		e.position++;
		let r = ru(e, !0) > 0;
		if (e.firstTabInLine !== -1 && e.input.charCodeAt(e.position) === 45 && Xl(e.input.charCodeAt(e.position + 1)) && $(e, "bad indentation of a sequence entry"), r && e.lineIndent <= t ? Ul(e) : Su(e, t, Tl, !1, !0), ru(e, !0), e.lineIndent < t || e.position >= e.length) break;
		e.lineIndent > t && $(e, "bad indentation of a sequence entry"), e.line === n && e.input.charCodeAt(e.position) === 45 && Xl(e.input.charCodeAt(e.position + 1)) && $(e, "bad indentation of a sequence entry");
	}
	return Hl(e), !0;
}
function xu(e, t, n, r) {
	let i = !1, a = !1, o = !1, s = !1;
	if (e.firstTabInLine !== -1) return !1;
	let c = e.input.charCodeAt(e.position);
	for (; c !== 0;) {
		!i && e.firstTabInLine !== -1 && (e.position = e.firstTabInLine, $(e, "tab characters must not be used in indentation"));
		let l = e.input.charCodeAt(e.position + 1), u = e.line;
		if ((c === 63 || c === 58) && Xl(l)) o ||= (Rl(e, e.position, r.anchorStart, r.anchorEnd, r.tagStart, r.tagEnd, Fc.BLOCK), !0), c === 63 ? (i && Ul(e), a = !0, i = !0) : (i || (Ul(e), a = !0), i = !1), e.position += 1, s = !0;
		else {
			i &&= (Ul(e), !1);
			let t = Gl(e);
			if (!Su(e, n, wl, !1, !0)) break;
			if (e.line === u) {
				for (c = e.input.charCodeAt(e.position); Jl(c);) c = e.input.charCodeAt(++e.position);
				if (c === 58) c = e.input.charCodeAt(++e.position), Xl(c) || $(e, "a whitespace character is expected after the key-value separator within a block mapping"), o ||= (e.events.splice(t.eventsLength, 0, {
					type: X.MAPPING,
					start: t.position,
					anchorStart: r.anchorStart,
					anchorEnd: r.anchorEnd,
					tagStart: r.tagStart,
					tagEnd: r.tagEnd,
					style: Fc.BLOCK
				}), !0), a = !0, i = !1, s = !1;
				else if (a) $(e, "expected ':' after a mapping key");
				else return r.anchorStart !== Q || r.tagStart !== Q ? (Kl(e, t), !1) : !0;
			} else if (a) $(e, "can not read a block mapping entry; a multiline key may not be an implicit key");
			else return r.anchorStart !== Q || r.tagStart !== Q ? (Kl(e, t), !1) : !0;
		}
		if (Su(e, t, El, !0, s) && (s = !1), i || (s &&= (Ul(e), !1)), ru(e, !0), c = e.input.charCodeAt(e.position), (e.line === u || e.lineIndent > t) && c !== 0) $(e, "bad indentation of a mapping entry");
		else if (e.lineIndent < t) break;
	}
	return a ? (i && Ul(e), o && Hl(e), !0) : !1;
}
function Su(e, t, n, r, i, a = !0) {
	e.depth >= e.maxDepth && $(e, `nesting exceeded maxDepth (${e.maxDepth})`), e.depth++;
	let o = 1, s = !1, c = !1, l = null, u = Wl(), d = n === El || n === Tl, f = d, p = d;
	if (r && ru(e, !0) && (s = !0, o = e.lineIndent > t ? 1 : e.lineIndent === t ? 0 : -1), o === 1) for (;;) {
		let r = e.input.charCodeAt(e.position), i = Gl(e);
		if (s && o !== 1 && (r === 33 || r === 38)) break;
		if (s && p && (u.tagStart !== Q || u.anchorStart !== Q) && (r === 33 || r === 38)) {
			let n = Gl(e), r = t + 1;
			if (xu(e, e.position - e.lineStart, r, u) && e.events[n.eventsLength]?.type === X.MAPPING) return e.depth--, !0;
			Kl(e, n);
		}
		if (s && (r === 33 && u.tagStart !== Q || r === 38 && u.anchorStart !== Q) || !lu(e, u, n === Cl) && !uu(e, u)) break;
		l === null && (l = i), ru(e, !0) ? (s = !0, f = p, o = e.lineIndent > t ? 1 : e.lineIndent === t ? 0 : -1) : f = !1;
	}
	if (f &&= s || i, o === 1 || n === El) {
		let r = n === Cl || n === wl ? t : t + 1, i = e.position - e.lineStart;
		if (o === 1) {
			if (f && (bu(e, i, u) || xu(e, i, r, u)) || yu(e, r, u)) c = !0;
			else {
				let t = e.input.charCodeAt(e.position);
				if (l !== null && a && p && !f && t !== 124 && t !== 62) {
					let t = Gl(e), n = l.position - l.lineStart;
					Kl(e, l), xu(e, n, r, Wl()) && e.events[t.eventsLength]?.type === X.MAPPING ? c = !0 : Kl(e, t);
				}
				!c && (d && hu(e, r, u) || pu(e, r, u) || mu(e, r, u) || du(e, u) || _u(e, r, n, u)) && (c = !0);
			}
		} else o === 0 && (c = f && bu(e, i, u));
	}
	return d &&= !c, !c && (u.anchorStart !== Q || u.tagStart !== Q || d) && (Bl(e, Q, Q, u.anchorStart, u.anchorEnd, u.tagStart, u.tagEnd, Z.PLAIN), c = !0), e.depth--, c || u.anchorStart !== Q || u.tagStart !== Q;
}
function Cu(e) {
	if (e.lineIndent > 0 || e.input.charCodeAt(e.position) !== 37) return !1;
	e.position++;
	let t = e.position;
	for (; e.input.charCodeAt(e.position) !== 0 && !Yl(e.input.charCodeAt(e.position));) e.position++;
	let n = e.input.slice(t, e.position), r = [];
	for (n.length === 0 && $(e, "directive name must not be less than one character in length"); e.input.charCodeAt(e.position) !== 0 && !ql(e.input.charCodeAt(e.position));) {
		for (; Jl(e.input.charCodeAt(e.position));) e.position++;
		if (e.input.charCodeAt(e.position) === 35 || ql(e.input.charCodeAt(e.position)) || e.input.charCodeAt(e.position) === 0) break;
		let t = e.position;
		for (; e.input.charCodeAt(e.position) !== 0 && !Yl(e.input.charCodeAt(e.position));) e.position++;
		r.push(e.input.slice(t, e.position));
	}
	if (ql(e.input.charCodeAt(e.position)) && nu(e), n === "YAML") {
		e.directives.some((e) => e.kind === "yaml") && $(e, "duplication of %YAML directive"), r.length !== 1 && $(e, "YAML directive accepts exactly one argument");
		let t = /^([0-9]+)\.([0-9]+)$/.exec(r[0]);
		t === null && $(e, "ill-formed argument of the YAML directive"), parseInt(t[1], 10) !== 1 && $(e, "unacceptable YAML version of the document"), e.directives.push({
			kind: "yaml",
			version: r[0]
		});
	} else if (n === "TAG") {
		r.length !== 2 && $(e, "TAG directive accepts exactly two arguments");
		let [t, n] = r;
		kl.test(t) || $(e, "ill-formed tag handle (first argument) of the TAG directive"), Sl.call(e.tagHandlers, t) && $(e, `there is a previously declared suffix for "${t}" tag handle`), Pl.test(n) || $(e, "ill-formed tag prefix (second argument) of the TAG directive"), e.tagHandlers[t] = n, e.directives.push({
			kind: "tag",
			handle: t,
			prefix: n
		});
	}
	return !0;
}
function wu(e) {
	e.directives = [], e.tagHandlers = Object.create(null);
	let t = !1;
	for (ru(e, !0); Cu(e);) t = !0, ru(e, !0);
	let n = !1, r = !1, i = !0;
	if (e.lineIndent === 0 && e.input.charCodeAt(e.position) === 45 && e.input.charCodeAt(e.position + 1) === 45 && e.input.charCodeAt(e.position + 2) === 45 && Xl(e.input.charCodeAt(e.position + 3))) {
		n = !0;
		let t = e.line;
		e.position += 3, ru(e, !0), i = e.line > t;
	} else t && $(e, "directives end mark is expected");
	let a = e.events.length;
	if (!n && e.position === e.lineStart && e.input.charCodeAt(e.position) === 46 && iu(e)) {
		e.position += 3, ru(e, !0);
		return;
	}
	if (Il(e, n, !1), Su(e, e.lineIndent - 1, El, !1, i, i) || Ul(e), ru(e, !0), e.position === e.lineStart && iu(e) && (r = e.input.charCodeAt(e.position) === 46, r)) {
		let t = e.line;
		e.position += 3, ru(e, !0), e.line === t && e.position < e.length && $(e, "end of the stream or a document separator is expected");
	}
	let o = e.events[a];
	o?.type === X.DOCUMENT && (o.explicitEnd = r), Hl(e), !r && e.position < e.length && !ou(e) && $(e, "end of the stream or a document separator is expected");
}
function Tu(e, t) {
	let n = e.length, r = {
		...Fl,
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
	for (i !== -1 && Pc.throwAt(e, i, "null byte is not allowed in input", r.filename); r.position < r.length && (au(r), ru(r, !0), !(r.position >= r.length));) {
		let e = r.position;
		wu(r), r.position === e &&
		/* c8 ignore next */
		$(r, "can not read a document");
	}
	return r.events;
}
var Eu = {
	...Fl,
	...cl
};
function Du(e, t = {}) {
	let n = {
		...Eu,
		...t
	}, r = String(e), i = Object.keys(Fl), a = Object.keys(cl);
	return xl(Tu(r, gc(n, i)), {
		...gc(n, a),
		source: r
	});
}
function Ou(e, t) {
	let n = Du(e, t);
	if (n.length === 0) throw new Pc("expected a document, but the input is empty");
	if (n.length === 1) return n[0];
	throw new Pc("expected a single document in the stream, but found more");
}
var ku = Symbol("INVALID");
function Au(e) {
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
function ju(e, t) {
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
function Mu(e, t) {
	if (!e.noRefs && typeof t == "object" && t) {
		let n = e.refs.get(t);
		if (n) return n.anchor === void 0 && (n.anchor = `ref_${e.refCounter++}`), {
			kind: "alias",
			anchor: n.anchor
		};
	}
	let n = ju(e, t);
	if (!n) {
		if (t === void 0 || e.skipInvalid) return ku;
		throw new Pc(`unacceptable kind of an object to dump ${Object.prototype.toString.call(t)}`);
	}
	let { tag: r, tagName: i, implicitTag: a } = n, o = a ? i : al(i);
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
			style: Fc.BLOCK,
			items: []
		};
		e.noRefs || e.refs.set(t, i);
		for (let t = 0, r = n.length; t < r; t += 1) {
			let r = Mu(e, n[t]);
			r === ku && n[t] === void 0 && (r = Mu(e, null)), r !== ku && i.items.push(r);
		}
		return i;
	}
	let s = r.represent(t), c = {
		kind: "mapping",
		tag: o,
		tagged: !a,
		style: Fc.BLOCK,
		items: []
	};
	e.noRefs || e.refs.set(t, c);
	for (let [t, n] of s) {
		let r = Mu(e, t);
		if (r === ku) continue;
		let i = Mu(e, n);
		i !== ku && c.items.push({
			key: r,
			value: i
		});
	}
	return c;
}
function Nu(e, t, n = {}) {
	let r = Mu({
		representTypes: Au(t),
		noRefs: n.noRefs ?? !1,
		skipInvalid: n.skipInvalid ?? !1,
		refs: /* @__PURE__ */ new Map(),
		refCounter: 0
	}, e);
	return [{
		contents: r === ku ? null : r,
		directives: []
	}];
}
var Pu = Symbol("visit:break"), Fu = Symbol("visit:skip");
function Iu(e, t, n) {
	let r = t(e, n);
	if (r === Pu) return !0;
	if (r === Fu) return !1;
	let i = n.depth + 1;
	switch (e.kind) {
		case "sequence":
			for (let n of e.items) if (Iu(n, t, {
				depth: i,
				parent: e,
				isKey: !1
			})) return !0;
			break;
		case "mapping": for (let { key: n, value: r } of e.items) if (Iu(n, t, {
			depth: i,
			parent: e,
			isKey: !0
		}) || Iu(r, t, {
			depth: i,
			parent: e,
			isKey: !1
		})) return !0;
	}
	return !1;
}
function Lu(e, t) {
	for (let n of e) if (n.contents && Iu(n.contents, t, {
		depth: 0,
		parent: null,
		isKey: !1
	})) return;
}
function Ru(e, t) {
	return !!(e & 1 << t);
}
var zu = {
	applyQuoteFlowKeysOption: Vu,
	doubleQuoteForInvisibles: Hu,
	doubleQuoteWhitespaceOnly: Uu,
	applyForceQuotesOption: Wu,
	tryLongOrMultilineAsBlock: Gu,
	quoteInvalidPlain: Ku,
	fallbackToDoubleQuoted: qu
};
function Bu(e) {
	return e.presenterOptions.quoteStyle === "single" && Ru(e.allowedStylesMask, Z.SINGLE_QUOTED) ? Z.SINGLE_QUOTED : Z.DOUBLE_QUOTED;
}
function Vu(e) {
	e.presenterOptions.quoteFlowKeys && e.isKey && e.flowOnly && e.style === Z.PLAIN && (e.style = Z.DOUBLE_QUOTED);
}
function Hu(e) {
	e.style === Z.PLAIN && /[\t\x7F-\xA0\u2028\u2029\uFEFF\uFFFE\uFFFF]/.test(e.node.value) && (e.style = Z.DOUBLE_QUOTED);
}
function Uu(e) {
	e.style === Z.PLAIN && /^\s+$/.test(e.node.value) && (e.style = Z.DOUBLE_QUOTED);
}
function Wu(e) {
	e.presenterOptions.forceQuotes && (e.isKey || e.style !== Z.PLAIN || e.node.tag === e.presenterOptions.schema.defaultScalarTag.tagName && (e.style = e.node.value.includes("\n") ? Z.DOUBLE_QUOTED : Bu(e)));
}
function Gu(e) {
	if (e.style !== Z.PLAIN || e.isKey) return;
	let t = e.node.value, n = t.indexOf("\n") !== -1;
	if (!Ru(e.allowedStylesMask, Z.LITERAL_BLOCK)) {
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
function Ku(e) {
	e.style === Z.PLAIN && !Ru(e.allowedStylesMask, Z.PLAIN) && (e.style = Bu(e));
}
function qu(e) {
	Ru(e.allowedStylesMask, e.style) || (e.style = Z.DOUBLE_QUOTED);
}
function Ju(e, t) {
	return e | 1 << t;
}
var Yu = "[\\x09\\x0A\\x0D\\x20-\\x7E\\x85\\xA0-\\uD7FF\\uE000-\\uFFFD\\u{10000}-\\u{10FFFF}]", Xu = "[\\n\\r]", Zu = "\\uFEFF", Qu = "[ \\t]", $u = `(?:(?!(?:${Xu}|${Zu}))${Yu})`, ed = `(?:(?!${Qu})${$u})`, td = "[\\x09\\x20-\\uD7FF\\uE000-\\uFFFF\\u{10000}-\\u{10FFFF}]", nd = "[-?:,\\[\\]{}#&*!|>'\"%@`]", rd = "[,\\[\\]{}]", id = ed, ad = `(?:(?!${rd})${ed})`, od = `(?:(?:(?!${nd})${ed})|[?:-](?=${id}))`, sd = `(?:(?:(?!${nd})${ed})|[?:-](?=${ad}))`, cd = `(?:(?:(?![:#])${id})|:(?=${id}))#*`, ld = `(?:(?:(?![:#])${ad})|:(?=${ad}))#*`, ud = `(?:${Qu}*${cd})*`, dd = `(?:${Qu}*${ld})*`, fd = `${od}#*${ud}`, pd = `${sd}#*${dd}`, md = fd, hd = pd, gd = `\\n+${cd}${ud}`, _d = `\\n+${ld}${dd}`, vd = `${fd}(?:${gd})*`, yd = `${pd}(?:${_d})*`, bd = RegExp(`^(?:${vd})$`, "u"), xd = RegExp(`^(?:${yd})$`, "u"), Sd = RegExp(`^(?:${md})$`, "u"), Cd = RegExp(`^(?:${hd})$`, "u"), wd = RegExp(`^(?:${td})*$`, "u"), Td = RegExp(`^(?:${td}|\\n)*$`, "u"), Ed = RegExp(`^(?:${$u}|\\n)*$`, "u"), Dd = /^(?:---|\.\.\.)(?=$|[ \t\n\r])/, Od = /^(?:---|\.\.\.)(?=$|[ \t\n\r])/m;
function kd(e) {
	let t = e.node.value;
	if (t !== "") {
		if (!(e.isKey ? e.flowOnly ? Cd : Sd : e.flowOnly ? xd : bd).test(t) || e.shiftOfFirstLine === 0 && Dd.test(t)) return !1;
		if (e.shiftOfContent === 0) {
			let e = t.indexOf("\n");
			if (e !== -1) {
				let n = t.slice(e + 1);
				if (Od.test(n)) return !1;
			}
		}
	}
	let n = e.presenterOptions.schema.resolveImplicitScalarTag(t).tag.tagName;
	return !(!e.node.tagged && n !== e.node.tag || !e.node.tagged && t === "=" && n === e.presenterOptions.schema.defaultScalarTag.tagName);
}
function Ad(e) {
	let t = e.node.value;
	if (!(e.isKey ? wd : Td).test(t) || /[ \t]\n|\n[ \t]/.test(t)) return !1;
	if (!e.isKey && e.shiftOfContent === 0) {
		let e = t.indexOf("\n");
		if (e !== -1 && Od.test(t.slice(e + 1))) return !1;
	}
	return !0;
}
function jd(e) {
	if (e.flowOnly || !Ed.test(e.node.value)) return !1;
	let t = e.shiftOfContent - e.shiftOfParent;
	return !(t < 1 || t > 9 && /^\n* /.test(e.node.value) || e.shiftOfContent === 0 && Od.test(e.node.value));
}
function Md(e) {
	let t = Ju(0, Z.DOUBLE_QUOTED);
	kd(e) && (t = Ju(t, Z.PLAIN)), Ad(e) && (t = Ju(t, Z.SINGLE_QUOTED)), jd(e) && (t = Ju(Ju(t, Z.LITERAL_BLOCK), Z.FOLDED_BLOCK)), e.allowedStylesMask = t;
}
function Nd(e) {
	switch (e.style) {
		case Z.PLAIN: return Pd(e);
		case Z.SINGLE_QUOTED: return Fd(e);
		case Z.LITERAL_BLOCK: return Id(e);
		case Z.FOLDED_BLOCK: return Ld(e);
		case Z.DOUBLE_QUOTED: return Rd(e);
	}
}
function Pd(e) {
	return zd(e.node.value, e.shiftOfContent);
}
function Fd(e) {
	return `'${zd(e.node.value, e.shiftOfContent).replace(/'/g, "''")}'`;
}
function Id(e) {
	let t = e.node.value;
	return "|" + Hd(t, e.shiftOfParent, e.shiftOfContent) + Ud(Bd(t, e.shiftOfContent));
}
function Ld(e) {
	let t = e.node.value, n = e.presenterOptions.lineWidth, r = Infinity;
	return n !== -1 && (r = Math.max(Math.min(n, 40), n - e.shiftOfContent)), ">" + Hd(t, e.shiftOfParent, e.shiftOfContent) + Ud(Bd(Kd(t, r), e.shiftOfContent));
}
function Rd(e) {
	return `"${Yd(e.node.value)}"`;
}
function zd(e, t) {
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
function Bd(e, t) {
	let n = " ".repeat(t), r = 0, i = "", a = e.length;
	for (; r < a;) {
		let t, o = e.indexOf("\n", r);
		o === -1 ? (t = e.slice(r), r = a) : (t = e.slice(r, o + 1), r = o + 1), t.length && t !== "\n" && (i += n), i += t;
	}
	return i;
}
function Vd(e) {
	return /^\n* /.test(e);
}
function Hd(e, t, n) {
	let r = Vd(e) ? String(n - t) : "", i = e[e.length - 1] === "\n";
	return `${r}${i && (e[e.length - 2] === "\n" || e === "\n") ? "+" : i ? "" : "-"}\n`;
}
function Ud(e) {
	return e[e.length - 1] === "\n" ? e.slice(0, -1) : e;
}
function Wd(e) {
	return e === " " || e === "	";
}
function Gd(e, t) {
	if (e === "" || Wd(e[0])) return e;
	let n = / [^ \t]/g, r, i = 0, a, o = 0, s = 0, c = "";
	for (; r = n.exec(e);) s = r.index, s - i > t && (a = o > i ? o : s, c += `\n${e.slice(i, a)}`, i = a + 1), o = s;
	return c += "\n", e.length - i > t && o > i ? c += `${e.slice(i, o)}\n${e.slice(o + 1)}` : c += e.slice(i), c.slice(1);
}
function Kd(e, t) {
	let n = /(\n+)([^\n]*)/g, r = e.indexOf("\n");
	r === -1 && (r = e.length), n.lastIndex = r;
	let i = Gd(e.slice(0, r), t), a = e[0] === "\n" || Wd(e[0]), o, s;
	for (; s = n.exec(e);) {
		let e = s[1], n = s[2];
		o = n !== "" && Wd(n[0]), i += e + (!a && !o && n !== "" ? "\n" : "") + Gd(n, t), a = o;
	}
	return i;
}
var qd = /["\\\x00-\x1F\x7F-\xA0\u2028\u2029\uD800-\uDFFF\uFEFF\uFFFE\uFFFF]/gu;
function Jd(e) {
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
function Yd(e) {
	return e.replace(qd, Jd);
}
var Xd = 10, Zd = {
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
	scalarStyleRules: Object.keys(zu).map((e) => Reflect.get(zu, e)),
	tagBeforeAnchor: !1
};
function Qd(e) {
	return e.tagged ? e.tag : al(e.tag);
}
function $d(e) {
	let t = {
		...Zd,
		...e
	};
	return t.flowSkipColonSpace && (t.quoteFlowKeys = !0), {
		...t,
		defaultScalarTagName: t.schema.defaultScalarTag.tagName,
		openEnded: !1
	};
}
function ef(e, t) {
	return `\n${" ".repeat(e.indent * t)}`;
}
function tf(e, t, n, r, i, a) {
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
function nf(e, t, n) {
	let r = "";
	for (let i = 0, a = n.items.length; i < a; i += 1) {
		let a = cf(e, t, n.items[i], n, {}).text;
		i > 0 && (r += `,${e.flowSkipCommaSpace ? "" : " "}`), r += a;
	}
	let i = e.flowBracketPadding && n.items.length > 0 ? " " : "";
	return `[${i}${r}${i}]`;
}
function rf(e, t, n, r) {
	let i = "";
	for (let a = 0, o = n.items.length; a < o; a += 1) {
		let o = cf(e, t + 1, n.items[a], n, {
			block: !0,
			compact: e.seqInlineFirst,
			isblockseq: !0
		}).text;
		r && i === "" || (i += ef(e, t)), o === "" || Xd === o.charCodeAt(0) ? i += "-" : i += "- ", i += o;
	}
	return i;
}
function af(e, t, n) {
	let r = "";
	for (let { key: i, value: a } of n.items) {
		let o = "";
		r !== "" && (o += `,${e.flowSkipCommaSpace ? "" : " "}`);
		let s = cf(e, t, i, n, { iskey: !0 }), c = s.text, l = cf(e, t, a, n, {}).text, u = e.flowSkipColonSpace || l === "" ? "" : " ", d = i.kind === "scalar" && s.noBody && (i.tagged || i.anchor !== void 0), f = i.kind === "alias" || d ? " " : "";
		o += `${c}${f}:${u}${l}`, r += o;
	}
	let i = e.flowBracketPadding && r !== "" ? " " : "";
	return `{${i}${r}${i}}`;
}
function of(e, t, n, r) {
	let i = "";
	for (let a = 0, o = n.items.length; a < o; a += 1) {
		let o = "";
		r && i === "" || (o += ef(e, t));
		let { key: s, value: c } = n.items[a], l = (s.kind === "mapping" || s.kind === "sequence") && s.style === Fc.BLOCK && s.items.length !== 0 || s.kind === "scalar" && (s.style === Z.LITERAL_BLOCK || s.style === Z.FOLDED_BLOCK), u = l ? cf(e, t + 1, s, n, {
			block: !0,
			compact: !0,
			isblockseq: !sf(e, s, t + 1)
		}) : cf(e, t + 1, s, n, {
			block: !0,
			compact: !0,
			iskey: !0
		}), d = u.text, f = s.kind === "scalar" && s.value.indexOf("\n") !== -1, p = d.length > 1024 && /^[\s\S]{1025}/u.test(d), m = l || f || p;
		m && (d && Xd === d.charCodeAt(0) ? o += "?" : o += "? "), o += d, m && (o += ef(e, t));
		let h = cf(e, t + 1, c, n, {
			block: !0,
			compact: m,
			isblockseq: m && !sf(e, c, t + 1)
		}).text, g = s.kind === "scalar" && u.noBody && (s.tagged || s.anchor !== void 0), _ = !m && (s.kind === "alias" || g) ? " " : "";
		h === "" || Xd === h.charCodeAt(0) ? o += `${_}:` : o += `${_}: `, o += h, i += o;
	}
	return i;
}
function sf(e, t, n) {
	return t.kind === "alias" || t.tagged || t.anchor !== void 0 || e.indent < 2 && n > 0;
}
function cf(e, t, n, r, i) {
	if (n.kind === "alias") return e.openEnded = !1, {
		text: `*${n.anchor}`,
		noBody: !1
	};
	let { block: a = !1, iskey: o = !1, isblockseq: s = !1 } = i, c = i.compact ?? !1, l = n.anchor !== void 0;
	sf(e, n, t) && (c = !1);
	let u, d = n.tagged, f = a && (n.kind === "mapping" || n.kind === "sequence") && n.style === Fc.BLOCK && n.items.length !== 0;
	if (n.kind === "mapping") u = f ? of(e, t, n, c) : af(e, t, n);
	else if (n.kind === "sequence") u = f ? e.seqNoIndent && !s && t > 0 ? rf(e, t - 1, n, c) : rf(e, t, n, c) : nf(e, t, n);
	else {
		let i = tf(e, n, r, t, o, !a);
		Md(i);
		for (let t of e.scalarStyleRules) t(i);
		u = Nd(i), e.openEnded = (i.style === Z.LITERAL_BLOCK || i.style === Z.FOLDED_BLOCK) && (n.value === "\n" || n.value.endsWith("\n\n")), d = n.tagged || u === "" && i.flowOnly && r?.kind === "sequence" && !l || i.style !== Z.PLAIN && n.tag !== e.defaultScalarTagName;
	}
	n.kind !== "mapping" && n.kind !== "sequence" || f || (e.openEnded = !1), f && c && t > 0 && e.indent > 2 && (u = `${" ".repeat(e.indent - 2)}${u}`);
	let p = u === "", m = u;
	if (d || l) {
		let t = [], r = d ? Qd(n) : null, i = l ? `&${n.anchor}` : null;
		e.tagBeforeAnchor ? (r !== null && t.push(r), i !== null && t.push(i)) : (i !== null && t.push(i), r !== null && t.push(r));
		let a = u === "" || u.charCodeAt(0) === Xd ? "" : " ";
		m = `${t.join(" ")}${a}${u}`;
	}
	return {
		text: m,
		noBody: p
	};
}
function lf(e) {
	return (e.kind === "sequence" || e.kind === "mapping") && e.style === Fc.BLOCK && e.items.length !== 0 && !e.tagged && e.anchor === void 0;
}
function uf(e) {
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
function df(e, t) {
	let n = $d(t), r = "", i = !1;
	for (let t = 0; t < e.length; t += 1) {
		let a = e[t];
		n.openEnded = !1;
		let o = uf(a), s = o !== "", c = a.explicitStart || s || t > 0 && !i;
		if (r += o, a.contents === null) c && (r += "---\n");
		else if (c) {
			let e = cf(n, 0, a.contents, null, {
				block: !0,
				compact: !0
			}).text, t = e === "" ? "" : s || lf(a.contents) ? "\n" : " ";
			r += `---${t}${e}\n`;
		} else r += cf(n, 0, a.contents, null, {
			block: !0,
			compact: !0
		}).text + "\n";
		i = a.explicitEnd || n.openEnded, i && (r += "...\n");
	}
	return r;
}
var ff = {
	...Zd,
	schema: Dc,
	skipInvalid: !1,
	noRefs: !1,
	flowLevel: -1,
	sortKeys: !1,
	transform: () => {}
};
function pf(e, t) {
	let n = String(e), r = String(t);
	return n < r ? -1 : +(n > r);
}
function mf(e, t = {}) {
	let n = {
		...ff,
		...t
	}, r = Nu(e, n.schema, {
		noRefs: n.noRefs,
		skipInvalid: n.skipInvalid
	});
	if (n.flowLevel >= 0 && Lu(r, (e, t) => {
		if (!(t.depth < n.flowLevel)) return (e.kind === "sequence" || e.kind === "mapping") && (e.style = Fc.FLOW), Fu;
	}), n.sortKeys) {
		let e = n.sortKeys === !0 ? pf : n.sortKeys;
		Lu(r, (t) => {
			t.kind === "mapping" && t.items.sort((t, n) => e(t.key.kind === "scalar" ? t.key.value : "", n.key.kind === "scalar" ? n.key.value : ""));
		});
	}
	return n.transform(r), df(r, {
		...gc(n, Object.keys(Zd)),
		schema: n.schema
	});
}
X.DOCUMENT, X.SEQUENCE, X.MAPPING, X.SCALAR, X.ALIAS, X.POP, Z.PLAIN, Z.SINGLE_QUOTED, Z.DOUBLE_QUOTED, Z.LITERAL_BLOCK, Z.FOLDED_BLOCK, Fc.BLOCK, Fc.FLOW, Ic.CLIP, Ic.STRIP, Ic.KEEP;
// src/utils/curveYaml.ts
async function hf(e) {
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
function gf(e) {
	return !e || e.length === 0 ? "schedule: []\n" : mf({ schedule: [...e].sort((e, t) => Xo(e.time) - Xo(t.time)).map((e) => {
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
function _f(e) {
	if (e == null) return null;
	let t = String(e).trim().match(/^(\d{1,2}):(\d{2})$/);
	if (!t) return null;
	let n = parseInt(t[1], 10), r = parseInt(t[2], 10);
	return n < 0 || n > 23 || r < 0 || r > 59 ? null : `${String(n).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
}
function vf(e) {
	if (!e || typeof e != "string" || !e.trim()) return {
		success: !1,
		error: "YAML input is empty."
	};
	let t;
	try {
		t = Ou(e);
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
		let i = t.dynamic && typeof t.dynamic == "object" && ["sun", "sensor"].includes(t.dynamic.type) ? t.dynamic : void 0, a = _f(t.time ?? (i ? "00:00" : void 0));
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
	r.sort((e, t) => Xo(e.time) - Xo(t.time));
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
function yf(e, t) {
	let n = [...e].sort((e, t) => e[0] - t[0]), r = [];
	t && r.push(`name: ${t}`), r.push("points:");
	for (let [e, t] of n) r.push(`  - [${Math.round(e)}, ${Math.round(t)}]`);
	return r.join("\n") + "\n";
}
function bf(e) {
	if (!e || typeof e != "string" || !e.trim()) return {
		success: !1,
		error: "YAML input is empty."
	};
	let t;
	try {
		t = Ou(e);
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
var xf = { class: "flex items-center justify-between flex-wrap gap-2" }, Sf = { class: "text-base font-bold text-slate-100 flex items-center gap-2" }, Cf = {
	key: 0,
	class: "text-[10px] bg-rose-950/90 text-rose-300 border border-rose-700/70 px-2 py-0.5 rounded-full font-mono uppercase tracking-wider"
}, wf = { class: "flex items-center gap-2 flex-wrap" }, Tf = { class: "relative select-none bg-slate-950/70 border border-slate-800/80 rounded-lg p-2" }, Ef = ["viewBox"], Df = {
	id: "timelineKelvinGrad",
	x1: "0%",
	y1: "0%",
	x2: "100%",
	y2: "0%"
}, Of = ["offset", "stop-color"], kf = {
	stroke: "rgba(255, 255, 255, 0.07)",
	"stroke-dasharray": "3 3"
}, Af = [
	"y1",
	"x2",
	"y2"
], jf = [
	"y1",
	"x2",
	"y2"
], Mf = [
	"y1",
	"x2",
	"y2"
], Nf = [
	"y1",
	"x2",
	"y2"
], Pf = [
	"y1",
	"x2",
	"y2"
], Ff = {
	stroke: "rgba(255, 255, 255, 0.05)",
	"stroke-dasharray": "2 2"
}, If = [
	"x1",
	"x2",
	"y2"
], Lf = ["d"], Rf = ["d"], zf = [
	"x1",
	"x2",
	"y1",
	"y2"
], Bf = ["y", "width"], Vf = [
	"x1",
	"x2",
	"y2"
], Hf = ["cx", "cy"], Uf = ["cx", "cy"], Wf = [
	"cx",
	"cy",
	"r",
	"fill",
	"stroke",
	"stroke-width",
	"onMouseenter",
	"onMousedown"
], Gf = ["cx", "cy"], Kf = {
	key: 0,
	class: "bg-slate-950/90 border border-slate-800 rounded-lg p-3.5 flex items-center justify-between flex-wrap gap-4"
}, qf = {
	key: 0,
	class: "w-full rounded border border-amber-800/60 bg-amber-950/30 px-3 py-2 text-xs text-amber-100"
}, Jf = { key: 0 }, Yf = {
	key: 1,
	class: "ml-2 text-rose-300"
}, Xf = { class: "flex items-center gap-3" }, Zf = { class: "text-xs" }, Qf = { class: "font-bold text-slate-200 ml-1 font-mono" }, $f = { class: "flex items-center gap-4 flex-wrap" }, ep = { class: "flex items-center gap-2 text-xs font-semibold text-slate-400" }, tp = ["value"], np = { class: "text-xs text-slate-400" }, rp = ["value"], ip = ["value", "disabled"], ap = { class: "text-xs text-slate-400" }, op = {
	key: 0,
	class: "text-xs text-slate-400"
}, sp = {
	key: 1,
	class: "text-xs text-slate-400"
}, cp = { class: "text-xs text-slate-400" }, lp = {
	key: 1,
	class: "flex items-center gap-2"
}, up = { class: "flex items-center gap-2" }, dp = { class: "text-xs font-mono font-bold text-indigo-400 w-8" }, fp = { class: "flex items-center gap-2" }, pp = { class: "text-xs font-mono font-bold text-amber-300 w-14" }, mp = {
	class: "bg-slate-900 border border-slate-700 rounded-xl w-full max-w-xl p-5 shadow-2xl flex flex-col gap-4 text-slate-100",
	role: "dialog",
	"aria-modal": "true",
	"aria-labelledby": "timeline-import-title"
}, hp = {
	key: 0,
	class: "bg-rose-950/70 border border-rose-800 text-rose-300 text-xs px-3 py-2 rounded-lg flex items-center gap-2"
}, gp = {
	key: 1,
	class: "bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs px-3 py-2 rounded-lg flex items-center justify-between"
}, _p = { class: "flex justify-end items-center gap-2 pt-2 border-t border-slate-800" }, vp = ["disabled"], yp = 16, bp = /* @__PURE__ */ Yn({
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
		let n = e, r = t, i = /* @__PURE__ */ R(800), a = /* @__PURE__ */ R(200), o = q(() => Math.max(40, a.value - 26)), s = /* @__PURE__ */ R(null), c = /* @__PURE__ */ R(n.steps[0]?.id || null), l = /* @__PURE__ */ R(null), u = /* @__PURE__ */ R(null), d = /* @__PURE__ */ R(!1), f = /* @__PURE__ */ R(!1), p = /* @__PURE__ */ R(""), m = /* @__PURE__ */ R(null), h = /* @__PURE__ */ R(null);
		async function g() {
			await hf(gf(n.steps)) && (d.value = !0, setTimeout(() => {
				d.value = !1;
			}, 2e3));
		}
		function _() {
			if (!p.value.trim()) {
				m.value = null, h.value = null;
				return;
			}
			let e = vf(p.value);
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
		ur(() => {
			x(), typeof ResizeObserver < "u" && s.value && (b = new ResizeObserver(() => {
				x();
			}), b.observe(s.value));
		});
		let S = q(() => n.steps.find((e) => e.id === c.value));
		function C() {
			S.value && r("update:scrubMinutes", Xo(S.value.time));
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
			return o.value - e / 100 * (o.value - yp);
		}
		function O(e) {
			return Math.max(0, Math.min(1439, Math.round(e / i.value * 1440)));
		}
		function ne(e) {
			let t = (o.value - e) / (o.value - yp);
			return Math.max(0, Math.min(100, Math.round(t * 100)));
		}
		let k = q(() => [...n.resolvedSteps ?? n.steps].sort((e, t) => Xo(e.time) - Xo(t.time))), A = q(() => n.steps.flatMap((e) => {
			if (!e.dynamic) return [];
			let t = Number(n.simulationDate?.slice(0, 4)) || (/* @__PURE__ */ new Date()).getFullYear(), r = Jo(e.dynamic, new Date(t, 0, 1), n.latitude ?? 0, n.longitude ?? 0), i = `${e.dynamic.event ?? "sunrise"}${e.dynamic.elevation === void 0 ? "" : ` at ${e.dynamic.elevation}° ${e.dynamic.direction ?? "rising"}`} · ${n.latitude ?? 0}°, ${n.longitude ?? 0}° · yearly range ${Zo(r?.[0] ?? 0)}–${Zo(r?.[1] ?? 0)}`;
			return r ? [{
				id: e.id,
				range: r,
				brightness: e.brightness,
				tooltip: i
			}] : [];
		})), j = q(() => {
			let e = /* @__PURE__ */ new Date(`${n.simulationDate ?? (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}T12:00:00`), t = n.steps.map((t) => {
				let r = t.dynamic?.type === "sun" ? qo(t.dynamic, e, n.latitude ?? 0, n.longitude ?? 0) : null, i = r === null ? Xo(t.time) : ((r - e.getTimezoneOffset()) % 1440 + 1440) % 1440;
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
		}), M = q(() => n.simulationDate ?? (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)), re = q(() => {
			let e = S.value;
			if (!e?.dynamic) return null;
			let t = /* @__PURE__ */ new Date(`${M.value}T12:00:00`), r = qo(e.dynamic, t, n.latitude ?? 0, n.longitude ?? 0), i = r === null ? null : ((r - t.getTimezoneOffset()) % 1440 + 1440) % 1440, a = Jo(e.dynamic, t, n.latitude ?? 0, n.longitude ?? 0);
			return {
				time: i === null ? null : Zo(i),
				range: a ? `${Zo(a[0])}–${Zo(a[1])}` : null
			};
		}), ie = q(() => ts(k.value, n.scrubMinutes ?? 720)), ae = q(() => {
			let e = k.value;
			if (!e.length) return "";
			if (e.length === 1) {
				let t = D(e[0].brightness);
				return `M 0,${t} L ${i.value},${t}`;
			}
			let t = ts(k.value, 0), n = ts(k.value, 1440), r = `M 0,${D(t.brightness)}`;
			for (let t of e) r += ` L ${E(Xo(t.time))},${D(t.brightness)}`;
			return r += ` L ${i.value},${D(n.brightness)}`, r;
		}), oe = q(() => {
			let e = ae.value;
			return e ? `${e} L ${i.value},${o.value} L 0,${o.value} Z` : "";
		}), se = q(() => {
			let e = [];
			for (let t = 0; t <= 12; t++) {
				let n = t / 12 * 1440, r = ts(k.value, n);
				e.push({
					offset: `${(t / 12 * 100).toFixed(1)}%`,
					color: ls(r.temp)
				});
			}
			return e;
		});
		function ce(e, t) {
			t.preventDefault(), c.value = e.id, u.value = e.id, r("selectStep", e), r("update:scrubMinutes", Xo(e.time)), e.dynamic ? u.value = null : (window.addEventListener("mousemove", ue), window.addEventListener("mouseup", de));
		}
		function le(e) {
			if (!s.value) return;
			let t = us(s.value, e), i = O(t.x), a = ne(t.y), o = n.steps.find((e) => Math.abs(Xo(e.time) - i) < 20);
			if (o) c.value = o.id, r("update:scrubMinutes", Xo(o.time));
			else {
				let e = {
					id: `step-${Date.now()}`,
					time: Zo(i),
					brightness: a,
					temp: ts(n.steps, i).temp
				}, t = [...n.steps, e];
				r("update:steps", t), c.value = e.id, u.value = e.id, r("update:scrubMinutes", i), window.addEventListener("mousemove", ue), window.addEventListener("mouseup", de);
			}
		}
		function ue(e) {
			if (!u.value || !s.value) return;
			let t = us(s.value, e), i = O(t.x), a = ne(t.y), o = n.steps.find((e) => e.id === u.value);
			o && (o.time = Zo(i), o.brightness = a, r("update:scrubMinutes", i));
		}
		function de() {
			u.value = null, window.removeEventListener("mousemove", ue), window.removeEventListener("mouseup", de);
		}
		mr(() => {
			b && b.disconnect(), window.removeEventListener("mousemove", ue), window.removeEventListener("mouseup", de);
		});
		function fe() {
			let e = n.scrubMinutes ?? 720, t = ts(n.steps, e), i = {
				id: `step-${Date.now()}`,
				time: Zo(e),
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
		return (t, n) => (H(), U("div", { class: P(["bg-slate-900 border rounded-xl p-5 shadow-lg flex flex-col gap-4 transition-colors", e.liveMode === "room" ? "border-rose-500/70 shadow-rose-500/10" : "border-slate-800"]) }, [
			W("div", xf, [W("div", null, [W("h3", Sf, [
				W("span", { class: P(["w-2.5 h-2.5 rounded-full", e.liveMode === "room" ? "bg-rose-500 animate-pulse" : "bg-indigo-500"]) }, null, 2),
				n[14] ||= W("span", null, "24-Hour Circadian Schedule Timeline", -1),
				e.liveMode === "room" ? (H(), U("span", Cf, " Live Timeline Sync ")) : K("", !0)
			]), n[15] ||= W("p", { class: "text-xs text-slate-400 mt-0.5" }, " Click anywhere to add a checkpoint. Drag nodes to adjust time and brightness — playhead follows dragged checkpoints for live preview. ", -1)]), W("div", wf, [
				W("button", {
					onClick: fe,
					class: "text-xs px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 font-semibold text-white transition cursor-pointer flex items-center gap-1.5"
				}, [...n[16] ||= [W("span", null, "+", -1), G(" Add Checkpoint ", -1)]]),
				W("button", {
					onClick: n[0] ||= (e) => f.value = !0,
					class: "text-xs px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition cursor-pointer flex items-center gap-1 border border-slate-700/60",
					title: "Import schedule YAML into this room"
				}, [...n[17] ||= [W("span", null, "📥 Import YAML", -1)]]),
				W("button", {
					onClick: g,
					class: P(["text-xs px-2.5 py-1.5 rounded-lg font-semibold transition cursor-pointer flex items-center gap-1 border", d.value ? "bg-emerald-600 border-emerald-500 text-white" : "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700/60"]),
					title: "Copy room schedule to clipboard as YAML"
				}, [W("span", null, F(d.value ? "✓ Copied!" : "📋 Copy YAML"), 1)], 2)
			])]),
			W("div", Tf, [(H(), U("svg", {
				ref_key: "svgRef",
				ref: s,
				viewBox: `0 0 ${i.value} ${a.value}`,
				class: "w-full h-48 sm:h-56 cursor-crosshair overflow-visible block touch-none select-none",
				onMousedown: le
			}, [
				W("defs", null, [W("linearGradient", Df, [(H(!0), U(V, null, B(se.value, (e, t) => (H(), U("stop", {
					key: t,
					offset: e.offset,
					"stop-color": e.color
				}, null, 8, Of))), 128))]), n[18] ||= W("linearGradient", {
					id: "timelineAreaGlow",
					x1: "0%",
					y1: "0%",
					x2: "0%",
					y2: "100%"
				}, [W("stop", {
					offset: "0%",
					"stop-color": "#6366f1",
					"stop-opacity": "0.38"
				}), W("stop", {
					offset: "100%",
					"stop-color": "#6366f1",
					"stop-opacity": "0.0"
				})], -1)]),
				W("g", kf, [
					W("line", {
						x1: 0,
						y1: D(100),
						x2: i.value,
						y2: D(100)
					}, null, 8, Af),
					W("line", {
						x1: 0,
						y1: D(75),
						x2: i.value,
						y2: D(75)
					}, null, 8, jf),
					W("line", {
						x1: 0,
						y1: D(50),
						x2: i.value,
						y2: D(50)
					}, null, 8, Mf),
					W("line", {
						x1: 0,
						y1: D(25),
						x2: i.value,
						y2: D(25)
					}, null, 8, Nf),
					W("line", {
						x1: 0,
						y1: D(0),
						x2: i.value,
						y2: D(0)
					}, null, 8, Pf)
				]),
				W("g", Ff, [(H(), U(V, null, B([
					3,
					6,
					9,
					12,
					15,
					18,
					21
				], (e) => W("line", {
					key: e,
					x1: E(e * 60),
					y1: 0,
					x2: E(e * 60),
					y2: o.value
				}, null, 8, If)), 64))]),
				W("path", {
					d: oe.value,
					fill: "url(#timelineAreaGlow)"
				}, null, 8, Lf),
				W("path", {
					d: ae.value,
					fill: "none",
					stroke: "#6366f1",
					"stroke-width": "2.5"
				}, null, 8, Rf),
				(H(!0), U(V, null, B(A.value, (e) => (H(), U("g", {
					key: e.id,
					stroke: "#fbbf24",
					"stroke-opacity": "0.45",
					"stroke-dasharray": "2 3",
					"pointer-events": "none"
				}, [W("line", {
					x1: E(e.range[0]),
					x2: E(e.range[1]),
					y1: D(e.brightness),
					y2: D(e.brightness)
				}, [W("title", null, F(e.tooltip), 1)], 8, zf)]))), 128)),
				W("rect", {
					x: 0,
					y: o.value + 6,
					width: i.value,
					height: 10,
					rx: "5",
					fill: "url(#timelineKelvinGrad)"
				}, null, 8, Bf),
				e.scrubMinutes === null ? K("", !0) : (H(), U("line", {
					key: 0,
					x1: E(e.scrubMinutes),
					y1: 4,
					x2: E(e.scrubMinutes),
					y2: o.value + 16,
					stroke: "#ffffff",
					"stroke-width": "2"
				}, null, 8, Vf)),
				e.scrubMinutes === null ? K("", !0) : (H(), U("circle", {
					key: 1,
					cx: E(e.scrubMinutes),
					cy: D(ie.value.brightness),
					r: "5",
					fill: "#38bdf8",
					stroke: "#ffffff",
					"stroke-width": "2"
				}, null, 8, Hf)),
				(H(!0), U(V, null, B(k.value, (e) => (H(), U("g", { key: e.id }, [
					j.value.has(e.id) ? (H(), U("circle", {
						key: 0,
						cx: E(Yt(Xo)(e.time)),
						cy: D(e.brightness),
						r: "13",
						fill: "none",
						stroke: "#fb7185",
						"stroke-width": "2"
					}, null, 8, Uf)) : K("", !0),
					W("circle", {
						cx: E(Yt(Xo)(e.time)),
						cy: D(e.brightness),
						r: l.value === e.id || c.value === e.id ? 8 : 6,
						fill: e.temp ? Yt(ls)(e.temp) : "#6366f1",
						stroke: c.value === e.id || l.value === e.id ? "#ffffff" : "#0f172a",
						"stroke-width": c.value === e.id ? 3 : 2,
						class: "cursor-grab active:cursor-grabbing",
						onMouseenter: (t) => l.value = e.id,
						onMouseleave: n[1] ||= (e) => l.value = null,
						onMousedown: Eo((t) => ce(e, t), ["stop"])
					}, null, 40, Wf),
					e.dynamic ? (H(), U("circle", {
						key: 1,
						cx: E(Yt(Xo)(e.time)),
						cy: D(e.brightness),
						r: "10",
						fill: "none",
						stroke: "#fbbf24",
						"stroke-width": "1.5",
						"pointer-events": "none"
					}, null, 8, Gf)) : K("", !0)
				]))), 128))
			], 40, Ef)), n[19] ||= W("div", { class: "flex justify-between text-[11px] text-slate-400 font-mono mt-2 px-1" }, [
				W("span", null, "00:00"),
				W("span", null, "03:00"),
				W("span", null, "06:00"),
				W("span", null, "09:00"),
				W("span", null, "12:00"),
				W("span", null, "15:00"),
				W("span", null, "18:00"),
				W("span", null, "21:00"),
				W("span", null, "23:59")
			], -1)]),
			S.value ? (H(), U("div", Kf, [
				S.value.dynamic ? (H(), U("div", qf, [
					W("span", null, "Resolved " + F(re.value?.time ?? "Unavailable") + " for " + F(M.value) + ".", 1),
					re.value?.range ? (H(), U("span", Jf, " Yearly range: " + F(re.value.range) + ".", 1)) : K("", !0),
					j.value.has(S.value.id) ? (H(), U("span", Yf, "Collision: this point overlaps another checkpoint within one minute.")) : K("", !0)
				])) : K("", !0),
				W("div", Xf, [W("span", {
					class: "w-5 h-5 rounded-full border border-white/40 shadow-inner",
					style: N({ backgroundColor: S.value.temp ? Yt(ls)(S.value.temp) : "#6366f1" })
				}, null, 4), W("div", Zf, [n[20] ||= W("span", { class: "text-slate-400" }, "Editing Checkpoint:", -1), W("span", Qf, F(S.value.dynamic ? re.value?.time ?? "Unavailable" : S.value.time), 1)])]),
				W("div", $f, [
					W("label", ep, [n[22] ||= G("Point: ", -1), W("select", {
						value: S.value.dynamic ? "dynamic" : "fixed",
						onChange: n[2] ||= (e) => w(e.target.value),
						class: "bg-slate-900 border border-slate-700 text-slate-200 rounded px-2 py-1"
					}, [...n[21] ||= [W("option", { value: "fixed" }, "Fixed Time", -1), W("option", { value: "dynamic" }, "Dynamic", -1)]], 40, tp)]),
					S.value.dynamic ? (H(), U(V, { key: 0 }, [
						W("label", np, [n[23] ||= G("Dynamic Source ", -1), W("select", {
							value: S.value.dynamic.type,
							onChange: n[3] ||= (e) => ee(e.target.value),
							class: "bg-slate-900 border border-slate-700 text-slate-200 rounded px-2 py-1"
						}, [(H(), U(V, null, B(T, (e) => W("option", {
							key: e.type,
							value: e.type,
							disabled: !e.enabled
						}, F(e.label), 9, ip)), 64))], 40, rp)]),
						W("label", ap, [n[25] ||= G("Sun event ", -1), z(W("select", {
							"onUpdate:modelValue": n[4] ||= (e) => S.value.dynamic.event = e,
							onChange: te,
							class: "bg-slate-900 border border-slate-700 text-slate-200 rounded px-2 py-1"
						}, [...n[24] ||= [Qi("<option value=\"sunrise\">Sunrise</option><option value=\"sunset\">Sunset</option><option value=\"solar_noon\">Solar Noon</option><option value=\"solar_midnight\">Solar Midnight</option><option value=\"dawn\">Civil Dawn</option><option value=\"dusk\">Civil Dusk</option><option value=\"elevation\">Elevation Angle</option>", 7)]], 544), [[bo, S.value.dynamic.event]])]),
						S.value.dynamic.event === "elevation" ? (H(), U("label", op, [n[26] ||= G("Angle ° ", -1), z(W("input", {
							type: "number",
							min: "-90",
							max: "90",
							"onUpdate:modelValue": n[5] ||= (e) => S.value.dynamic.elevation = e,
							onChange: te,
							class: "w-16 bg-slate-900 border border-slate-700 rounded px-1 py-1 text-slate-200"
						}, null, 544), [[
							J,
							S.value.dynamic.elevation,
							void 0,
							{ number: !0 }
						]])])) : K("", !0),
						S.value.dynamic.event === "elevation" ? (H(), U("label", sp, [n[28] ||= G("Direction ", -1), z(W("select", {
							"onUpdate:modelValue": n[6] ||= (e) => S.value.dynamic.direction = e,
							onChange: te,
							class: "bg-slate-900 border border-slate-700 text-slate-200 rounded px-2 py-1"
						}, [...n[27] ||= [W("option", { value: "rising" }, "Rising", -1), W("option", { value: "setting" }, "Setting", -1)]], 544), [[bo, S.value.dynamic.direction]])])) : K("", !0),
						W("label", cp, [n[29] ||= G("Offset ", -1), z(W("input", {
							type: "number",
							"onUpdate:modelValue": n[7] ||= (e) => S.value.dynamic.offset_value = e,
							onChange: te,
							class: "w-16 bg-slate-900 border border-slate-700 rounded px-1 py-1 text-slate-200"
						}, null, 544), [[
							J,
							S.value.dynamic.offset_value,
							void 0,
							{ number: !0 }
						]])]),
						z(W("select", {
							"onUpdate:modelValue": n[8] ||= (e) => S.value.dynamic.offset_unit = e,
							onChange: te,
							class: "bg-slate-900 border border-slate-700 text-slate-200 rounded px-2 py-1 text-xs"
						}, [...n[30] ||= [W("option", { value: "time" }, "Minutes", -1), W("option", { value: "angle" }, "Degrees", -1)]], 544), [[bo, S.value.dynamic.offset_unit]])
					], 64)) : K("", !0),
					S.value.dynamic ? K("", !0) : (H(), U("div", lp, [n[31] ||= W("label", { class: "text-xs font-semibold text-slate-400" }, "Time:", -1), z(W("input", {
						type: "time",
						"onUpdate:modelValue": n[9] ||= (e) => S.value.time = e,
						onInput: C,
						class: "bg-slate-900 border border-slate-700 text-slate-200 rounded px-2 py-1 text-xs font-mono focus:border-indigo-500 focus:outline-none"
					}, null, 544), [[J, S.value.time]])])),
					W("div", up, [
						n[32] ||= W("label", { class: "text-xs font-semibold text-slate-400" }, "Brightness:", -1),
						z(W("input", {
							type: "range",
							min: "0",
							max: "100",
							"onUpdate:modelValue": n[10] ||= (e) => S.value.brightness = e,
							onInput: C,
							class: "w-24 accent-indigo-500"
						}, null, 544), [[
							J,
							S.value.brightness,
							void 0,
							{ number: !0 }
						]]),
						W("span", dp, F(S.value.brightness) + "%", 1)
					]),
					W("div", fp, [
						n[33] ||= W("label", { class: "text-xs font-semibold text-slate-400" }, "Kelvin:", -1),
						z(W("input", {
							type: "range",
							min: "2000",
							max: "6500",
							step: "50",
							"onUpdate:modelValue": n[11] ||= (e) => S.value.temp = e,
							onInput: C,
							class: "w-24 accent-amber-400"
						}, null, 544), [[
							J,
							S.value.temp,
							void 0,
							{ number: !0 }
						]]),
						W("span", pp, F(S.value.temp) + " K", 1)
					]),
					e.steps.length > 2 ? (H(), U("button", {
						key: 2,
						onClick: n[12] ||= (e) => pe(S.value.id),
						class: "text-xs text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 px-2.5 py-1 rounded border border-rose-900/50 transition cursor-pointer"
					}, " Delete ")) : K("", !0)
				])
			])) : K("", !0),
			f.value ? (H(), U("div", {
				key: 1,
				class: "fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4",
				onClick: Eo(y, ["self"]),
				onKeydown: Oo(y, ["esc"])
			}, [W("div", mp, [
				W("div", { class: "flex justify-between items-center border-b border-slate-800 pb-3" }, [n[34] ||= W("h4", {
					id: "timeline-import-title",
					class: "text-sm font-bold text-white flex items-center gap-2"
				}, [W("span", null, "📥 Import Circadian Schedule YAML")], -1), W("button", {
					onClick: y,
					class: "text-slate-400 hover:text-white text-lg cursor-pointer px-1 leading-none",
					title: "Close modal"
				}, " × ")]),
				n[36] ||= W("p", { class: "text-xs text-slate-400" }, [
					G(" Paste a Home Assistant "),
					W("code", null, "schedule:"),
					G(" YAML block, a list of steps, or JSON to update this room's circadian timeline: ")
				], -1),
				z(W("textarea", {
					"onUpdate:modelValue": n[13] ||= (e) => p.value = e,
					rows: "9",
					placeholder: "schedule:\n  - time: '06:30'\n    brightness: 15\n    temp: 2200\n  - time: '09:00'\n    brightness: 100\n    temp: 5000",
					class: "w-full bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs rounded-lg p-3 focus:outline-none focus:border-indigo-500",
					onInput: _
				}, null, 544), [[J, p.value]]),
				m.value ? (H(), U("div", hp, [n[35] ||= W("span", { class: "font-bold" }, "⚠️", -1), W("span", null, F(m.value), 1)])) : h.value ? (H(), U("div", gp, [W("span", null, "✓ Ready to import " + F(h.value.length) + " checkpoints (" + F(h.value[0].time) + " – " + F(h.value[h.value.length - 1].time) + ")", 1)])) : K("", !0),
				W("div", _p, [W("button", {
					onClick: y,
					class: "text-xs px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer"
				}, " Cancel "), W("button", {
					onClick: v,
					disabled: !h.value,
					class: P(["text-xs px-4 py-1.5 rounded-lg font-semibold transition", h.value ? "bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer shadow-md shadow-indigo-600/30" : "bg-slate-800 text-slate-500 cursor-not-allowed"])
				}, " Apply to Room ", 10, vp)])
			])], 32)) : K("", !0)
		], 2));
	}
}), xp = { class: "flex items-center justify-between flex-wrap gap-3" }, Sp = { class: "text-base font-bold text-slate-100 flex items-center gap-2" }, Cp = {
	key: 0,
	class: "text-[10px] bg-rose-950/90 text-rose-300 border border-rose-700/70 px-2 py-0.5 rounded-full font-mono uppercase tracking-wider"
}, wp = { class: "flex items-center gap-2 flex-wrap" }, Tp = {
	key: 0,
	class: "bg-rose-950/30 border border-rose-800/50 rounded-lg px-3.5 py-2 flex items-center justify-between flex-wrap gap-2 text-xs"
}, Ep = {
	key: 0,
	class: "font-mono text-[11px] text-rose-300 bg-rose-950/70 px-2 py-0.5 rounded border border-rose-800/60"
}, Dp = {
	key: 1,
	class: "bg-amber-950/30 border border-amber-800/50 rounded-lg px-3.5 py-2 flex items-center justify-between flex-wrap gap-2 text-xs text-amber-200"
}, Op = { class: "grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-950/70 border border-slate-800/80 rounded-lg p-3.5" }, kp = { class: "flex flex-col gap-1.5" }, Ap = { class: "flex justify-between items-center text-xs" }, jp = { class: "font-mono font-bold text-indigo-400 text-sm" }, Mp = ["value"], Np = { class: "flex flex-col gap-1.5" }, Pp = { class: "flex justify-between items-center text-xs" }, Fp = { class: "font-mono font-bold text-amber-400 text-sm" }, Ip = ["value"], Lp = { class: "flex flex-col gap-2" }, Rp = { class: "flex items-center justify-between" }, zp = {
	key: 0,
	class: "text-[11px] font-mono text-rose-400"
}, Bp = { class: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3" }, Vp = { class: "flex items-start justify-between gap-2" }, Hp = { class: "text-xs font-bold text-slate-200 flex items-center gap-1.5" }, Up = {
	key: 0,
	class: "text-[9px] bg-rose-950 text-rose-300 border border-rose-700/70 px-1.5 py-0.2 rounded font-mono uppercase",
	title: "Real light is receiving live commands"
}, Wp = { class: "text-[11px] font-mono text-slate-500" }, Gp = { class: "flex flex-col items-end gap-1" }, Kp = {
	key: 0,
	class: "text-[10px] bg-indigo-950/80 text-indigo-300 border border-indigo-800/60 px-1.5 py-0.5 rounded font-mono"
}, qp = ["onClick"], Jp = ["onClick"], Yp = { class: "flex items-center gap-2 mt-1" }, Xp = { class: "flex-1 flex flex-col gap-1" }, Zp = { class: "flex justify-between text-[11px] font-mono" }, Qp = { class: "font-bold text-slate-200" }, $p = { class: "w-full bg-slate-800 h-1.5 rounded-full overflow-hidden" }, em = { class: "flex justify-between text-[11px] text-slate-400 font-mono pt-1 border-t border-slate-800/60" }, tm = { class: "font-bold text-amber-300" }, nm = { class: "flex flex-wrap items-center gap-3 bg-slate-950/70 border border-slate-800 rounded-lg p-3 text-xs" }, rm = ["value"], im = ["value"], am = { class: "font-mono text-emerald-300" }, om = { class: "text-slate-400" }, sm = ["value"], cm = { class: "text-slate-400" }, lm = ["value"], um = ["onClick"], dm = /* @__PURE__ */ Yn({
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
		let n = e, r = t, i = q(() => n.seasonDate || (/* @__PURE__ */ new Date()).toISOString().slice(0, 10)), a = q(() => Math.floor(((/* @__PURE__ */ new Date(`${i.value}T00:00:00`)).getTime() - (/* @__PURE__ */ new Date(`${i.value.slice(0, 4)}-01-01T00:00:00`)).getTime()) / 864e5) + 1), o = q(() => (/* @__PURE__ */ new Date(`${i.value}T12:00:00`)).toLocaleDateString(void 0, {
			month: "short",
			day: "numeric"
		})), s = q(() => {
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
		let l = q(() => Zo(n.modelValue)), u = q(() => ss.lastCommandLog.value), d = /* @__PURE__ */ R(!1), f = null;
		function p() {
			d.value ? (f && clearInterval(f), d.value = !1) : (d.value = !0, f = setInterval(() => {
				let e = (n.modelValue + 5) % 1440;
				r("update:modelValue", e);
			}, 50));
		}
		mr(() => {
			f && clearInterval(f);
		});
		let m = q(() => n.lightIds.map((e) => {
			let t = n.mockLights.find((t) => t.entity_id === e), r = t?.name || e.replace("light.", ""), i = !t?.supported_color_modes || t.supported_color_modes.includes("color_temp"), a = ns({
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
				swatchColor: ls(a.temp, a.brightness > 0 ? 1 : .2),
				brightnessCurveName: o?.name,
				dimToWarmCurveName: s?.name,
				liveState: ss.liveStates[e] || null
			};
		}));
		return (t, n) => (H(), U("div", { class: P(["bg-slate-900 border rounded-xl p-5 shadow-lg flex flex-col gap-4 transition-colors", e.liveMode === "room" ? "border-rose-500/70 shadow-rose-500/10" : "border-slate-800"]) }, [
			W("div", xp, [W("div", null, [W("h3", Sp, [
				W("span", { class: P(["w-2.5 h-2.5 rounded-full animate-pulse", e.liveMode === "room" ? "bg-rose-500" : "bg-emerald-500"]) }, null, 2),
				n[8] ||= W("span", null, "Real-Time Scrubbing & Room Simulator", -1),
				e.liveMode === "room" ? (H(), U("span", Cp, " Live Hardware Sync Active ")) : K("", !0)
			]), n[9] ||= W("p", { class: "text-xs text-slate-400 mt-0.5" }, " Simulate 24h schedule transitions and room brightness overrides. Enable Live Room Mode to drive physical lights in real time. ", -1)]), W("div", wp, [W("button", {
				onClick: p,
				class: P(["text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5", d.value ? "bg-amber-600 hover:bg-amber-500 text-white" : "bg-slate-800 hover:bg-slate-700 text-slate-200"])
			}, [W("span", null, F(d.value ? "⏸ Pause 24h Cycle" : "▶ Play 24h Cycle"), 1)], 2), W("button", {
				onClick: n[0] ||= (e) => t.$emit("toggleLiveRoom"),
				class: P(["text-xs font-semibold px-3.5 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-2 border", e.liveMode === "room" ? "bg-rose-600 hover:bg-rose-500 text-white border-rose-400 shadow-md shadow-rose-600/25" : "bg-slate-950 hover:bg-slate-800 text-slate-200 border-slate-700"])
			}, [W("span", { class: P(["w-2 h-2 rounded-full", e.liveMode === "room" ? "bg-white animate-ping" : "bg-rose-500"]) }, null, 2), W("span", null, F(e.liveMode === "room" ? "Stop Room Live Mode" : "Live Mode: Timeline & Room Curves"), 1)], 2)])]),
			e.liveMode === "room" ? (H(), U("div", Tp, [n[10] ||= W("div", { class: "flex items-center gap-2 text-rose-200" }, [W("span", { class: "font-semibold" }, "⚡ Room Live Mode Active:"), W("span", { class: "text-rose-300/90" }, " Physical fixtures in this room mirror the timeline and room brightness curves below. ")], -1), u.value ? (H(), U("div", Ep, " [" + F(u.value.time) + "] " + F(u.value.summary), 1)) : K("", !0)])) : e.liveMode === "dim_to_warm" ? (H(), U("div", Dp, [n[11] ||= W("span", null, [
				G(" 🟠 "),
				W("strong", null, "Dim-to-Warm Calibration Live Mode"),
				G(" is currently driving curve fixtures. Switching to Room Live Mode will pause Dim-to-Warm calibration. ")
			], -1), W("button", {
				onClick: n[1] ||= (e) => t.$emit("toggleLiveRoom"),
				class: "text-[11px] font-semibold bg-amber-600/80 hover:bg-amber-500 text-white px-2.5 py-1 rounded cursor-pointer transition"
			}, " Switch to Room Live Mode ")])) : K("", !0),
			W("div", Op, [W("div", kp, [
				W("div", Ap, [n[12] ||= W("span", { class: "font-semibold text-slate-300" }, "⏰ Scrub Time of Day:", -1), W("span", jp, F(l.value), 1)]),
				W("input", {
					type: "range",
					min: "0",
					max: "1439",
					value: e.modelValue,
					onInput: n[2] ||= (e) => t.$emit("update:modelValue", Number(e.target.value)),
					class: "accent-indigo-500 cursor-pointer"
				}, null, 40, Mp),
				n[13] ||= W("div", { class: "flex justify-between text-[10px] text-slate-500 font-mono" }, [
					W("span", null, "00:00 (Night)"),
					W("span", null, "06:00 (Dawn)"),
					W("span", null, "12:00 (Noon)"),
					W("span", null, "18:00 (Dusk)"),
					W("span", null, "23:59")
				], -1)
			]), W("div", Np, [
				W("div", Pp, [n[14] ||= W("span", { class: "font-semibold text-slate-300" }, "🔆 Room Target Brightness:", -1), W("span", Fp, F(e.roomBrightness) + "%", 1)]),
				W("input", {
					type: "range",
					min: "0",
					max: "100",
					value: e.roomBrightness,
					onInput: n[3] ||= (e) => t.$emit("update:roomBrightness", Number(e.target.value)),
					class: "accent-amber-400 cursor-pointer"
				}, null, 40, Ip),
				n[15] ||= W("div", { class: "flex justify-between text-[10px] text-slate-500 font-mono" }, [
					W("span", null, "0% (Off)"),
					W("span", null, "25%"),
					W("span", null, "50%"),
					W("span", null, "75%"),
					W("span", null, "100% (Max)")
				], -1)
			])]),
			W("div", Lp, [W("div", Rp, [n[16] ||= W("span", { class: "text-xs font-semibold text-slate-400" }, "Calculated Physical Light States:", -1), e.liveMode === "room" ? (H(), U("span", zp, " Syncing " + F(m.value.length) + " fixture(s) to Home Assistant ", 1)) : K("", !0)]), W("div", Bp, [(H(!0), U(V, null, B(m.value, (r) => (H(), U("div", {
				key: r.lightId,
				class: P(["bg-slate-950/90 border rounded-lg p-3 flex flex-col gap-2 shadow-sm transition-colors", e.liveMode === "room" ? "border-rose-500/40" : "border-slate-800"])
			}, [
				W("div", Vp, [W("div", null, [W("div", Hp, [W("span", null, F(r.friendlyName), 1), e.liveMode === "room" && r.liveState ? (H(), U("span", Up, " LIVE ")) : K("", !0)]), W("div", Wp, F(r.lightId), 1)]), W("div", Gp, [r.brightnessCurveName ? (H(), U("span", Kp, F(r.brightnessCurveName), 1)) : K("", !0), r.dimToWarmCurveName ? (H(), U("button", {
					key: 1,
					type: "button",
					onClick: (e) => t.$emit("openLightDtw", r.lightId),
					class: "text-[10px] bg-amber-950/80 hover:bg-amber-900 border border-amber-800/60 hover:border-amber-400 text-amber-300 px-1.5 py-0.5 rounded font-mono transition cursor-pointer flex items-center gap-1 shadow-sm",
					title: "Edit Dim-to-Warm curve for this light"
				}, [n[17] ||= W("span", null, "🌡️", -1), W("span", null, F(r.dimToWarmCurveName), 1)], 8, qp)) : (H(), U("button", {
					key: 2,
					type: "button",
					onClick: (e) => t.$emit("openLightDtw", r.lightId),
					class: "text-[10px] text-slate-500 hover:text-amber-400 border border-slate-800 hover:border-slate-700 px-1.5 py-0.5 rounded font-mono transition cursor-pointer",
					title: "Assign Dim-to-Warm curve to this light"
				}, " + DTW ", 8, Jp))])]),
				W("div", Yp, [W("div", {
					class: "w-6 h-6 rounded border border-white/20 shadow-sm shrink-0 transition-colors duration-150",
					style: N({ backgroundColor: r.swatchColor })
				}, null, 4), W("div", Xp, [W("div", Zp, [n[18] ||= W("span", { class: "text-slate-400" }, "Output:", -1), W("span", Qp, F(r.brightness) + "%", 1)]), W("div", $p, [W("div", {
					class: "bg-indigo-500 h-full transition-all duration-150",
					style: N({ width: `${r.brightness}%` })
				}, null, 4)])])]),
				W("div", em, [n[19] ||= W("span", null, "Color Temp:", -1), W("span", tm, F(r.supportsKelvin ? `${r.temp} K` : "Fixed / Dimmable Only"), 1)])
			], 2))), 128))])]),
			W("div", nm, [
				n[22] ||= W("label", {
					class: "font-semibold text-slate-300",
					for: "season-date"
				}, "Simulate time of year:", -1),
				W("input", {
					id: "season-date",
					type: "date",
					value: i.value,
					onInput: n[4] ||= (e) => t.$emit("update:seasonDate", e.target.value),
					class: "bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200"
				}, null, 40, rm),
				W("input", {
					"aria-label": "Day of year",
					type: "range",
					min: "1",
					max: "365",
					value: a.value,
					onInput: n[5] ||= (e) => c(Number(e.target.value)),
					class: "accent-emerald-500"
				}, null, 40, im),
				W("span", am, F(o.value) + " · day " + F(a.value) + "/365", 1),
				W("label", om, [n[20] ||= G("Lat ", -1), W("input", {
					type: "number",
					min: "-90",
					max: "90",
					step: "0.01",
					value: e.latitude,
					onInput: n[6] ||= (e) => t.$emit("update:latitude", Number(e.target.value)),
					class: "w-20 bg-slate-900 border border-slate-700 rounded px-1 py-1 text-slate-200"
				}, null, 40, sm)]),
				W("label", cm, [n[21] ||= G("Lon ", -1), W("input", {
					type: "number",
					min: "-180",
					max: "180",
					step: "0.01",
					value: e.longitude,
					onInput: n[7] ||= (e) => t.$emit("update:longitude", Number(e.target.value)),
					class: "w-20 bg-slate-900 border border-slate-700 rounded px-1 py-1 text-slate-200"
				}, null, 40, lm)]),
				(H(!0), U(V, null, B(s.value, (e) => (H(), U("button", {
					key: e.label,
					onClick: (n) => t.$emit("update:seasonDate", e.date),
					class: "px-2 py-1 bg-slate-800 hover:bg-slate-700 rounded text-slate-300"
				}, F(e.label), 9, um))), 128))
			])
		], 2));
	}
}), fm = { class: "bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col gap-4" }, pm = { class: "flex items-center justify-between flex-wrap gap-3 border-b border-slate-800/80 pb-3" }, mm = { class: "flex items-center gap-2 flex-wrap" }, hm = ["value"], gm = {
	key: 0,
	class: "flex flex-col gap-4"
}, _m = { class: "flex items-center justify-between text-xs text-slate-400 flex-wrap gap-2" }, vm = { class: "flex items-center gap-2 flex-wrap" }, ym = {
	key: 0,
	class: "flex items-center gap-1.5"
}, bm = { class: "font-bold text-slate-200 font-mono" }, xm = {
	key: 1,
	class: "flex items-center gap-1.5 flex-wrap"
}, Sm = { class: "flex items-center gap-1" }, Cm = {
	key: 0,
	class: "text-rose-400 text-[11px] font-medium"
}, wm = ["onClick"], Tm = {
	key: 2,
	class: "relative inline-block"
}, Em = {
	key: 0,
	class: "absolute left-0 top-full mt-1 bg-slate-950 border border-slate-700 rounded shadow-xl py-1 z-30 min-w-[160px]"
}, Dm = ["onClick"], Om = { class: "relative select-none bg-slate-950/70 border border-slate-800/80 rounded-lg p-2" }, km = ["viewBox"], Am = {
	stroke: "rgba(255, 255, 255, 0.07)",
	"stroke-dasharray": "3 3"
}, jm = [
	"y1",
	"x2",
	"y2"
], Mm = [
	"x1",
	"x2",
	"y2"
], Nm = [
	"x1",
	"y1",
	"x2",
	"y2"
], Pm = ["d"], Fm = ["d"], Im = [
	"cx",
	"cy",
	"r",
	"stroke",
	"stroke-width",
	"onMouseenter",
	"onMousedown",
	"onDblclick"
], Lm = { class: "flex items-center gap-2 flex-wrap pt-1" }, Rm = { class: "text-slate-500 text-[10px]" }, zm = ["onUpdate:modelValue"], Bm = ["onUpdate:modelValue"], Vm = ["onClick"], Hm = {
	class: "bg-slate-900 border border-slate-700 rounded-xl w-full max-w-xl p-5 shadow-2xl flex flex-col gap-4 text-slate-100",
	role: "dialog",
	"aria-modal": "true",
	"aria-labelledby": "curve-import-title"
}, Um = {
	key: 0,
	class: "bg-rose-950/70 border border-rose-800 text-rose-300 text-xs px-3 py-2 rounded-lg flex items-center gap-2"
}, Wm = {
	key: 1,
	class: "flex flex-col gap-3"
}, Gm = { class: "bg-emerald-950/60 border border-emerald-800 text-emerald-300 text-xs px-3 py-2 rounded-lg" }, Km = { class: "bg-slate-950/60 border border-slate-800 rounded-lg p-3 flex flex-col gap-2.5 text-xs" }, qm = { class: "flex items-center gap-2 cursor-pointer" }, Jm = { class: "text-slate-200" }, Ym = { class: "text-indigo-400 font-mono" }, Xm = { class: "flex items-center gap-2 cursor-pointer" }, Zm = {
	key: 0,
	class: "pl-6 pt-1 flex items-center gap-2"
}, Qm = {
	key: 0,
	class: "text-rose-400 text-[11px]"
}, $m = { class: "flex justify-end items-center gap-2 pt-2 border-t border-slate-800" }, eh = ["disabled"], th = 24, nh = 18, rh = /* @__PURE__ */ Yn({
	__name: "CurveEditor",
	props: {
		brightnessCurves: {},
		roomLights: { default: () => [] }
	},
	emits: ["openGlobalDtw", "update:previewRoomBrightness"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = q(() => Object.keys(n.brightnessCurves)), a = /* @__PURE__ */ R(i.value[0] || "");
		Rn(i, (e) => {
			e.includes(a.value) || (a.value = e[0] || "");
		});
		let o = q(() => n.brightnessCurves[a.value] || Object.values(n.brightnessCurves)[0] || null), s = /* @__PURE__ */ R(!1), c = /* @__PURE__ */ R(""), l = /* @__PURE__ */ R(null), u = /* @__PURE__ */ R(null), d = /* @__PURE__ */ R(!1), f = /* @__PURE__ */ R(!1), p = /* @__PURE__ */ R(""), m = /* @__PURE__ */ R(null), h = /* @__PURE__ */ R(null), g = /* @__PURE__ */ R("active"), _ = /* @__PURE__ */ R(""), v = /* @__PURE__ */ R(null);
		async function y() {
			o.value && await hf(yf(o.value.points, o.value.name)) && (d.value = !0, setTimeout(() => {
				d.value = !1;
			}, 2e3));
		}
		function b() {
			if (!p.value.trim()) {
				m.value = null, h.value = null, v.value = null;
				return;
			}
			let e = bf(p.value);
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
		Rn(a, () => {
			s.value && w();
		});
		function C() {
			o.value && (c.value = o.value.name, l.value = null, s.value = !0, vn(() => {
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
		let ee = /* @__PURE__ */ R(!1), te = q(() => o.value ? n.roomLights.filter((e) => !o.value.lights.includes(e)) : []);
		function E(e) {
			return Uo.getFriendlyName(e);
		}
		function D(e) {
			o.value && (o.value.lights.includes(e) || o.value.lights.push(e), ee.value = !1);
		}
		function O(e) {
			o.value && (o.value.lights = o.value.lights.filter((t) => t !== e));
		}
		let ne = /* @__PURE__ */ R(800), k = /* @__PURE__ */ R(256), A = /* @__PURE__ */ R(null), j = /* @__PURE__ */ R(null), M = /* @__PURE__ */ R(null), re = null;
		function ie() {
			if (!A.value) return;
			let e = A.value.getBoundingClientRect();
			e.width > 0 && e.height > 0 && (ne.value = Math.round(e.width), k.value = Math.round(e.height));
		}
		ur(() => {
			ie(), typeof ResizeObserver < "u" && (re = new ResizeObserver(() => ie()), A.value && re.observe(A.value));
		}), mr(() => {
			re && re.disconnect(), window.removeEventListener("mousemove", fe), window.removeEventListener("mouseup", pe);
		});
		function ae(e) {
			return th + e / 100 * (ne.value - 48);
		}
		function N(e) {
			return k.value - nh - e / 100 * (k.value - 36);
		}
		function oe(e) {
			let t = (e - th) / (ne.value - 48);
			return Math.max(0, Math.min(100, Math.round(t * 100)));
		}
		function se(e) {
			let t = (k.value - nh - e) / (k.value - 36);
			return Math.max(0, Math.min(100, Math.round(t * 100)));
		}
		let ce = q(() => {
			if (!o.value || !o.value.points.length) return "";
			let e = [...o.value.points].sort((e, t) => e[0] - t[0]), t = `M ${ae(e[0][0])},${N(e[0][1])}`;
			for (let n = 1; n < e.length; n++) t += ` L ${ae(e[n][0])},${N(e[n][1])}`;
			return t;
		}), le = q(() => {
			let e = ce.value;
			if (!e || !o.value || !o.value.points.length) return "";
			let t = [...o.value.points].sort((e, t) => e[0] - t[0]), n = t[0], r = t[t.length - 1];
			return `${e} L ${ae(r[0])},${N(0)} L ${ae(n[0])},${N(0)} Z`;
		});
		function ue(e, t) {
			t.preventDefault(), j.value = e, window.addEventListener("mousemove", fe), window.addEventListener("mouseup", pe);
		}
		function de(e) {
			if (!A.value || !o.value) return;
			let t = us(A.value, e), n = oe(t.x), i = se(t.y), a = o.value.points.findIndex((e) => Math.abs(e[0] - n) < 5 && Math.abs(e[1] - i) < 5);
			a === -1 ? (o.value.points.push([n, i]), o.value.points.sort((e, t) => e[0] - t[0]), j.value = o.value.points.findIndex((e) => e[0] === n && e[1] === i), r("update:previewRoomBrightness", n)) : j.value = a, window.addEventListener("mousemove", fe), window.addEventListener("mouseup", pe);
		}
		function fe(e) {
			if (j.value === null || !A.value || !o.value) return;
			let t = us(A.value, e), n = oe(t.x), i = se(t.y);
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
		return (e, t) => (H(), U("div", fm, [
			W("div", pm, [t[12] ||= W("div", { class: "flex items-center gap-2" }, [W("span", { class: "text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5" }, [W("span", null, "📈 Room Brightness Distribution Curves")])], -1), W("div", mm, [
				z(W("select", {
					"onUpdate:modelValue": t[0] ||= (e) => a.value = e,
					class: "bg-slate-950 border border-slate-700 text-slate-200 rounded-lg px-2.5 py-1 text-xs font-medium focus:border-indigo-500 focus:outline-none"
				}, [(H(!0), U(V, null, B(i.value, (e) => (H(), U("option", {
					key: e,
					value: e
				}, F(e), 9, hm))), 128))], 512), [[bo, a.value]]),
				W("button", {
					onClick: he,
					class: "text-xs px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition cursor-pointer"
				}, " + New Curve "),
				W("button", {
					onClick: t[1] ||= (e) => f.value = !0,
					class: "text-xs px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition cursor-pointer flex items-center gap-1 border border-slate-700/60",
					title: "Import brightness curve YAML"
				}, [...t[10] ||= [W("span", null, "📥 Import YAML", -1)]]),
				W("button", {
					onClick: y,
					class: P(["text-xs px-2.5 py-1 rounded-lg font-medium transition cursor-pointer flex items-center gap-1 border", d.value ? "bg-emerald-600 border-emerald-500 text-white" : "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700/60"]),
					title: "Copy active curve points as YAML"
				}, [W("span", null, F(d.value ? "✓ Copied!" : "📋 Copy YAML"), 1)], 2),
				W("button", {
					onClick: t[2] ||= (t) => e.$emit("openGlobalDtw"),
					class: "text-xs px-2.5 py-1 rounded-lg bg-amber-950/70 hover:bg-amber-900/80 border border-amber-800/80 text-amber-300 font-medium transition cursor-pointer flex items-center gap-1",
					title: "Open Global Dim-to-Warm Curves manager"
				}, [...t[11] ||= [W("span", null, "🌡️ Dim-to-Warm Curves →", -1)]])
			])]),
			o.value ? (H(), U("div", gm, [
				W("div", _m, [W("div", vm, [
					s.value ? (H(), U("div", xm, [W("div", Sm, [
						z(W("input", {
							ref_key: "renameInputRef",
							ref: u,
							"onUpdate:modelValue": t[3] ||= (e) => c.value = e,
							type: "text",
							placeholder: "Curve name",
							class: "bg-slate-950 border border-indigo-500 text-slate-100 font-mono rounded px-2 py-0.5 text-xs focus:outline-none w-36 sm:w-48",
							onKeydown: [Oo(T, ["enter"]), Oo(w, ["esc"])]
						}, null, 544), [[J, c.value]]),
						W("button", {
							onClick: T,
							class: "px-2 py-0.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold cursor-pointer",
							title: "Save new name"
						}, " ✓ "),
						W("button", {
							onClick: w,
							class: "px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] cursor-pointer",
							title: "Cancel renaming"
						}, " ✕ ")
					]), l.value ? (H(), U("span", Cm, F(l.value), 1)) : K("", !0)])) : (H(), U("div", ym, [W("span", bm, F(o.value.name), 1), W("button", {
						onClick: C,
						class: "text-[11px] px-1.5 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 hover:border-slate-600 transition cursor-pointer flex items-center gap-1",
						title: "Rename curve"
					}, [...t[13] ||= [W("span", null, "✎", -1), W("span", null, "Rename", -1)]])])),
					t[14] ||= W("span", { class: "text-slate-400" }, "applied to room fixtures:", -1),
					(H(!0), U(V, null, B(o.value.lights, (e) => (H(), U("span", {
						key: e,
						class: "inline-flex items-center gap-1 bg-slate-800 text-indigo-300 px-1.5 py-0.5 rounded text-[11px] font-mono"
					}, [W("span", null, F(E(e)), 1), W("button", {
						onClick: (t) => O(e),
						class: "text-slate-500 hover:text-rose-400 cursor-pointer text-xs",
						title: "Remove fixture from curve"
					}, " × ", 8, wm)]))), 128)),
					te.value.length > 0 ? (H(), U("div", Tm, [W("button", {
						onClick: t[4] ||= (e) => ee.value = !ee.value,
						class: "text-[11px] bg-slate-800 hover:bg-slate-700 text-slate-300 px-1.5 py-0.5 rounded border border-slate-700 cursor-pointer"
					}, " + Attach Room Light "), ee.value ? (H(), U("div", Em, [(H(!0), U(V, null, B(te.value, (e) => (H(), U("button", {
						key: e,
						onClick: (t) => D(e),
						class: "w-full text-left px-3 py-1 text-xs text-slate-200 hover:bg-slate-800 font-mono block cursor-pointer"
					}, F(E(e)), 9, Dm))), 128))])) : K("", !0)])) : K("", !0)
				]), t[15] ||= W("div", { class: "text-[11px] text-slate-500" }, " Click canvas to add point. Double-click point to delete. ", -1)]),
				W("div", Om, [(H(), U("svg", {
					ref_key: "svgRef",
					ref: A,
					viewBox: `0 0 ${ne.value} ${k.value}`,
					class: "w-full h-48 sm:h-64 cursor-crosshair overflow-visible block touch-none select-none",
					onMousedown: de
				}, [
					t[16] ||= W("defs", null, [W("linearGradient", {
						id: "curveGradient",
						x1: "0%",
						y1: "0%",
						x2: "0%",
						y2: "100%"
					}, [W("stop", {
						offset: "0%",
						"stop-color": "#6366f1",
						"stop-opacity": "0.35"
					}), W("stop", {
						offset: "100%",
						"stop-color": "#6366f1",
						"stop-opacity": "0.0"
					})])], -1),
					W("g", Am, [(H(), U(V, null, B([
						0,
						25,
						50,
						75,
						100
					], (e) => W("line", {
						key: `h-${e}`,
						x1: th,
						y1: N(e),
						x2: ne.value - th,
						y2: N(e)
					}, null, 8, jm)), 64)), (H(), U(V, null, B([
						0,
						25,
						50,
						75,
						100
					], (e) => W("line", {
						key: `v-${e}`,
						x1: ae(e),
						y1: nh,
						x2: ae(e),
						y2: k.value - nh
					}, null, 8, Mm)), 64))]),
					W("line", {
						x1: ae(0),
						y1: N(0),
						x2: ae(100),
						y2: N(100),
						stroke: "rgba(255, 255, 255, 0.15)",
						"stroke-dasharray": "4 4",
						"stroke-width": "1.5"
					}, null, 8, Nm),
					W("path", {
						d: le.value,
						fill: "url(#curveGradient)"
					}, null, 8, Pm),
					W("path", {
						d: ce.value,
						fill: "none",
						stroke: "#6366f1",
						"stroke-width": "2.5"
					}, null, 8, Fm),
					(H(!0), U(V, null, B(o.value.points, (e, n) => (H(), U("g", { key: n }, [W("circle", {
						cx: ae(e[0]),
						cy: N(e[1]),
						r: j.value === n || M.value === n ? 8 : 6,
						fill: "#6366f1",
						stroke: j.value === n || M.value === n ? "#ffffff" : "#0f172a",
						"stroke-width": j.value === n ? 3 : 2,
						class: "cursor-grab active:cursor-grabbing",
						onMouseenter: (e) => M.value = n,
						onMouseleave: t[5] ||= (e) => M.value = null,
						onMousedown: Eo((e) => ue(n, e), ["stop"]),
						onDblclick: Eo((e) => me(n), ["stop"])
					}, null, 40, Im)]))), 128))
				], 40, km)), t[17] ||= W("div", { class: "flex justify-between text-[10px] text-slate-500 font-mono mt-1 px-4" }, [
					W("span", null, "0% Room Brightness"),
					W("span", null, "50%"),
					W("span", null, "100% Room Brightness")
				], -1)]),
				W("div", Lm, [t[22] ||= W("span", { class: "text-xs font-semibold text-slate-400" }, "Control Points:", -1), (H(!0), U(V, null, B(o.value.points, (e, n) => (H(), U("div", {
					key: n,
					class: "flex items-center gap-1 bg-slate-950 border border-slate-800 rounded px-2 py-1 text-xs font-mono"
				}, [
					W("span", Rm, "#" + F(n + 1), 1),
					t[18] ||= W("span", { class: "text-indigo-400" }, "R:", -1),
					z(W("input", {
						type: "number",
						min: "0",
						max: "100",
						"onUpdate:modelValue": (t) => e[0] = t,
						class: "w-10 bg-slate-900 border border-slate-700 text-center rounded px-0.5 py-0.5 text-xs text-slate-200"
					}, null, 8, zm), [[
						J,
						e[0],
						void 0,
						{ number: !0 }
					]]),
					t[19] ||= W("span", { class: "text-slate-400" }, "%", -1),
					t[20] ||= W("span", { class: "text-indigo-400 ml-1" }, "F:", -1),
					z(W("input", {
						type: "number",
						min: "0",
						max: "100",
						"onUpdate:modelValue": (t) => e[1] = t,
						class: "w-10 bg-slate-900 border border-slate-700 text-center rounded px-0.5 py-0.5 text-xs text-slate-200"
					}, null, 8, Bm), [[
						J,
						e[1],
						void 0,
						{ number: !0 }
					]]),
					t[21] ||= W("span", { class: "text-slate-400" }, "%", -1),
					o.value.points.length > 2 ? (H(), U("button", {
						key: 0,
						onClick: (e) => me(n),
						class: "text-rose-400 hover:text-rose-300 ml-1 cursor-pointer font-bold",
						title: "Remove point"
					}, " × ", 8, Vm)) : K("", !0)
				]))), 128))])
			])) : K("", !0),
			f.value ? (H(), U("div", {
				key: 1,
				class: "fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4",
				onClick: Eo(S, ["self"]),
				onKeydown: Oo(S, ["esc"])
			}, [W("div", Hm, [
				W("div", { class: "flex justify-between items-center border-b border-slate-800 pb-3" }, [t[23] ||= W("h4", {
					id: "curve-import-title",
					class: "text-sm font-bold text-white flex items-center gap-2"
				}, [W("span", null, "📥 Import Brightness Distribution Curve YAML")], -1), W("button", {
					onClick: S,
					class: "text-slate-400 hover:text-white text-lg cursor-pointer px-1 leading-none",
					title: "Close modal"
				}, " × ")]),
				t[28] ||= W("p", { class: "text-xs text-slate-400" }, [
					G(" Paste YAML containing curve points (e.g. "),
					W("code", null, "points: [[0, 0], [50, 80], [100, 100]]"),
					G(" or a full curve definition): ")
				], -1),
				z(W("textarea", {
					"onUpdate:modelValue": t[6] ||= (e) => p.value = e,
					rows: "8",
					placeholder: "points:\n  - [0, 0]\n  - [40, 20]\n  - [100, 100]",
					class: "w-full bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs rounded-lg p-3 focus:outline-none focus:border-indigo-500",
					onInput: b
				}, null, 544), [[J, p.value]]),
				m.value ? (H(), U("div", Um, [t[24] ||= W("span", { class: "font-bold" }, "⚠️", -1), W("span", null, F(m.value), 1)])) : h.value ? (H(), U("div", Wm, [W("div", Gm, " ✓ Ready to import " + F(h.value.length) + " points (Room 0%–100%) ", 1), W("div", Km, [
					t[27] ||= W("span", { class: "font-semibold text-slate-300 uppercase tracking-wider text-[11px]" }, "Import Destination", -1),
					W("label", qm, [z(W("input", {
						type: "radio",
						value: "active",
						"onUpdate:modelValue": t[7] ||= (e) => g.value = e,
						class: "accent-indigo-500"
					}, null, 512), [[yo, g.value]]), W("span", Jm, [t[25] ||= G(" Apply to active curve: ", -1), W("strong", Ym, F(o.value?.name), 1)])]),
					W("label", Xm, [z(W("input", {
						type: "radio",
						value: "new",
						"onUpdate:modelValue": t[8] ||= (e) => g.value = e,
						class: "accent-indigo-500"
					}, null, 512), [[yo, g.value]]), t[26] ||= W("span", { class: "text-slate-200" }, "Create as a new curve:", -1)]),
					g.value === "new" ? (H(), U("div", Zm, [z(W("input", {
						"onUpdate:modelValue": t[9] ||= (e) => _.value = e,
						type: "text",
						placeholder: "curve_name",
						class: "bg-slate-900 border border-slate-700 text-slate-100 rounded px-2.5 py-1 text-xs font-mono focus:border-indigo-500 focus:outline-none"
					}, null, 512), [[J, _.value]]), v.value ? (H(), U("span", Qm, F(v.value), 1)) : K("", !0)])) : K("", !0)
				])])) : K("", !0),
				W("div", $m, [W("button", {
					onClick: S,
					class: "text-xs px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer"
				}, " Cancel "), W("button", {
					onClick: x,
					disabled: !h.value,
					class: P(["text-xs px-4 py-1.5 rounded-lg font-semibold transition", h.value ? "bg-indigo-600 hover:bg-indigo-500 text-white cursor-pointer shadow-md shadow-indigo-600/30" : "bg-slate-800 text-slate-500 cursor-not-allowed"])
				}, " Apply Curve ", 10, eh)])
			])], 32)) : K("", !0)
		]));
	}
}), ih = { class: "bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col gap-4" }, ah = { class: "flex items-center justify-between flex-wrap gap-2" }, oh = { class: "flex items-center gap-2" }, sh = { class: "relative bg-slate-950 border border-slate-800 rounded-lg p-3 font-mono text-xs text-slate-200 leading-relaxed overflow-x-auto max-h-96" }, ch = {
	key: 0,
	class: "fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
}, lh = { class: "bg-slate-900 border border-slate-700 rounded-xl w-full max-w-2xl p-6 shadow-2xl flex flex-col gap-4" }, uh = { class: "flex justify-between items-center" }, dh = {
	key: 0,
	class: "text-xs text-rose-400 bg-rose-950/50 border border-rose-900/60 rounded p-2"
}, fh = { class: "flex justify-end gap-2" }, ph = /* @__PURE__ */ Yn({
	__name: "YamlViewer",
	props: { config: {} },
	emits: ["update:config"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ R(!1), a = /* @__PURE__ */ R(!1), o = /* @__PURE__ */ R(""), s = /* @__PURE__ */ R(null), c = q(() => {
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
			}), mf({ scheduled_scenes: e }, {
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
				let e = Ou(o.value);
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
		return (e, t) => (H(), U("div", ih, [
			W("div", ah, [t[4] ||= W("div", null, [W("h3", { class: "text-base font-bold text-slate-100 flex items-center gap-2" }, [W("span", { class: "w-2.5 h-2.5 rounded-full bg-cyan-500" }), G(" Home Assistant YAML Configuration ")]), W("p", { class: "text-xs text-slate-400 mt-0.5" }, [
				G(" Bi-directional YAML synchronization for your "),
				W("code", null, "configuration.yaml"),
				G(". ")
			])], -1), W("div", oh, [W("button", {
				onClick: t[0] ||= (e) => a.value = !0,
				class: "text-xs px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition cursor-pointer"
			}, " 📥 Import YAML "), W("button", {
				onClick: l,
				class: P(["text-xs px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer flex items-center gap-1.5", i.value ? "bg-emerald-600 text-white" : "bg-indigo-600 hover:bg-indigo-500 text-white"])
			}, [W("span", null, F(i.value ? "✓ Copied!" : "📋 Copy YAML"), 1)], 2)])]),
			W("div", sh, [W("pre", null, [W("code", null, F(c.value), 1)])]),
			a.value ? (H(), U("div", ch, [W("div", lh, [
				W("div", uh, [t[5] ||= W("h4", { class: "text-base font-bold text-white" }, "Import Existing scheduled_scenes YAML", -1), W("button", {
					onClick: t[1] ||= (e) => a.value = !1,
					class: "text-slate-400 hover:text-white text-lg"
				}, "×")]),
				t[6] ||= W("p", { class: "text-xs text-slate-400" }, [
					G(" Paste your existing "),
					W("code", null, "scheduled_scenes:"),
					G(" YAML snippet below to populate the visual studio: ")
				], -1),
				z(W("textarea", {
					"onUpdate:modelValue": t[2] ||= (e) => o.value = e,
					rows: "12",
					placeholder: "scheduled_scenes:\n  curves: ...\n  programs: ...",
					class: "w-full bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs rounded-lg p-3 focus:outline-none focus:border-indigo-500"
				}, null, 512), [[J, o.value]]),
				s.value ? (H(), U("div", dh, F(s.value), 1)) : K("", !0),
				W("div", fh, [W("button", {
					onClick: t[3] ||= (e) => a.value = !1,
					class: "px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold cursor-pointer"
				}, " Cancel "), W("button", {
					onClick: u,
					class: "px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold cursor-pointer"
				}, " Apply to Studio ")])
			])])) : K("", !0)
		]));
	}
}), mh = { class: "flex flex-col gap-2" }, hh = { class: "flex items-center justify-between gap-3 flex-wrap" }, gh = { class: "flex items-center gap-2" }, _h = { class: "text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5" }, vh = { class: "text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.2 rounded-full font-mono" }, yh = { class: "relative" }, bh = { class: "flex items-center justify-between border-b border-slate-800 pb-2" }, xh = { class: "relative" }, Sh = { class: "flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none text-[11px]" }, Ch = ["onClick"], wh = { class: "max-h-56 overflow-y-auto flex flex-col gap-1 pr-1" }, Th = {
	key: 0,
	class: "text-center py-4 text-xs text-slate-500"
}, Eh = ["onClick"], Dh = { class: "flex flex-col min-w-0" }, Oh = { class: "text-xs font-semibold text-slate-200 group-hover:text-indigo-300 truncate" }, kh = { class: "text-[10px] font-mono text-slate-500 truncate" }, Ah = { class: "flex items-center gap-2 shrink-0" }, jh = {
	key: 0,
	class: "text-[10px] bg-slate-900 border border-slate-800 text-slate-400 px-1.5 py-0.5 rounded"
}, Mh = {
	key: 1,
	class: "text-[10px] bg-amber-950/60 border border-amber-900/60 text-amber-300 font-mono px-1 py-0.5 rounded",
	title: "Color Temperature Range"
}, Nh = { class: "border-t border-slate-800 pt-2.5 flex flex-col gap-1.5" }, Ph = { class: "flex items-center gap-1.5" }, Fh = ["onKeydown"], Ih = ["disabled"], Lh = { class: "flex flex-wrap gap-1.5 items-center" }, Rh = {
	key: 0,
	class: "text-xs text-slate-500 italic py-1"
}, zh = { class: "flex flex-col min-w-0" }, Bh = { class: "text-[11px] font-sans font-semibold text-slate-200 leading-tight truncate" }, Vh = { class: "text-[9px] text-slate-500 font-mono leading-none truncate" }, Hh = { class: "flex items-center gap-1 ml-auto sm:ml-1 shrink-0" }, Uh = ["onClick", "title"], Wh = ["onClick"], Gh = ["onClick"], Kh = ["onClick", "title"], qh = /* @__PURE__ */ Yn({
	__name: "RoomLightManager",
	props: {
		modelValue: {},
		roomName: {},
		curves: { default: () => ({}) }
	},
	emits: ["update:modelValue", "openLightDtw"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = /* @__PURE__ */ R(!1), a = /* @__PURE__ */ R(""), o = /* @__PURE__ */ R(null), s = /* @__PURE__ */ R(""), c = /* @__PURE__ */ R(null), l = /* @__PURE__ */ R(null), u = q(() => Uo.getAllAreas()), d = q(() => Uo.getAllLights()), f = q(() => {
			let e = d.value.filter((e) => !n.modelValue.includes(e.entity_id));
			if (o.value && (e = e.filter((e) => e.area_id === o.value)), a.value.trim()) {
				let t = a.value.trim().toLowerCase();
				e = e.filter((e) => e.entity_id.toLowerCase().includes(t) || e.name.toLowerCase().includes(t) || e.area_name && e.area_name.toLowerCase().includes(t));
			}
			return e;
		}), p = q(() => {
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
			return Uo.getFriendlyName(e);
		}
		function b(e) {
			let t = e.composedPath();
			i.value && c.value && !t.includes(c.value) && l.value && !t.includes(l.value) && (i.value = !1);
		}
		return ur(() => {
			window.addEventListener("click", b);
		}), mr(() => {
			window.removeEventListener("click", b);
		}), (t, n) => (H(), U("div", mh, [W("div", hh, [W("div", gh, [W("label", _h, [n[4] ||= W("span", null, "💡 Room Fixtures", -1), W("span", vh, F(e.modelValue.length), 1)])]), W("div", yh, [W("button", {
			ref_key: "triggerBtnRef",
			ref: l,
			onClick: h,
			class: "text-xs px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition cursor-pointer flex items-center gap-1.5 shadow-sm shadow-indigo-500/20"
		}, [...n[5] ||= [W("span", null, "+ Add Light", -1), W("span", { class: "text-[10px] opacity-80" }, "▾", -1)]], 512), i.value ? (H(), U("div", {
			key: 0,
			ref_key: "dropdownRef",
			ref: c,
			class: "absolute right-0 mt-2 w-[min(20rem,calc(100vw-2rem))] sm:w-96 max-w-[calc(100vw-2rem)] bg-slate-900 border border-slate-700/80 rounded-xl shadow-2xl z-50 p-3.5 flex flex-col gap-3 backdrop-blur-md"
		}, [
			W("div", bh, [n[6] ||= W("span", { class: "text-xs font-bold text-slate-200" }, "Select Fixtures from Home Assistant", -1), W("button", {
				onClick: n[0] ||= (e) => i.value = !1,
				class: "text-slate-400 hover:text-slate-200 text-sm cursor-pointer"
			}, " × ")]),
			W("div", xh, [z(W("input", {
				"onUpdate:modelValue": n[1] ||= (e) => a.value = e,
				type: "text",
				placeholder: "Search by name, entity ID, or area...",
				class: "w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500",
				autofocus: ""
			}, null, 512), [[J, a.value]])]),
			W("div", Sh, [W("button", {
				onClick: n[2] ||= (e) => o.value = null,
				class: P(["px-2 py-0.5 rounded-md whitespace-nowrap transition cursor-pointer font-medium", o.value === null ? "bg-indigo-600 text-white" : "bg-slate-950 text-slate-400 hover:text-slate-200"])
			}, " All Areas ", 2), (H(!0), U(V, null, B(u.value, (e) => (H(), U("button", {
				key: e.area_id,
				onClick: (t) => o.value = e.area_id,
				class: P(["px-2 py-0.5 rounded-md whitespace-nowrap transition cursor-pointer font-medium flex items-center gap-1", o.value === e.area_id ? "bg-indigo-600 text-white" : "bg-slate-950 text-slate-400 hover:text-slate-200"])
			}, [W("span", null, F(e.name), 1)], 10, Ch))), 128))]),
			W("div", wh, [f.value.length === 0 ? (H(), U("div", Th, " No unassigned fixtures found matching filter. ")) : K("", !0), (H(!0), U(V, null, B(f.value, (e) => (H(), U("button", {
				key: e.entity_id,
				onClick: (t) => g(e.entity_id),
				class: "w-full text-left bg-slate-950/70 hover:bg-slate-800 border border-slate-800/80 hover:border-indigo-500/50 rounded-lg p-2 transition flex items-center justify-between gap-2 group cursor-pointer"
			}, [W("div", Dh, [W("div", Oh, F(e.name), 1), W("div", kh, F(e.entity_id), 1)]), W("div", Ah, [
				e.area_name ? (H(), U("span", jh, F(e.area_name), 1)) : K("", !0),
				e.min_color_temp_kelvin ? (H(), U("span", Mh, F(e.min_color_temp_kelvin) + "-" + F(e.max_color_temp_kelvin) + "K ", 1)) : K("", !0),
				n[7] ||= W("span", { class: "text-indigo-400 font-bold text-xs opacity-0 group-hover:opacity-100 transition-opacity" }, " + Add ", -1)
			])], 8, Eh))), 128))]),
			W("div", Nh, [n[8] ||= W("label", { class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider" }, " Add Custom Entity ID ", -1), W("div", Ph, [z(W("input", {
				"onUpdate:modelValue": n[3] ||= (e) => s.value = e,
				onKeydown: Oo(Eo(v, ["prevent"]), ["enter"]),
				type: "text",
				placeholder: "light.my_fixture",
				class: "flex-1 bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500"
			}, null, 40, Fh), [[J, s.value]]), W("button", {
				onClick: v,
				disabled: !p.value,
				class: "px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-slate-200 text-xs font-medium transition cursor-pointer"
			}, " Add ", 8, Ih)])])
		], 512)) : K("", !0)])]), W("div", Lh, [e.modelValue.length === 0 ? (H(), U("div", Rh, " No lights assigned to this room yet. Click \"+ Add Light\" to assign fixtures. ")) : K("", !0), (H(!0), U(V, null, B(e.modelValue, (e) => (H(), U("div", {
			key: e,
			class: "group text-xs bg-slate-950 border border-slate-800 hover:border-slate-700 text-slate-300 pl-2.5 pr-1.5 py-1 rounded-lg font-mono flex flex-wrap items-center gap-x-2 gap-y-1 max-w-full transition shadow-sm"
		}, [
			n[12] ||= W("span", { class: "w-2 h-2 rounded-full bg-indigo-400 shrink-0" }, null, -1),
			W("div", zh, [W("span", Bh, F(y(e)), 1), W("span", Vh, F(e), 1)]),
			W("div", Hh, [m(e) ? (H(), U("button", {
				key: 0,
				type: "button",
				onClick: Eo((n) => t.$emit("openLightDtw", e), ["stop"]),
				class: "text-[10px] bg-amber-950/70 border border-amber-800/80 hover:border-amber-500 text-amber-300 px-1.5 py-0.5 rounded cursor-pointer transition flex items-center gap-1 font-mono",
				title: `Global Dim-to-Warm: ${m(e)}. Click to edit.`
			}, [n[9] ||= W("span", null, "🌡️", -1), W("span", null, F(m(e)), 1)], 8, Uh)) : (H(), U("button", {
				key: 1,
				type: "button",
				onClick: Eo((n) => t.$emit("openLightDtw", e), ["stop"]),
				class: "text-[10px] text-slate-500 hover:text-amber-400 border border-transparent hover:border-slate-700 px-1 py-0.5 rounded cursor-pointer transition",
				title: "Assign Global Dim-to-Warm Curve"
			}, " + DTW ", 8, Wh)), W("button", {
				type: "button",
				onClick: Eo((n) => t.$emit("openLightDtw", e), ["stop"]),
				class: "text-slate-500 hover:text-amber-300 p-0.5 rounded hover:bg-slate-800 transition cursor-pointer",
				title: "Configure Dim-to-Warm curve for this light"
			}, [...n[10] ||= [W("svg", {
				class: "w-3.5 h-3.5",
				viewBox: "0 0 20 20",
				fill: "currentColor"
			}, [W("path", {
				"fill-rule": "evenodd",
				d: "M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z",
				"clip-rule": "evenodd"
			})], -1)]], 8, Gh)]),
			W("button", {
				onClick: (t) => _(e),
				class: "ml-1 text-slate-500 hover:text-rose-400 p-0.5 rounded transition cursor-pointer hover:bg-rose-950/40",
				title: `Remove ${e} from room`
			}, [...n[11] ||= [W("svg", {
				class: "w-3.5 h-3.5",
				viewBox: "0 0 20 20",
				fill: "currentColor"
			}, [W("path", {
				"fill-rule": "evenodd",
				d: "M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",
				"clip-rule": "evenodd"
			})], -1)]], 8, Kh)
		]))), 128))])]));
	}
}), Jh = { class: "flex flex-col gap-2" }, Yh = { class: "relative flex items-center justify-between gap-3 flex-wrap" }, Xh = { class: "flex items-center gap-2" }, Zh = { class: "text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5" }, Qh = { class: "text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.2 rounded-full font-mono" }, $h = { class: "flex items-center justify-between border-b border-slate-800 pb-2" }, eg = { class: "flex items-center gap-2 min-w-0" }, tg = { class: "text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded-full font-mono shrink-0" }, ng = { class: "relative" }, rg = { class: "flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none text-[11px]" }, ig = ["onClick"], ag = { class: "max-h-56 overflow-y-auto flex flex-col gap-1 pr-1" }, og = {
	key: 0,
	class: "text-center py-4 text-xs text-slate-500"
}, sg = ["disabled", "onClick"], cg = { class: "flex flex-col min-w-0" }, lg = { class: "text-xs font-semibold text-slate-200 group-hover:text-emerald-300 truncate" }, ug = { class: "text-[10px] font-mono text-slate-500 truncate" }, dg = { class: "flex items-center gap-1.5 shrink-0 flex-wrap justify-end" }, fg = {
	key: 0,
	class: "text-[10px] bg-slate-900 border border-slate-800 text-slate-400 px-1.5 py-0.5 rounded"
}, pg = {
	key: 1,
	class: "text-[10px] bg-slate-900 border border-slate-800 text-slate-300 font-mono px-1.5 py-0.5 rounded"
}, mg = { class: "text-[10px] bg-emerald-950/70 border border-emerald-800/70 text-emerald-300 font-mono px-1.5 py-0.5 rounded" }, hg = {
	key: 2,
	class: "text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded font-semibold"
}, gg = { class: "border-t border-slate-800 pt-2.5 flex flex-col gap-1.5" }, _g = ["onKeydown"], vg = { class: "flex items-center gap-1.5 min-w-0" }, yg = ["value"], bg = ["disabled"], xg = {
	key: 0,
	class: "text-[11px] text-rose-400"
}, Sg = { class: "flex flex-wrap gap-1.5 items-center" }, Cg = {
	key: 0,
	class: "text-xs text-slate-500 italic py-1"
}, wg = ["onClick"], Tg = { class: "text-[11px] font-sans font-semibold text-slate-200 leading-tight truncate" }, Eg = { class: "text-[9px] text-slate-500 font-mono leading-none truncate" }, Dg = { class: "text-[10px] bg-emerald-950/70 border border-emerald-800/80 text-emerald-300 px-1.5 py-0.5 rounded font-mono shrink-0" }, Og = ["title"], kg = { class: "flex items-center gap-1 ml-auto sm:ml-0 shrink-0" }, Ag = ["onClick", "title"], jg = ["onClick", "title"], Mg = { class: "flex items-center justify-between gap-2 border-b border-slate-800 pb-2" }, Ng = { class: "min-w-0" }, Pg = { class: "text-xs font-bold text-slate-100 truncate" }, Fg = { class: "text-[10px] font-mono text-slate-500 truncate" }, Ig = { class: "flex flex-col gap-1.5" }, Lg = ["value"], Rg = ["value"], zg = { class: "bg-slate-900/80 border border-slate-800 rounded-lg p-2 flex flex-col gap-1" }, Bg = {
	key: 0,
	class: "text-[11px] text-slate-500 italic"
}, Vg = {
	key: 1,
	class: "flex flex-wrap gap-1"
}, Hg = { class: "text-emerald-300" }, Ug = { class: "grid grid-cols-1 sm:grid-cols-3 gap-2" }, Wg = { class: "flex flex-col gap-1" }, Gg = ["for"], Kg = ["id", "value"], qg = { class: "flex flex-col gap-1" }, Jg = ["for"], Yg = ["id", "value"], Xg = { class: "flex flex-col gap-1" }, Zg = ["for"], Qg = ["id", "value"], $g = { class: "flex flex-col gap-1.5" }, e_ = {
	key: 0,
	class: "text-[11px] text-slate-500 italic"
}, t_ = {
	key: 1,
	class: "flex flex-wrap gap-1.5"
}, n_ = ["onClick"], r_ = { class: "border-t border-slate-800 pt-2.5 flex flex-col gap-2" }, i_ = {
	key: 0,
	class: "text-[10px] font-mono text-emerald-400 ml-1"
}, a_ = { class: "text-[10px] text-slate-400" }, o_ = {
	key: 0,
	class: "flex flex-col gap-2.5"
}, s_ = {
	key: 0,
	class: "flex flex-col gap-1.5"
}, c_ = { class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider" }, l_ = { class: "max-h-56 overflow-y-auto flex flex-col gap-1.5 pr-1" }, u_ = { class: "flex items-center gap-1.5 flex-1 min-w-0" }, d_ = { class: "text-[11px] font-mono text-slate-200 truncate" }, f_ = {
	key: 0,
	class: "text-[9px] bg-emerald-950/80 border border-emerald-800 text-emerald-300 px-1 py-0.2 rounded shrink-0"
}, p_ = { class: "flex items-center gap-1 shrink-0 max-w-full" }, m_ = [
	"aria-label",
	"value",
	"onChange"
], h_ = ["value"], g_ = ["onClick", "title"], __ = {
	key: 1,
	class: "flex flex-col gap-1.5"
}, v_ = { class: "flex items-center gap-1.5 flex-1 min-w-0" }, y_ = { class: "text-[11px] font-mono text-slate-200 truncate" }, b_ = { class: "flex items-center gap-1 shrink-0 max-w-full" }, x_ = [
	"aria-label",
	"value",
	"onChange"
], S_ = ["value"], C_ = ["onClick", "title"], w_ = { class: "flex flex-col gap-1 border-t border-slate-800/80 pt-2" }, T_ = { class: "flex flex-wrap sm:flex-nowrap items-center gap-1.5 min-w-0" }, E_ = ["list"], D_ = ["id"], O_ = ["value"], k_ = { class: "flex items-center gap-1.5 flex-1 sm:flex-initial min-w-0" }, A_ = ["value"], j_ = ["disabled"], M_ = /* @__PURE__ */ Yn({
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
		}, c = e, l = t, u = q(() => c.modelValue ?? []), d = /* @__PURE__ */ R(!1), f = /* @__PURE__ */ R(""), p = /* @__PURE__ */ R(null), m = /* @__PURE__ */ R(""), h = /* @__PURE__ */ R("custom"), g = /* @__PURE__ */ R(null), _ = q(() => g.value === null ? null : u.value[g.value] ?? null), v = /* @__PURE__ */ R(!1), y = /* @__PURE__ */ R(""), b = /* @__PURE__ */ R("resume_schedule"), x = /* @__PURE__ */ R(null), S = /* @__PURE__ */ R(null), C = /* @__PURE__ */ R(null), w = /* @__PURE__ */ R(null), T = q(() => Uo.getAllAreas()), ee = q(() => {
			if (!c.roomName) return null;
			let e = c.roomName.toLowerCase().replace(/[^a-z0-9]/g, "_"), t = T.value.find((t) => t.area_id === e || t.name.toLowerCase() === c.roomName?.toLowerCase());
			return t ? t.area_id : null;
		}), te = q(() => p.value ? T.value.find((e) => e.area_id === p.value)?.name ?? p.value : "current filter"), E = q(() => {
			let e = (c.roomName ?? "").trim().toLowerCase();
			return c.availablePrograms.filter((t) => t.trim().toLowerCase() !== e);
		}), D = q(() => new Set(u.value.map((e) => e.topic))), O = q(() => Uo.getAllZ2mSwitches()), ne = q(() => {
			let e = f.value.trim().toLowerCase(), t = [...O.value];
			e ? t = t.filter((t) => t.name.toLowerCase().includes(e) || t.topic.toLowerCase().includes(e) || t.model && t.model.toLowerCase().includes(e) || t.manufacturer && t.manufacturer.toLowerCase().includes(e) || n[t.recommended_profile].toLowerCase().includes(e) || t.area_name && t.area_name.toLowerCase().includes(e)) : p.value && (t = t.filter((e) => e.area_id === p.value));
			let r = ee.value;
			return t.sort((e, t) => {
				let n = +!!D.value.has(e.topic), i = +!!D.value.has(t.topic);
				if (n !== i) return n - i;
				let a = r && e.area_id === r ? 0 : 1, o = r && t.area_id === r ? 0 : 1;
				return a === o ? e.name.localeCompare(t.name) : a - o;
			}), t;
		}), k = q(() => {
			let e = m.value;
			if (!e.trim()) return "";
			if (e.includes("+") || e.includes("#")) return "MQTT wildcards (+ and #) are not allowed.";
			if (/[\x00-\x1f\x7f]/.test(e)) return "MQTT topic cannot contain control characters.";
			let t = e.trim().replace(/\/+$/, "");
			return t ? D.value.has(t) ? "This MQTT topic is already bound to this room." : "" : "MQTT topic must not be empty.";
		}), A = q(() => m.value.trim().length > 0 && !k.value);
		function j() {
			d.value = !d.value, d.value && (g.value = null, f.value = "", p.value = null, vn(() => {
				C.value?.focus();
			}));
		}
		function M(e) {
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
		function re() {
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
		function ie(e) {
			let t = u.value.filter((t, n) => n !== e);
			g.value === e ? g.value = null : g.value !== null && g.value > e && --g.value, l("update:modelValue", t);
		}
		function ae(e) {
			d.value = !1, g.value === e ? g.value = null : (g.value = e, v.value = !!(u.value[e]?.actions && Object.keys(u.value[e].actions).length > 0));
		}
		function N(e, t) {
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
			N(e, { [t]: o });
		}
		function se(e, t) {
			return (e.companion_programs ?? []).includes(t);
		}
		function ce(e, t) {
			let n = u.value[e]?.companion_programs ?? [];
			N(e, { companion_programs: n.includes(t) ? n.filter((e) => e !== t) : [...n, t] });
		}
		function le(e, t, n) {
			let r = u.value[e];
			if (!r) return;
			let i = { ...r.actions ?? {} }, o = a[r.profile]?.[t];
			o !== void 0 && n === o ? delete i[t] : i[t] = n, N(e, { actions: Object.keys(i).length > 0 ? i : void 0 });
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
			delete n[t], N(e, { actions: Object.keys(n).length > 0 ? n : void 0 });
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
			let t = Uo.getZ2mSwitchByTopic(e.topic);
			if (t?.name) return t.name;
			let n = e.topic.split("/");
			return n[n.length - 1] || e.topic;
		}
		function _e(e) {
			let t = e.composedPath();
			if (d.value && x.value && !t.includes(x.value) && S.value && !t.includes(S.value) && (d.value = !1), g.value !== null) {
				let e = Array.isArray(w.value) ? w.value[0] : w.value;
				e && !t.includes(e) && (g.value = null);
			}
		}
		return ur(() => {
			window.addEventListener("click", _e);
		}), mr(() => {
			window.removeEventListener("click", _e);
		}), (e, t) => (H(), U("div", Jh, [
			W("div", Yh, [W("div", Xh, [W("label", Zh, [t[17] ||= W("span", null, "🎛️ Z2M Switches", -1), W("span", Qh, F(u.value.length), 1)])]), W("div", null, [W("button", {
				ref_key: "triggerBtnRef",
				ref: S,
				type: "button",
				onClick: j,
				class: "text-xs px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold transition cursor-pointer flex items-center gap-1.5 shadow-sm shadow-emerald-500/20"
			}, [...t[18] ||= [W("span", null, "+ Add Z2M Switch", -1), W("span", { class: "text-[10px] opacity-80" }, "▾", -1)]], 512), d.value ? (H(), U("div", {
				key: 0,
				ref_key: "dropdownRef",
				ref: x,
				class: "absolute left-0 sm:left-auto sm:right-0 top-full mt-2 w-full sm:w-96 max-w-[calc(100vw-2rem)] bg-slate-900 border border-slate-700/80 rounded-xl shadow-2xl z-50 p-3.5 flex flex-col gap-3 backdrop-blur-md"
			}, [
				W("div", $h, [W("div", eg, [t[19] ||= W("span", { class: "text-xs font-bold text-slate-200 truncate" }, "Found Zigbee2MQTT Devices", -1), W("span", tg, F(ne.value.length) + "/" + F(O.value.length), 1)]), W("button", {
					type: "button",
					onClick: t[0] ||= (e) => d.value = !1,
					class: "text-slate-400 hover:text-slate-200 text-sm cursor-pointer shrink-0"
				}, " × ")]),
				W("div", ng, [z(W("input", {
					ref_key: "searchInputRef",
					ref: C,
					"onUpdate:modelValue": t[1] ||= (e) => f.value = e,
					type: "search",
					placeholder: "Search found devices by name, topic, model, or area...",
					"aria-label": "Search Zigbee2MQTT devices",
					class: "w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 pr-7 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
				}, null, 512), [[J, f.value]]), f.value ? (H(), U("button", {
					key: 0,
					type: "button",
					onClick: t[2] ||= (e) => f.value = "",
					"aria-label": "Clear device search",
					class: "absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 text-xs cursor-pointer"
				}, " × ")) : K("", !0)]),
				W("div", rg, [W("button", {
					type: "button",
					onClick: t[3] ||= (e) => p.value = null,
					class: P(["px-2 py-0.5 rounded-md whitespace-nowrap transition cursor-pointer font-medium", p.value === null ? "bg-emerald-600 text-white" : "bg-slate-950 text-slate-400 hover:text-slate-200"])
				}, " All Areas ", 2), (H(!0), U(V, null, B(T.value, (e) => (H(), U("button", {
					key: e.area_id,
					type: "button",
					onClick: (t) => p.value = e.area_id,
					class: P(["px-2 py-0.5 rounded-md whitespace-nowrap transition cursor-pointer font-medium", p.value === e.area_id ? "bg-emerald-600 text-white" : "bg-slate-950 text-slate-400 hover:text-slate-200"])
				}, F(e.name), 11, ig))), 128))]),
				W("div", ag, [ne.value.length === 0 ? (H(), U("div", og, " No Zigbee2MQTT devices match \"" + F(f.value || te.value) + "\". ", 1)) : K("", !0), (H(!0), U(V, null, B(ne.value, (e) => (H(), U("button", {
					key: e.topic,
					type: "button",
					disabled: D.value.has(e.topic),
					onClick: (t) => M(e),
					class: P(["w-full text-left border rounded-lg p-2 transition flex items-center justify-between gap-2 group", D.value.has(e.topic) ? "bg-slate-950/40 border-slate-800/60 opacity-60 cursor-default" : "bg-slate-950/70 hover:bg-slate-800 border-slate-800/80 hover:border-emerald-500/50 cursor-pointer"])
				}, [W("div", cg, [W("div", lg, F(e.name), 1), W("div", ug, F(e.topic), 1)]), W("div", dg, [
					e.area_name ? (H(), U("span", fg, F(e.area_name), 1)) : K("", !0),
					e.model ? (H(), U("span", pg, F(e.model), 1)) : K("", !0),
					W("span", mg, F(n[e.recommended_profile]), 1),
					D.value.has(e.topic) ? (H(), U("span", hg, " Added ")) : K("", !0)
				])], 10, sg))), 128))]),
				W("div", gg, [
					t[20] ||= W("label", { class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider" }, " Add Manual MQTT Topic ", -1),
					z(W("input", {
						"onUpdate:modelValue": t[4] ||= (e) => m.value = e,
						onKeydown: Oo(Eo(re, ["prevent"]), ["enter"]),
						type: "text",
						placeholder: "zigbee2mqtt/hallway_switch",
						class: "w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-xs font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500"
					}, null, 40, _g), [[J, m.value]]),
					W("div", vg, [z(W("select", {
						"onUpdate:modelValue": t[5] ||= (e) => h.value = e,
						"aria-label": "Manual switch profile",
						class: "flex-1 min-w-0 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-200 focus:outline-none focus:border-emerald-500"
					}, [(H(), U(V, null, B(r, (e) => W("option", {
						key: e.value,
						value: e.value
					}, F(e.label), 9, yg)), 64))], 512), [[bo, h.value]]), W("button", {
						type: "button",
						onClick: re,
						disabled: !A.value,
						class: "shrink-0 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-slate-200 text-xs font-medium transition cursor-pointer"
					}, " Add ", 8, bg)]),
					k.value ? (H(), U("p", xg, F(k.value), 1)) : K("", !0)
				])
			], 512)) : K("", !0)])]),
			W("div", Sg, [u.value.length === 0 ? (H(), U("div", Cg, " No Zigbee2MQTT switches bound to this room yet. Click \"+ Add Z2M Switch\" to bind a wall switch or remote. ")) : K("", !0), (H(!0), U(V, null, B(u.value, (e, r) => (H(), U("div", {
				key: e.topic,
				class: "max-w-full"
			}, [W("div", { class: P(["group text-xs bg-slate-950 border text-slate-300 pl-2.5 pr-1.5 py-1 rounded-lg flex flex-wrap items-center gap-x-2 gap-y-1 max-w-full transition shadow-sm", g.value === r ? "border-emerald-500" : "border-slate-800 hover:border-slate-700"]) }, [
				t[23] ||= W("span", { class: "w-2 h-2 rounded-full bg-emerald-400 shrink-0" }, null, -1),
				W("button", {
					type: "button",
					onClick: Eo((e) => ae(r), ["stop"]),
					class: "flex flex-col text-left cursor-pointer min-w-0 max-w-full"
				}, [W("span", Tg, F(ge(e)), 1), W("span", Eg, F(e.topic), 1)], 8, wg),
				W("span", Dg, F(n[e.profile]), 1),
				e.companion_programs && e.companion_programs.length > 0 ? (H(), U("span", {
					key: 0,
					class: "text-[10px] bg-indigo-950/70 border border-indigo-800/80 text-indigo-300 px-1.5 py-0.5 rounded font-mono shrink-0",
					title: `Companions: ${e.companion_programs.join(", ")}`
				}, " +" + F(e.companion_programs.length) + " room" + F(e.companion_programs.length === 1 ? "" : "s"), 9, Og)) : K("", !0),
				W("div", kg, [W("button", {
					type: "button",
					onClick: Eo((e) => ae(r), ["stop"]),
					class: "text-slate-500 hover:text-emerald-300 p-0.5 rounded hover:bg-slate-800 transition cursor-pointer",
					title: `Configure ${e.topic}`
				}, [...t[21] ||= [W("svg", {
					class: "w-3.5 h-3.5",
					viewBox: "0 0 20 20",
					fill: "currentColor"
				}, [W("path", {
					"fill-rule": "evenodd",
					d: "M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z",
					"clip-rule": "evenodd"
				})], -1)]], 8, Ag), W("button", {
					type: "button",
					onClick: Eo((e) => ie(r), ["stop"]),
					class: "text-slate-500 hover:text-rose-400 p-0.5 rounded transition cursor-pointer hover:bg-rose-950/40",
					title: `Remove ${e.topic} from room`
				}, [...t[22] ||= [W("svg", {
					class: "w-3.5 h-3.5",
					viewBox: "0 0 20 20",
					fill: "currentColor"
				}, [W("path", {
					"fill-rule": "evenodd",
					d: "M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z",
					"clip-rule": "evenodd"
				})], -1)]], 8, jg)])
			], 2)]))), 128))]),
			_.value && g.value !== null ? (H(), U("div", {
				key: 0,
				ref_key: "editorRef",
				ref: w,
				onClick: t[16] ||= Eo(() => {}, ["stop"]),
				class: "w-full bg-slate-950/90 border border-emerald-700/60 rounded-xl shadow-xl p-3.5 sm:p-4 flex flex-col gap-3.5 min-w-0"
			}, [
				W("div", Mg, [W("div", Ng, [W("div", Pg, F(ge(_.value)), 1), W("div", Fg, F(_.value.topic), 1)]), W("button", {
					type: "button",
					onClick: t[6] ||= (e) => g.value = null,
					class: "text-slate-400 hover:text-slate-200 text-sm cursor-pointer shrink-0"
				}, " × ")]),
				W("div", Ig, [
					t[25] ||= W("label", { class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider" }, " Device Profile ", -1),
					W("select", {
						value: _.value.profile,
						onChange: t[7] ||= (e) => N(g.value, { profile: e.target.value }),
						class: "w-full bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
					}, [(H(), U(V, null, B(r, (e) => W("option", {
						key: e.value,
						value: e.value
					}, F(e.label), 9, Rg)), 64))], 40, Lg),
					W("div", zg, [t[24] ||= W("span", { class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider" }, " Active Button Mappings ", -1), he(_.value).length === 0 ? (H(), U("div", Bg, " No mappings configured yet. Add custom action overrides below. ")) : (H(), U("div", Vg, [(H(!0), U(V, null, B(he(_.value), ([e, t]) => (H(), U("span", {
						key: e,
						class: "text-[10px] font-mono bg-slate-950 border border-slate-800 text-slate-300 px-1.5 py-0.5 rounded break-all"
					}, [G(F(e) + " → ", 1), W("span", Hg, F(t), 1)]))), 128))]))])
				]),
				W("div", Ug, [
					W("div", Wg, [W("label", {
						for: `step-${g.value}`,
						class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider"
					}, " Click Step (%) ", 8, Gg), W("input", {
						id: `step-${g.value}`,
						type: "number",
						min: "1",
						max: "50",
						value: _.value.step ?? 10,
						onInput: t[8] ||= (e) => oe(g.value, "step", e.target.value, 1, 50),
						class: "w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs font-mono text-slate-100 focus:outline-none focus:border-emerald-500"
					}, null, 40, Kg)]),
					W("div", qg, [W("label", {
						for: `hold-rate-${g.value}`,
						class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider"
					}, " Hold Speed (%/s) ", 8, Jg), W("input", {
						id: `hold-rate-${g.value}`,
						type: "number",
						min: "5",
						max: "50",
						value: _.value.hold_rate ?? 20,
						onInput: t[9] ||= (e) => oe(g.value, "hold_rate", e.target.value, 5, 50),
						class: "w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs font-mono text-slate-100 focus:outline-none focus:border-emerald-500"
					}, null, 40, Yg)]),
					W("div", Xg, [W("label", {
						for: `min-hold-${g.value}`,
						class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider"
					}, " Hold Dim Floor (%) ", 8, Zg), W("input", {
						id: `min-hold-${g.value}`,
						type: "number",
						min: "0",
						max: "20",
						value: _.value.min_hold_brightness ?? 1,
						onInput: t[10] ||= (e) => oe(g.value, "min_hold_brightness", e.target.value, 0, 20),
						class: "w-full bg-slate-900 border border-slate-700 rounded-lg px-2 py-1 text-xs font-mono text-slate-100 focus:outline-none focus:border-emerald-500"
					}, null, 40, Qg)])
				]),
				t[31] ||= W("p", { class: "text-[10px] text-slate-400 -mt-2" }, [
					G(" Hold Dim Floor: "),
					W("code", { class: "text-slate-300" }, "0%"),
					G(" turns lights off when dimmed all the way down; "),
					W("code", { class: "text-slate-300" }, "1–20%"),
					G(" clamps at the lowest dim level. ")
				], -1),
				W("div", $g, [t[26] ||= W("label", { class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider" }, " Companion Rooms (Optional) ", -1), E.value.length === 0 ? (H(), U("div", e_, " Add another room to enable companion-room long-press controls. ")) : (H(), U("div", t_, [(H(!0), U(V, null, B(E.value, (e) => (H(), U("button", {
					key: e,
					type: "button",
					onClick: (t) => ce(g.value, e),
					class: P(["text-[11px] px-2 py-0.5 rounded-full border transition cursor-pointer font-mono", se(_.value, e) ? "bg-indigo-600 border-indigo-500 text-white" : "bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-200"])
				}, F(e), 11, n_))), 128))]))]),
				W("div", r_, [W("button", {
					type: "button",
					onClick: t[11] ||= (e) => v.value = !v.value,
					class: "flex items-center justify-between text-[11px] font-semibold text-slate-300 hover:text-white cursor-pointer"
				}, [W("span", null, [t[27] ||= G(" Custom Action Overrides ", -1), _.value.actions && Object.keys(_.value.actions).length > 0 ? (H(), U("span", i_, " (" + F(Object.keys(_.value.actions).length) + ") ", 1)) : K("", !0)]), W("span", a_, F(v.value ? "▲" : "▼"), 1)]), v.value ? (H(), U("div", o_, [
					ue(_.value).length > 0 ? (H(), U("div", s_, [W("span", c_, " Supported Actions for " + F(n[_.value.profile]), 1), W("div", l_, [(H(!0), U(V, null, B(ue(_.value), ([e, t]) => (H(), U("div", {
						key: e,
						class: P(["flex flex-wrap sm:flex-nowrap items-center gap-1.5 min-w-0 bg-slate-900/60 border rounded-lg px-2 py-1", fe(_.value, e) ? "border-emerald-700/80" : "border-slate-800"])
					}, [W("div", u_, [W("span", d_, F(e), 1), fe(_.value, e) ? (H(), U("span", f_, " override ")) : K("", !0)]), W("div", p_, [W("select", {
						"aria-label": `Operation for ${e}`,
						value: _.value.actions?.[e] ?? t,
						onChange: (t) => le(g.value, e, t.target.value),
						class: "min-w-0 max-w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-[11px] font-mono text-slate-200 focus:outline-none focus:border-emerald-500"
					}, [(H(), U(V, null, B(i, (e) => W("option", {
						key: e,
						value: e
					}, F(e) + F(e === t ? " (default)" : ""), 9, h_)), 64))], 40, m_), fe(_.value, e) ? (H(), U("button", {
						key: 0,
						type: "button",
						onClick: (t) => me(g.value, e),
						class: "text-slate-400 hover:text-amber-300 px-1 text-xs cursor-pointer shrink-0",
						title: `Reset ${e} to default (${t})`
					}, " ↺ ", 8, g_)) : K("", !0)])], 2))), 128))])])) : K("", !0),
					de(_.value).length > 0 ? (H(), U("div", __, [t[29] ||= W("span", { class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider" }, " Additional Custom Actions ", -1), (H(!0), U(V, null, B(de(_.value), ([e, n]) => (H(), U("div", {
						key: e,
						class: "flex flex-wrap sm:flex-nowrap items-center gap-1.5 min-w-0 bg-slate-900/60 border border-indigo-800/70 rounded-lg px-2 py-1"
					}, [W("div", v_, [W("span", y_, F(e), 1), t[28] ||= W("span", { class: "text-[9px] bg-indigo-950/80 border border-indigo-800 text-indigo-300 px-1 py-0.2 rounded shrink-0" }, " custom ", -1)]), W("div", b_, [W("select", {
						"aria-label": `Operation for ${e}`,
						value: n,
						onChange: (t) => le(g.value, e, t.target.value),
						class: "min-w-0 max-w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-[11px] font-mono text-slate-200 focus:outline-none focus:border-emerald-500"
					}, [(H(), U(V, null, B(i, (e) => W("option", {
						key: e,
						value: e
					}, F(e), 9, S_)), 64))], 40, x_), W("button", {
						type: "button",
						onClick: (t) => me(g.value, e),
						class: "text-slate-500 hover:text-rose-400 px-1 text-xs cursor-pointer shrink-0",
						title: `Remove override ${e}`
					}, " × ", 8, C_)])]))), 128))])) : K("", !0),
					W("div", w_, [t[30] ||= W("label", { class: "text-[10px] font-semibold text-slate-400 uppercase tracking-wider" }, " Add Custom Action ", -1), W("div", T_, [
						z(W("input", {
							"onUpdate:modelValue": t[12] ||= (e) => y.value = e,
							onKeydown: t[13] ||= Oo(Eo((e) => pe(g.value), ["prevent"]), ["enter"]),
							type: "text",
							list: `z2m-action-suggestions-${g.value}`,
							"aria-label": "Custom Z2M action token",
							placeholder: "arrow_right_hold",
							class: "flex-1 min-w-[120px] bg-slate-900 border border-slate-700 rounded px-2 py-1 text-[11px] font-mono text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500"
						}, null, 40, E_), [[J, y.value]]),
						W("datalist", { id: `z2m-action-suggestions-${g.value}` }, [(H(!0), U(V, null, B(Yt(o), (e) => (H(), U("option", {
							key: e,
							value: e
						}, null, 8, O_))), 128))], 8, D_),
						W("div", k_, [z(W("select", {
							"onUpdate:modelValue": t[14] ||= (e) => b.value = e,
							"aria-label": "Override operation",
							class: "flex-1 min-w-0 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-[11px] font-mono text-slate-200"
						}, [(H(), U(V, null, B(i, (e) => W("option", {
							key: e,
							value: e
						}, F(e), 9, A_)), 64))], 512), [[bo, b.value]]), W("button", {
							type: "button",
							onClick: t[15] ||= (e) => pe(g.value),
							disabled: !y.value.trim(),
							class: "shrink-0 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 text-[11px] font-semibold cursor-pointer"
						}, " + ", 8, j_)])
					])])
				])) : K("", !0)])
			], 512)) : K("", !0)
		]));
	}
}), N_ = {
	key: 0,
	class: "border-b border-slate-800 pb-4 mb-4 flex flex-col gap-3"
}, P_ = { class: "flex items-center justify-between flex-wrap gap-2" }, F_ = { class: "flex items-center gap-3" }, I_ = { class: "flex items-center gap-2" }, L_ = { class: "text-base font-bold text-slate-100" }, R_ = {
	key: 0,
	class: "text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full border border-slate-700"
}, z_ = { class: "text-[11px] font-mono text-slate-400" }, B_ = { class: "flex items-center gap-2" }, V_ = { class: "bg-slate-950/80 border border-slate-800 rounded-lg p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3" }, H_ = { class: "flex items-center gap-2 flex-wrap flex-1" }, U_ = ["value"], W_ = ["value"], G_ = {
	key: 0,
	class: "shrink-0"
}, K_ = {
	key: 0,
	class: "bg-amber-950/30 border border-amber-800/60 rounded-lg px-3 py-2 text-xs flex items-center gap-2 text-amber-200"
}, q_ = { class: "flex-1" }, J_ = { class: "underline" }, Y_ = {
	key: 1,
	class: "border-b border-slate-800 pb-4 mb-4 flex items-center justify-between flex-wrap gap-4"
}, X_ = { class: "text-base sm:text-lg font-bold text-slate-100 flex items-center gap-2" }, Z_ = { class: "text-xs bg-amber-950 text-amber-300 border border-amber-800 px-2 py-0.5 rounded-full font-mono font-semibold" }, Q_ = { class: "flex flex-col gap-4" }, $_ = { class: "flex items-center justify-between flex-wrap gap-2 bg-slate-950/60 border border-slate-800 p-1.5 rounded-xl" }, ev = { class: "flex items-center gap-1.5 overflow-x-auto max-w-full pb-0.5" }, tv = ["onClick"], nv = {
	key: 0,
	class: "flex items-center gap-2 shrink-0"
}, rv = {
	key: 0,
	class: "flex flex-col gap-4"
}, iv = { class: "bg-slate-950/70 border border-slate-800 rounded-lg p-3.5 flex flex-col gap-3" }, av = { class: "flex items-start justify-between flex-wrap gap-2" }, ov = { class: "flex items-center gap-2" }, sv = { class: "text-sm font-bold text-amber-300 font-mono" }, cv = { class: "text-[11px] text-slate-400 mt-0.5" }, lv = { class: "font-mono text-slate-300" }, uv = { class: "text-slate-300 font-medium" }, dv = { class: "relative" }, fv = {
	key: 0,
	class: "absolute right-0 mt-2 w-72 sm:w-80 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl z-30 p-3 flex flex-col gap-2.5"
}, pv = { class: "flex items-center justify-between border-b border-slate-800 pb-1.5" }, mv = { class: "text-xs font-bold text-slate-200" }, hv = { class: "max-h-48 overflow-y-auto flex flex-col gap-1 pr-1" }, gv = ["onClick"], _v = { class: "truncate" }, vv = { class: "text-slate-200 font-medium group-hover:text-amber-300 truncate" }, yv = { class: "text-[10px] text-slate-500 font-mono truncate" }, bv = {
	key: 0,
	class: "text-center py-3 text-xs text-slate-500"
}, xv = { class: "flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-800/60" }, Sv = { class: "text-[11px] font-semibold text-slate-400" }, Cv = {
	key: 0,
	class: "text-xs text-slate-500 italic"
}, wv = { class: "text-[11px] font-sans font-medium text-slate-200" }, Tv = { class: "text-[9px] text-slate-500" }, Ev = ["onClick"], Dv = { class: "relative select-none bg-slate-950/90 border border-slate-800 rounded-xl p-3 flex flex-col gap-2" }, Ov = ["viewBox"], kv = {
	stroke: "rgba(255, 255, 255, 0.08)",
	"stroke-dasharray": "3 3"
}, Av = [
	"y1",
	"x2",
	"y2"
], jv = [
	"x1",
	"x2",
	"y2"
], Mv = {
	"font-size": "11",
	fill: "rgba(255, 255, 255, 0.45)",
	"font-family": "monospace"
}, Nv = ["x", "y"], Pv = ["x", "y"], Fv = ["x", "y"], Iv = ["d"], Lv = ["d"], Rv = { key: 0 }, zv = [
	"x1",
	"x2",
	"y2"
], Bv = ["cx", "cy"], Vv = [
	"cx",
	"cy",
	"r",
	"stroke-width",
	"onMouseenter",
	"onMousedown",
	"onDblclick"
], Hv = { class: "flex flex-wrap items-center gap-2 bg-slate-950/60 border border-slate-800 p-2.5 rounded-lg" }, Uv = ["onUpdate:modelValue"], Wv = ["onUpdate:modelValue"], Gv = ["onClick"], Kv = { class: "bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 flex flex-col gap-3" }, qv = { class: "flex items-center justify-between flex-wrap gap-2" }, Jv = { class: "grid grid-cols-1 md:grid-cols-3 gap-3 items-center bg-slate-900/60 border border-slate-800/80 rounded-lg p-3" }, Yv = { class: "md:col-span-2 flex flex-col gap-1.5" }, Xv = { class: "flex justify-between items-center text-xs" }, Zv = { class: "font-mono font-bold text-sky-400" }, Qv = { class: "flex items-center gap-3 bg-slate-950 border border-slate-800 rounded-lg p-2.5" }, $v = { class: "flex flex-col" }, ey = { class: "text-sm font-bold text-amber-300 font-mono" }, ty = { class: "text-[10px] text-slate-500" }, ny = 24, ry = 18, iy = 1800, ay = 5e3, oy = /* @__PURE__ */ Yn({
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
		let n = e, r = q(() => Object.keys(n.curves)), i = q(() => n.focusLightId && Object.values(n.curves).find((e) => e.lights.includes(n.focusLightId)) || null), a = q(() => n.focusLightId ? Uo.getLight(n.focusLightId) : null), o = /* @__PURE__ */ R("");
		Rn(() => n.focusLightId, (e) => {
			if (e) {
				let t = Object.values(n.curves).find((t) => t.lights.includes(e));
				if (t) {
					o.value = t.name;
					return;
				}
			}
			o.value && n.curves[o.value] || (o.value = r.value[0] || "");
		}, { immediate: !0 }), Rn(r, (e) => {
			e.includes(o.value) || (o.value = e[0] || "");
		}, { immediate: !0 });
		let s = q(() => o.value && n.curves[o.value] || null), c = q(() => s.value ? u(s.value) : {
			totalLights: 0,
			rooms: []
		}), l = q(() => i.value ? u(i.value) : null);
		function u(e) {
			let t = /* @__PURE__ */ new Set();
			for (let r of e.lights) for (let e of n.programs) e.lights.includes(r) && t.add(e.name);
			return {
				totalLights: e.lights.length,
				rooms: Array.from(t)
			};
		}
		let d = /* @__PURE__ */ R(50), f = q(() => s.value ? es(s.value.points, d.value) : 2700), p = q(() => ls(f.value, d.value > 0 ? 1 : .3));
		Rn([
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
				ss.syncFixtures(e);
			}
		});
		let m = /* @__PURE__ */ R(800), h = /* @__PURE__ */ R(256), g = /* @__PURE__ */ R(null), _ = /* @__PURE__ */ R(null), v = /* @__PURE__ */ R(null), y = null;
		function b() {
			if (!g.value) return;
			let e = g.value.getBoundingClientRect();
			e.width > 0 && e.height > 0 && (m.value = Math.round(e.width), h.value = Math.round(e.height));
		}
		ur(() => {
			b(), typeof ResizeObserver < "u" && (y = new ResizeObserver(() => b()), g.value && y.observe(g.value));
		}), mr(() => {
			y && y.disconnect(), window.removeEventListener("mousemove", A), window.removeEventListener("mouseup", j);
		});
		function x(e) {
			return ny + e / 100 * (m.value - 48);
		}
		function S(e) {
			return h.value - ry - e / 100 * (h.value - 36);
		}
		function C(e) {
			return S(Math.max(0, Math.min(100, (e - iy) / 3200 * 100)));
		}
		function w(e) {
			let t = (e - ny) / (m.value - 48);
			return Math.max(0, Math.min(100, Math.round(t * 100)));
		}
		function T(e) {
			let t = (h.value - ry - e) / (h.value - 36), n = Math.max(0, Math.min(100, t * 100));
			return Math.round(iy + n / 100 * 3200);
		}
		let ee = q(() => !s.value || !s.value.points.length ? "" : [...s.value.points].sort((e, t) => e[0] - t[0]).reduce((e, t, n) => {
			let r = x(t[0]), i = C(t[1]);
			return n === 0 ? `M ${r},${i}` : `${e} L ${r},${i}`;
		}, "")), te = q(() => {
			let e = ee.value;
			if (!e || !s.value || !s.value.points.length) return "";
			let t = [...s.value.points].sort((e, t) => e[0] - t[0]), n = x(t[0][0]);
			return `${e} L ${x(t[t.length - 1][0])},${h.value - ry} L ${n},${h.value - ry} Z`;
		}), E = q(() => !s.value || !s.value.points.length ? iy : Math.min(...s.value.points.map((e) => e[1]))), D = q(() => !s.value || !s.value.points.length ? ay : Math.max(...s.value.points.map((e) => e[1])));
		function O() {
			s.value && s.value.points.sort((e, t) => e[0] - t[0]);
		}
		function ne(e, t) {
			t.preventDefault(), _.value = e, s.value && s.value.points[e] && (d.value = s.value.points[e][0]), window.addEventListener("mousemove", A), window.addEventListener("mouseup", j);
		}
		function k(e) {
			if (_.value !== null || !g.value || !s.value) return;
			let t = us(g.value, e);
			if (t.x >= 14 && t.x <= m.value - ny + 10 && t.y >= 8 && t.y <= h.value - ry + 10) {
				let e = w(t.x), n = T(t.y);
				s.value.points.push([e, n]), s.value.points.sort((e, t) => e[0] - t[0]), d.value = e;
				let r = s.value.points.findIndex((t) => t[0] === e && t[1] === n);
				_.value = r >= 0 ? r : null, window.addEventListener("mousemove", A), window.addEventListener("mouseup", j);
			}
		}
		function A(e) {
			if (_.value === null || !g.value || !s.value) return;
			let t = us(g.value, e), n = w(t.x), r = T(t.y);
			s.value.points[_.value] = [n, r], d.value = n;
		}
		function j() {
			O(), _.value = null, window.removeEventListener("mousemove", A), window.removeEventListener("mouseup", j);
		}
		function M(e) {
			!s.value || s.value.points.length <= 2 || (s.value.points.splice(e, 1), _.value = null);
		}
		let re = /* @__PURE__ */ R(!1), ie = /* @__PURE__ */ R(""), ae = q(() => {
			if (!s.value) return [];
			let e = new Set(s.value.lights), t = Uo.getAllLights().filter((t) => !e.has(t.entity_id));
			if (ie.value.trim()) {
				let e = ie.value.trim().toLowerCase();
				t = t.filter((t) => t.name.toLowerCase().includes(e) || t.entity_id.toLowerCase().includes(e) || t.area_name && t.area_name.toLowerCase().includes(e));
			}
			return t;
		});
		function oe(e) {
			if (s.value) {
				for (let t of Object.values(n.curves)) t.lights = t.lights.filter((t) => t !== e);
				s.value.lights.push(e), re.value = !1;
			}
		}
		function se(e) {
			s.value && (s.value.lights = s.value.lights.filter((t) => t !== e));
		}
		function ce(e) {
			return Uo.getFriendlyName(e);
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
		return (t, n) => (H(), U("div", { class: P(["bg-slate-900 border rounded-xl shadow-xl flex flex-col transition-all", e.mode === "contextual" ? "border-amber-500/60 shadow-amber-500/10 p-5 max-w-4xl w-full" : "border-slate-800 p-6 w-full"]) }, [e.mode === "contextual" && a.value ? (H(), U("div", N_, [
			W("div", P_, [W("div", F_, [n[9] ||= W("div", { class: "w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-300 text-lg" }, " 💡 ", -1), W("div", null, [W("div", I_, [W("h2", L_, F(a.value.name), 1), a.value.area_name ? (H(), U("span", R_, F(a.value.area_name), 1)) : K("", !0)]), W("div", z_, F(a.value.entity_id) + " • Supported: " + F(a.value.min_color_temp_kelvin) + "-" + F(a.value.max_color_temp_kelvin) + "K ", 1)])]), W("div", B_, [W("button", {
				onClick: n[0] ||= (e) => t.$emit("openFullView"),
				class: "text-xs px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition cursor-pointer flex items-center gap-1",
				title: "Open in full-page Global Curves manager"
			}, [...n[10] ||= [W("span", null, "↗ Full View", -1)]]), W("button", {
				onClick: n[1] ||= (e) => t.$emit("close"),
				class: "text-slate-400 hover:text-slate-200 text-xl px-2 py-0.5 rounded hover:bg-slate-800 transition cursor-pointer",
				title: "Close"
			}, " × ")])]),
			W("div", V_, [W("div", H_, [n[13] ||= W("span", { class: "text-xs font-semibold text-slate-300 whitespace-nowrap" }, "Assigned Hardware Curve:", -1), W("select", {
				value: i.value?.name || "__none__",
				onChange: n[2] ||= (e) => ue(e.target.value),
				class: "bg-slate-900 border border-slate-700 text-amber-300 font-medium rounded-lg px-2.5 py-1 text-xs focus:border-amber-500 focus:outline-none cursor-pointer"
			}, [
				n[11] ||= W("option", { value: "__none__" }, "None (Fixed / Room Schedule Kelvin)", -1),
				(H(!0), U(V, null, B(r.value, (t) => (H(), U("option", {
					key: t,
					value: t
				}, F(t) + " (" + F((e.curves[t]?.lights || []).length) + " lights) ", 9, W_))), 128)),
				n[12] ||= W("option", { value: "__new__" }, "+ Create New Curve for this light...", -1)
			], 40, U_)]), i.value && i.value.lights.length > 1 ? (H(), U("div", G_, [W("button", {
				onClick: de,
				class: "text-xs px-2.5 py-1 rounded-lg bg-amber-950/80 hover:bg-amber-900 border border-amber-700/80 text-amber-300 font-medium transition cursor-pointer flex items-center gap-1",
				title: "Create an isolated copy of this curve so edits do not affect other lights"
			}, [...n[14] ||= [W("span", null, "🍴 Fork / Clone Curve for this light", -1)]])])) : K("", !0)]),
			l.value && l.value.totalLights > 1 ? (H(), U("div", K_, [n[21] ||= W("span", { class: "text-base shrink-0" }, "⚠️", -1), W("div", q_, [
				n[15] ||= W("strong", null, "Shared Hardware Profile:", -1),
				n[16] ||= G(" This curve is assigned to ", -1),
				W("strong", null, F(l.value.totalLights) + " fixtures", 1),
				n[17] ||= G(" across ", -1),
				W("span", J_, F(l.value.rooms.join(", ") || "multiple rooms"), 1),
				n[18] ||= G(". Edits below apply ", -1),
				n[19] ||= W("strong", null, "globally", -1),
				n[20] ||= G(" to all of them. Click \"Fork / Clone\" above if you only want to customize this light. ", -1)
			])])) : K("", !0)
		])) : e.mode === "page" ? (H(), U("div", Y_, [W("div", null, [W("h2", X_, [n[22] ||= W("span", null, "🌡️ Global Dim-to-Warm Curves", -1), W("span", Z_, F(r.value.length) + " Profile" + F(r.value.length === 1 ? "" : "s"), 1)]), n[23] ||= W("p", { class: "text-xs text-slate-400 mt-1" }, " Global hardware profiles mapping fixture brightness (0–100%) to physical color temperature (Kelvin). Shared across all rooms with the same fixture or bulb model. ", -1)]), W("div", { class: "flex items-center gap-2" }, [W("button", {
			onClick: fe,
			class: "text-xs px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-semibold transition cursor-pointer flex items-center gap-1.5 shadow-sm shadow-amber-600/20"
		}, [...n[24] ||= [W("span", null, "+ New Global Curve", -1)]])])])) : K("", !0), W("div", Q_, [W("div", $_, [W("div", ev, [(H(!0), U(V, null, B(r.value, (t) => (H(), U("button", {
			key: t,
			onClick: (e) => o.value = t,
			class: P(["text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-2 whitespace-nowrap", o.value === t ? "bg-amber-600 text-white shadow-sm" : "text-slate-400 hover:text-slate-200 hover:bg-slate-800"])
		}, [W("span", null, "🌡️ " + F(t), 1), W("span", { class: P(["text-[10px] px-1.5 py-0.2 rounded-full font-mono", o.value === t ? "bg-amber-800 text-amber-100" : "bg-slate-900 text-slate-400"]) }, F((e.curves[t]?.lights || []).length), 3)], 10, tv))), 128))]), e.mode === "page" ? (H(), U("div", nv, [s.value ? (H(), U("button", {
			key: 0,
			onClick: pe,
			class: "text-xs text-slate-400 hover:text-slate-200 px-2.5 py-1 rounded-lg hover:bg-slate-800 transition cursor-pointer",
			title: "Duplicate this curve"
		}, " Duplicate ")) : K("", !0), s.value && r.value.length > 1 ? (H(), U("button", {
			key: 1,
			onClick: me,
			class: "text-xs text-rose-400 hover:text-rose-300 px-2 py-1 rounded-lg hover:bg-rose-950/40 transition cursor-pointer",
			title: "Delete this curve"
		}, " Delete ")) : K("", !0)])) : K("", !0)]), s.value ? (H(), U("div", rv, [
			W("div", iv, [W("div", av, [W("div", null, [W("div", ov, [n[25] ||= W("span", { class: "text-xs font-bold text-slate-200 uppercase tracking-wider" }, "Active Curve:", -1), W("span", sv, F(s.value.name), 1)]), W("div", cv, [
				n[26] ||= G(" Range: ", -1),
				W("span", lv, F(E.value) + "K → " + F(D.value) + "K ", 1),
				n[27] ||= G(" • Used in: ", -1),
				W("span", uv, F(c.value.rooms.length > 0 ? c.value.rooms.join(", ") : "No rooms"), 1)
			])]), W("div", dv, [W("button", {
				onClick: n[3] ||= (e) => re.value = !re.value,
				class: "text-xs px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-medium transition cursor-pointer flex items-center gap-1.5"
			}, [...n[28] ||= [W("span", null, "+ Assign Fixtures", -1), W("span", { class: "text-[10px] opacity-70" }, "▾", -1)]]), re.value ? (H(), U("div", fv, [
				W("div", pv, [W("span", mv, "Assign Fixtures to " + F(s.value.name), 1), W("button", {
					onClick: n[4] ||= (e) => re.value = !1,
					class: "text-slate-400 hover:text-white"
				}, "×")]),
				z(W("input", {
					"onUpdate:modelValue": n[5] ||= (e) => ie.value = e,
					type: "text",
					placeholder: "Filter lights by name or area...",
					class: "bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
				}, null, 512), [[J, ie.value]]),
				W("div", hv, [(H(!0), U(V, null, B(ae.value, (e) => (H(), U("button", {
					key: e.entity_id,
					onClick: (t) => oe(e.entity_id),
					class: "text-left bg-slate-950/60 hover:bg-slate-800 p-2 rounded-lg border border-slate-800/80 transition flex items-center justify-between text-xs cursor-pointer group"
				}, [W("div", _v, [W("div", vv, F(e.name), 1), W("div", yv, F(e.entity_id), 1)]), n[29] ||= W("span", { class: "text-amber-400 font-bold text-xs shrink-0 ml-2" }, "+ Add", -1)], 8, gv))), 128)), ae.value.length === 0 ? (H(), U("div", bv, " No unassigned lights found. ")) : K("", !0)])
			])) : K("", !0)])]), W("div", xv, [
				W("span", Sv, "Assigned Fixtures (" + F(s.value.lights.length) + "):", 1),
				s.value.lights.length === 0 ? (H(), U("div", Cv, " No fixtures assigned to this curve yet. Click \"+ Assign Fixtures\" above. ")) : K("", !0),
				(H(!0), U(V, null, B(s.value.lights, (e) => (H(), U("div", {
					key: e,
					class: "group text-xs bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 pl-2 pr-1 py-0.5 rounded-md font-mono flex items-center gap-1.5 shadow-sm"
				}, [
					n[30] ||= W("span", { class: "w-1.5 h-1.5 rounded-full bg-amber-400" }, null, -1),
					W("span", wv, F(ce(e)), 1),
					W("span", Tv, "(" + F(le(e)) + ")", 1),
					W("button", {
						onClick: (t) => se(e),
						class: "text-slate-500 hover:text-rose-400 ml-0.5 p-0.5 rounded cursor-pointer transition",
						title: "Unassign light from curve"
					}, " × ", 8, Ev)
				]))), 128))
			])]),
			W("div", Dv, [
				n[32] ||= W("div", { class: "flex items-center justify-between text-xs text-slate-400 px-1" }, [W("span", { class: "font-medium text-slate-300" }, "Curve Graph: Fixture Brightness → Color Temperature"), W("span", { class: "text-[11px] text-slate-500" }, "Click canvas to add point. Drag points to adjust. Double-click to remove.")], -1),
				(H(), U("svg", {
					ref_key: "svgRef",
					ref: g,
					viewBox: `0 0 ${m.value} ${h.value}`,
					class: "w-full h-64 cursor-crosshair overflow-visible block touch-none select-none rounded-lg bg-slate-950",
					onMousedown: k
				}, [
					n[31] ||= W("defs", null, [W("linearGradient", {
						id: "dtwCurveGradient",
						x1: "0%",
						y1: "0%",
						x2: "0%",
						y2: "100%"
					}, [W("stop", {
						offset: "0%",
						"stop-color": "#f59e0b",
						"stop-opacity": "0.3"
					}), W("stop", {
						offset: "100%",
						"stop-color": "#f59e0b",
						"stop-opacity": "0.0"
					})])], -1),
					W("g", kv, [(H(), U(V, null, B([
						0,
						25,
						50,
						75,
						100
					], (e) => W("line", {
						key: "h" + e,
						x1: ny,
						y1: S(e),
						x2: m.value - ny,
						y2: S(e)
					}, null, 8, Av)), 64)), (H(), U(V, null, B([
						0,
						25,
						50,
						75,
						100
					], (e) => W("line", {
						key: "v" + e,
						x1: x(e),
						y1: ry,
						x2: x(e),
						y2: h.value - ry
					}, null, 8, jv)), 64))]),
					W("g", Mv, [
						W("text", {
							x: 30,
							y: S(100) + 12
						}, F(ay) + "K", 8, Nv),
						W("text", {
							x: 30,
							y: S(50) - 4
						}, F(3400) + "K", 9, Pv),
						W("text", {
							x: 30,
							y: S(0) - 4
						}, F(iy) + "K", 8, Fv)
					]),
					W("path", {
						d: te.value,
						fill: "url(#dtwCurveGradient)"
					}, null, 8, Iv),
					W("path", {
						d: ee.value,
						fill: "none",
						stroke: "#f59e0b",
						"stroke-width": "3"
					}, null, 8, Lv),
					d.value === null ? K("", !0) : (H(), U("g", Rv, [W("line", {
						x1: x(d.value),
						y1: ry,
						x2: x(d.value),
						y2: h.value - ry,
						stroke: "#38bdf8",
						"stroke-width": "1.5",
						"stroke-dasharray": "4 2"
					}, null, 8, zv), W("circle", {
						cx: x(d.value),
						cy: C(f.value),
						r: "6",
						fill: "#38bdf8",
						stroke: "#ffffff",
						"stroke-width": "2"
					}, null, 8, Bv)])),
					(H(!0), U(V, null, B(s.value.points, (e, t) => (H(), U("g", { key: t }, [W("circle", {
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
						onMousedown: Eo((e) => ne(t, e), ["stop"]),
						onDblclick: Eo((e) => M(t), ["stop"])
					}, null, 40, Vv)]))), 128))
				], 40, Ov)),
				n[33] ||= W("div", { class: "flex justify-between text-[11px] text-slate-400 font-mono px-2" }, [
					W("span", null, "0% Fixture Brightness"),
					W("span", null, "Dim-to-Warm Ramp"),
					W("span", null, "100% Brightness")
				], -1)
			]),
			W("div", Hv, [n[37] ||= W("span", { class: "text-xs font-semibold text-slate-400" }, "Control Points:", -1), (H(!0), U(V, null, B(s.value.points, (e, t) => (H(), U("div", {
				key: t,
				class: "flex items-center gap-1 bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs font-mono"
			}, [
				n[34] ||= W("span", { class: "text-slate-500" }, "Bri:", -1),
				z(W("input", {
					type: "number",
					min: "0",
					max: "100",
					"onUpdate:modelValue": (t) => e[0] = t,
					onChange: O,
					class: "w-11 bg-slate-950 border border-slate-700 text-center rounded px-0.5 py-0.5 text-xs text-amber-300 font-semibold"
				}, null, 40, Uv), [[
					J,
					e[0],
					void 0,
					{ number: !0 }
				]]),
				n[35] ||= W("span", { class: "text-slate-400" }, "%", -1),
				n[36] ||= W("span", { class: "text-slate-500 ml-1" }, "K:", -1),
				z(W("input", {
					type: "number",
					min: iy,
					max: ay,
					"onUpdate:modelValue": (t) => e[1] = t,
					class: "w-14 bg-slate-950 border border-slate-700 text-center rounded px-0.5 py-0.5 text-xs text-amber-300 font-semibold"
				}, null, 8, Wv), [[
					J,
					e[1],
					void 0,
					{ number: !0 }
				]]),
				s.value.points.length > 2 ? (H(), U("button", {
					key: 0,
					onClick: (e) => M(t),
					class: "text-rose-400 hover:text-rose-300 ml-1 cursor-pointer font-bold",
					title: "Remove point"
				}, " × ", 8, Gv)) : K("", !0)
			]))), 128))]),
			W("div", Kv, [W("div", qv, [n[38] ||= W("div", { class: "flex items-center gap-2" }, [W("span", { class: "text-xs font-bold text-slate-200 flex items-center gap-1.5" }, [W("span", null, "🔦 Live Fixture Calibration")]), W("span", { class: "text-[11px] text-slate-400" }, " Drive assigned fixtures with a test brightness slider to physically verify warmth. ")], -1), W("button", {
				onClick: n[7] ||= (e) => t.$emit("toggleLiveDtw"),
				class: P(["text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5 border", e.liveMode === "dim_to_warm" ? "bg-amber-600 hover:bg-amber-500 text-white border-amber-400 shadow-md shadow-amber-600/30" : "bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-700"])
			}, [W("span", { class: P(["w-2 h-2 rounded-full", e.liveMode === "dim_to_warm" ? "bg-white animate-ping" : "bg-amber-500"]) }, null, 2), W("span", null, F(e.liveMode === "dim_to_warm" ? "Stop Live Test" : "Start Live Hardware Test"), 1)], 2)]), W("div", Jv, [W("div", Yv, [
				W("div", Xv, [n[39] ||= W("span", { class: "font-semibold text-slate-300" }, "Test Brightness:", -1), W("span", Zv, F(d.value) + "%", 1)]),
				z(W("input", {
					type: "range",
					min: "1",
					max: "100",
					"onUpdate:modelValue": n[8] ||= (e) => d.value = e,
					class: "accent-sky-400 cursor-pointer"
				}, null, 512), [[
					J,
					d.value,
					void 0,
					{ number: !0 }
				]]),
				n[40] ||= W("div", { class: "flex justify-between text-[10px] text-slate-500 font-mono" }, [
					W("span", null, "1% (Deep Warmth)"),
					W("span", null, "50%"),
					W("span", null, "100% (Full Output)")
				], -1)
			]), W("div", Qv, [W("div", {
				class: "w-10 h-10 rounded-lg border border-white/20 shadow-md shrink-0 transition-colors",
				style: N({ backgroundColor: p.value })
			}, null, 4), W("div", $v, [
				n[41] ||= W("span", { class: "text-[10px] text-slate-400 font-mono uppercase" }, "Calculated Kelvin", -1),
				W("span", ey, F(f.value) + " K", 1),
				W("span", ty, "at " + F(d.value) + "% output", 1)
			])])])])
		])) : K("", !0)])], 2));
	}
}), sy = { class: "min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans overflow-x-clip" }, cy = { class: "border-b border-slate-800 bg-slate-900/90 backdrop-blur sticky top-0 z-40 px-4 sm:px-6 py-3.5 flex items-center justify-between flex-wrap gap-3 sm:gap-4" }, ly = {
	key: 0,
	class: "flex flex-wrap items-center gap-1.5 sm:gap-2 bg-slate-950/80 border border-slate-800 p-1 rounded-xl max-w-full"
}, uy = { class: "flex flex-wrap items-center gap-1" }, dy = ["onClick"], fy = { class: "flex items-center gap-3" }, py = ["disabled"], my = { class: "flex items-center gap-1.5 text-xs bg-emerald-950/60 border border-emerald-800/60 text-emerald-300 px-2.5 py-1 rounded-full font-mono" }, hy = {
	key: 1,
	role: "status",
	class: "p-6 text-amber-300"
}, gy = { class: "flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 flex flex-col gap-6 min-w-0" }, _y = {
	key: 0,
	class: "flex flex-col gap-6"
}, vy = {
	key: 1,
	class: "flex flex-col gap-6"
}, yy = { class: "bg-slate-900/80 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row items-stretch md:items-start justify-between gap-6" }, by = { class: "flex items-center gap-4 flex-wrap shrink-0" }, xy = { class: "flex items-center gap-1" }, Sy = { class: "flex items-center gap-1" }, Cy = { class: "flex-1 min-w-0 w-full flex flex-col gap-4" }, wy = { class: "border-t border-slate-800/80 pt-3" }, Ty = { class: "border-t border-slate-900 bg-slate-950 p-6 text-center text-xs text-slate-500" }, Ey = /* @__PURE__ */ Yn({
	__name: "App",
	setup(e) {
		let t = Ho.embedded.value;
		t && Uo.clear();
		let n = /* @__PURE__ */ R(t ? {
			programs: [],
			curves: {},
			brightness_curves: {}
		} : JSON.parse(JSON.stringify(Ro))), r = /* @__PURE__ */ R("room"), i = /* @__PURE__ */ R(0), a = /* @__PURE__ */ R(null), o = /* @__PURE__ */ R("off"), s = Ho.connected, c = /* @__PURE__ */ R(!t), l = /* @__PURE__ */ R(""), u = !1, d = 0, f = /* @__PURE__ */ R(!1), p = /* @__PURE__ */ R(!1), m = /* @__PURE__ */ R("");
		async function h() {
			if (c.value && s.value) {
				f.value = !0, p.value = !1, m.value = "";
				try {
					await Ho.saveConfig(n.value), p.value = !0, window.setTimeout(() => {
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
				let [t] = await Promise.all([u ? Promise.resolve(null) : Ho.loadConfig(), Uo.refreshFromHomeAssistant(() => e === d)]);
				if (e !== d || !s.value) return;
				t && (n.value = t), u = !0, c.value = !0;
			} catch (t) {
				if (e !== d) return;
				l.value = t instanceof Error ? t.message : "Unable to load Home Assistant data";
			}
		}
		t && Rn(s, (e) => {
			e ? g() : (d++, c.value = !1, o.value = "off", ss.stopLiveSession().catch(() => {}));
		}, { immediate: !0 }), mr(() => {
			d++;
		});
		let _ = q(() => Uo.getAllLights()), v = q(() => n.value.programs[i.value] || n.value.programs[0]);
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
			(!t || c.value) && (o.value === "room" ? (o.value = "off", await ss.stopLiveSession()) : (o.value = "room", await ss.startLiveSession(v.value?.name), k()));
		}
		async function C() {
			(!t || c.value) && (o.value === "dim_to_warm" ? (o.value = "off", await ss.stopLiveSession()) : (o.value = "dim_to_warm", await ss.startLiveSession()));
		}
		let w = /* @__PURE__ */ R(840), T = /* @__PURE__ */ R(70), ee = /* @__PURE__ */ R((/* @__PURE__ */ new Date()).toISOString().slice(0, 10)), te = /* @__PURE__ */ R(0), E = /* @__PURE__ */ R(0), D = q(() => v.value ? Yo(v.value.schedule, /* @__PURE__ */ new Date(`${ee.value}T12:00:00`), te.value, E.value) : []), O = q(() => v.value ? ts(D.value, w.value) : {
			brightness: 50,
			temp: 2700
		}), ne = q(() => O.value.temp);
		Rn(O, () => {
			T.value = O.value.brightness;
		});
		function k() {
			if (o.value !== "room" || !v.value) return;
			let e = v.value.lights.map((e) => {
				let t = ns({
					lightId: e,
					roomBrightness: T.value,
					scheduleTemp: ne.value,
					brightnessCurves: n.value.brightness_curves,
					dimToWarmCurves: n.value.curves
				});
				return {
					entityId: e,
					brightnessPct: t.brightness,
					kelvin: t.temp
				};
			});
			ss.syncFixtures(e);
		}
		Rn([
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
			let t = e.toLowerCase().replace(/[^a-z0-9]/g, "_"), a = Uo.getLightsByArea(t), o = a.length > 0 ? a.map((e) => e.entity_id) : [];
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
		return (e, u) => (H(), U("div", sy, [
			m.value || p.value ? (H(), U("div", {
				key: 0,
				role: "status",
				class: P(["fixed top-20 right-5 z-50 max-w-md rounded-lg border px-4 py-3 text-sm shadow-xl", m.value ? "border-rose-700 bg-rose-950 text-rose-200" : "border-emerald-700 bg-emerald-950 text-emerald-200"])
			}, F(m.value || "Configuration applied to Home Assistant."), 3)) : K("", !0),
			W("header", cy, [
				u[24] ||= Qi("<div class=\"flex items-center gap-3\"><div class=\"w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center font-bold text-white shadow-md shadow-indigo-500/20\"> 🌅 </div><div><h1 class=\"text-sm font-bold tracking-tight text-white flex items-center gap-2\"> Scheduled Scenes Studio <span class=\"text-[10px] bg-indigo-950 text-indigo-400 border border-indigo-800 px-1.5 py-0.5 rounded-full font-mono font-semibold\"> v0.3.0 </span></h1><p class=\"text-[11px] text-slate-400\"> Graphical Configuration, Circadian Schedules &amp; Global Hardware Curves </p></div></div>", 1),
				!Yt(t) || c.value ? (H(), U("div", ly, [
					W("div", uy, [(H(!0), U(V, null, B(n.value.programs, (e, t) => (H(), U("button", {
						key: e.name,
						onClick: (e) => y(t),
						class: P(["text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5", r.value === "room" && i.value === t ? "bg-indigo-600 text-white shadow-sm" : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"])
					}, [u[18] ||= W("span", null, "🛋️", -1), W("span", null, F(e.name), 1)], 10, dy))), 128)), W("button", {
						onClick: A,
						class: "text-xs text-slate-400 hover:text-slate-200 hover:bg-slate-900 px-2.5 py-1.5 rounded-lg transition cursor-pointer",
						title: "Add another room"
					}, " + Add Room ")]),
					u[21] ||= W("div", { class: "hidden sm:block h-4 w-px bg-slate-800 mx-1" }, null, -1),
					W("button", {
						onClick: u[0] ||= (e) => r.value = "dim_to_warm",
						class: P(["text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5 border", r.value === "dim_to_warm" ? "bg-amber-600 text-white border-amber-500 shadow-sm shadow-amber-600/30" : "bg-transparent border-transparent text-amber-400 hover:bg-slate-900 hover:text-amber-300"])
					}, [
						u[19] ||= W("span", null, "🌡️", -1),
						u[20] ||= W("span", null, "Global Dim-to-Warm", -1),
						W("span", { class: P(["text-[10px] px-1.5 py-0.2 rounded-full font-mono font-semibold", r.value === "dim_to_warm" ? "bg-amber-800 text-amber-100" : "bg-amber-950 text-amber-300 border border-amber-800"]) }, F(Object.keys(n.value.curves).length), 3)
					], 2)
				])) : K("", !0),
				W("div", fy, [
					o.value === "off" ? K("", !0) : (H(), U("div", {
						key: 0,
						class: P(["flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-mono border animate-pulse", o.value === "room" ? "bg-rose-950/80 border-rose-700 text-rose-300" : "bg-amber-950/80 border-amber-700 text-amber-300"])
					}, [u[22] ||= W("span", { class: "w-2 h-2 rounded-full bg-white" }, null, -1), W("span", null, "LIVE: " + F(o.value === "room" ? "Room Sync" : "DTW Calibration"), 1)], 2)),
					Yt(t) ? (H(), U("button", {
						key: 1,
						onClick: h,
						disabled: f.value || !c.value,
						class: P(["text-xs px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer disabled:opacity-60", m.value ? "bg-rose-700 text-white" : p.value ? "bg-emerald-700 text-white" : "bg-indigo-600 hover:bg-indigo-500 text-white"])
					}, F(f.value ? "Applying…" : m.value || (p.value ? "Applied to Home Assistant" : "Apply to Home Assistant")), 11, py)) : K("", !0),
					W("div", my, [u[23] ||= W("span", { class: "w-2 h-2 rounded-full bg-emerald-400 animate-pulse" }, null, -1), W("span", null, F(Yt(t) ? Yt(s) ? c.value ? "Home Assistant" : l.value ? "Home Assistant error" : "Connecting to Home Assistant" : "Home Assistant disconnected" : "Standalone Demo"), 1)])
				])
			]),
			Yt(t) && !c.value ? (H(), U("div", hy, [G(F(Yt(s) ? l.value || "Loading Home Assistant configuration…" : "Waiting for Home Assistant connection.") + " ", 1), Yt(s) && l.value ? (H(), U("button", {
				key: 0,
				onClick: g,
				class: "ml-3 underline"
			}, "Retry")) : K("", !0)])) : K("", !0),
			z(W("main", gy, [r.value === "dim_to_warm" ? (H(), U("div", _y, [Ji(oy, {
				mode: "page",
				curves: n.value.curves,
				programs: n.value.programs,
				"live-mode": o.value,
				onToggleLiveDtw: C
			}, null, 8, [
				"curves",
				"programs",
				"live-mode"
			]), Ji(ph, {
				config: n.value,
				"onUpdate:config": u[1] ||= (e) => n.value = e
			}, null, 8, ["config"])])) : v.value ? (H(), U("div", vy, [
				W("div", yy, [W("div", by, [
					W("div", null, [u[25] ||= W("label", { class: "text-[11px] font-semibold text-slate-400 block uppercase tracking-wider" }, "Room Name", -1), z(W("input", {
						"onUpdate:modelValue": u[2] ||= (e) => v.value.name = e,
						class: "bg-slate-950 border border-slate-700 text-slate-100 font-bold rounded px-2.5 py-1 text-sm focus:border-indigo-500 focus:outline-none"
					}, null, 512), [[J, v.value.name]])]),
					W("div", null, [u[27] ||= W("label", { class: "text-[11px] font-semibold text-slate-400 block uppercase tracking-wider" }, "Transition Time", -1), W("div", xy, [z(W("input", {
						type: "number",
						"onUpdate:modelValue": u[3] ||= (e) => v.value.transition_time = e,
						class: "w-16 bg-slate-950 border border-slate-700 text-slate-100 rounded px-2 py-1 text-xs font-mono focus:border-indigo-500 focus:outline-none"
					}, null, 512), [[
						J,
						v.value.transition_time,
						void 0,
						{ number: !0 }
					]]), u[26] ||= W("span", { class: "text-xs text-slate-400" }, "s", -1)])]),
					W("div", null, [u[29] ||= W("label", { class: "text-[11px] font-semibold text-slate-400 block uppercase tracking-wider" }, "Check Interval", -1), W("div", Sy, [z(W("input", {
						type: "number",
						"onUpdate:modelValue": u[4] ||= (e) => v.value.transition_interval = e,
						class: "w-16 bg-slate-950 border border-slate-700 text-slate-100 rounded px-2 py-1 text-xs font-mono focus:border-indigo-500 focus:outline-none"
					}, null, 512), [[
						J,
						v.value.transition_interval,
						void 0,
						{ number: !0 }
					]]), u[28] ||= W("span", { class: "text-xs text-slate-400" }, "s", -1)])])
				]), W("div", Cy, [Ji(qh, {
					modelValue: v.value.lights,
					"onUpdate:modelValue": u[5] ||= (e) => v.value.lights = e,
					"room-name": v.value.name,
					curves: n.value.curves,
					onOpenLightDtw: b
				}, null, 8, [
					"modelValue",
					"room-name",
					"curves"
				]), W("div", wy, [Ji(M_, {
					"model-value": v.value.z2m_switches ?? [],
					"room-name": v.value.name,
					"available-programs": n.value.programs.map((e) => e.name),
					"onUpdate:modelValue": u[6] ||= (e) => v.value.z2m_switches = e
				}, null, 8, [
					"model-value",
					"room-name",
					"available-programs"
				])])])]),
				Ji(bp, {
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
				Ji(dm, {
					modelValue: w.value,
					"onUpdate:modelValue": u[8] ||= (e) => w.value = e,
					"room-brightness": T.value,
					"onUpdate:roomBrightness": u[9] ||= (e) => T.value = e,
					"room-schedule-temp": ne.value,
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
				Ji(rh, {
					"brightness-curves": n.value.brightness_curves,
					"room-lights": v.value.lights,
					onOpenGlobalDtw: u[13] ||= (e) => r.value = "dim_to_warm",
					"onUpdate:previewRoomBrightness": u[14] ||= (e) => T.value = e
				}, null, 8, ["brightness-curves", "room-lights"]),
				Ji(ph, {
					config: n.value,
					"onUpdate:config": u[15] ||= (e) => n.value = e
				}, null, 8, ["config"])
			])) : K("", !0)], 512), [[La, !Yt(t) || c.value]]),
			a.value ? (H(), U("div", {
				key: 2,
				class: "fixed inset-0 bg-black/75 backdrop-blur-sm z-50 flex items-center justify-center p-4",
				onClick: u[17] ||= Eo((e) => a.value = null, ["self"])
			}, [Ji(oy, {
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
			])])) : K("", !0),
			W("footer", Ty, " ha-scheduled-scenes • " + F(Yt(t) ? "Home Assistant Studio" : "Standalone Demo"), 1)
		]));
	}
}), Dy = "/*! tailwindcss v4.3.3 | MIT License | https://tailwindcss.com */\n@layer properties{@supports (((-webkit-hyphens:none)) and (not (margin-trim:inline))) or ((-moz-orient:inline) and (not (color:rgb(from red r g b)))){*,:before,:after,::backdrop{--tw-translate-x:0;--tw-translate-y:0;--tw-translate-z:0;--tw-border-style:solid;--tw-leading:initial;--tw-font-weight:initial;--tw-tracking:initial;--tw-shadow:0 0 #0000;--tw-shadow-color:initial;--tw-shadow-alpha:100%;--tw-inset-shadow:0 0 #0000;--tw-inset-shadow-color:initial;--tw-inset-shadow-alpha:100%;--tw-ring-color:initial;--tw-ring-shadow:0 0 #0000;--tw-inset-ring-color:initial;--tw-inset-ring-shadow:0 0 #0000;--tw-ring-inset:initial;--tw-ring-offset-width:0px;--tw-ring-offset-color:#fff;--tw-ring-offset-shadow:0 0 #0000;--tw-blur:initial;--tw-brightness:initial;--tw-contrast:initial;--tw-grayscale:initial;--tw-hue-rotate:initial;--tw-invert:initial;--tw-opacity:initial;--tw-saturate:initial;--tw-sepia:initial;--tw-drop-shadow:initial;--tw-drop-shadow-color:initial;--tw-drop-shadow-alpha:100%;--tw-drop-shadow-size:initial;--tw-backdrop-blur:initial;--tw-backdrop-brightness:initial;--tw-backdrop-contrast:initial;--tw-backdrop-grayscale:initial;--tw-backdrop-hue-rotate:initial;--tw-backdrop-invert:initial;--tw-backdrop-opacity:initial;--tw-backdrop-saturate:initial;--tw-backdrop-sepia:initial;--tw-duration:initial}}}@layer theme{:root,:host{--font-sans:-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\";--font-mono:ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace;--color-amber-100:oklch(96.2% .059 95.617);--color-amber-200:oklch(92.4% .12 95.746);--color-amber-300:oklch(87.9% .169 91.605);--color-amber-400:oklch(82.8% .189 84.429);--color-amber-500:oklch(76.9% .188 70.08);--color-amber-600:oklch(66.6% .179 58.318);--color-amber-700:oklch(55.5% .163 48.998);--color-amber-800:oklch(47.3% .137 46.201);--color-amber-900:oklch(41.4% .112 45.904);--color-amber-950:oklch(27.9% .077 45.635);--color-emerald-200:oklch(90.5% .093 164.15);--color-emerald-300:oklch(84.5% .143 164.978);--color-emerald-400:oklch(76.5% .177 163.223);--color-emerald-500:oklch(69.6% .17 162.48);--color-emerald-600:oklch(59.6% .145 163.225);--color-emerald-700:oklch(50.8% .118 165.612);--color-emerald-800:oklch(43.2% .095 166.913);--color-emerald-950:oklch(26.2% .051 172.552);--color-cyan-500:oklch(71.5% .143 215.221);--color-sky-400:oklch(74.6% .16 232.661);--color-indigo-300:oklch(78.5% .115 274.713);--color-indigo-400:oklch(67.3% .182 276.935);--color-indigo-500:oklch(58.5% .233 277.117);--color-indigo-600:oklch(51.1% .262 276.966);--color-indigo-800:oklch(39.8% .195 277.366);--color-indigo-950:oklch(25.7% .09 281.288);--color-rose-200:oklch(89.2% .058 10.001);--color-rose-300:oklch(81% .117 11.638);--color-rose-400:oklch(71.2% .194 13.428);--color-rose-500:oklch(64.5% .246 16.439);--color-rose-600:oklch(58.6% .253 17.585);--color-rose-700:oklch(51.4% .222 16.935);--color-rose-800:oklch(45.5% .188 13.697);--color-rose-900:oklch(41% .159 10.272);--color-rose-950:oklch(27.1% .105 12.094);--color-slate-100:oklch(96.8% .007 247.896);--color-slate-200:oklch(92.9% .013 255.508);--color-slate-300:oklch(86.9% .022 252.894);--color-slate-400:oklch(70.4% .04 256.788);--color-slate-500:oklch(55.4% .046 257.417);--color-slate-600:oklch(44.6% .043 257.281);--color-slate-700:oklch(37.2% .044 257.287);--color-slate-800:oklch(27.9% .041 260.031);--color-slate-900:oklch(20.8% .042 265.755);--color-slate-950:oklch(12.9% .042 264.695);--color-black:#000;--color-white:#fff;--spacing:.25rem;--container-md:28rem;--container-xl:36rem;--container-2xl:42rem;--container-4xl:56rem;--container-7xl:80rem;--text-xs:.75rem;--text-xs--line-height:calc(1 / .75);--text-sm:.875rem;--text-sm--line-height:calc(1.25 / .875);--text-base:1rem;--text-base--line-height:calc(1.5 / 1);--text-lg:1.125rem;--text-lg--line-height:calc(1.75 / 1.125);--text-xl:1.25rem;--text-xl--line-height:calc(1.75 / 1.25);--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--tracking-tight:-.025em;--tracking-wider:.05em;--leading-tight:1.25;--leading-relaxed:1.625;--radius-md:.375rem;--radius-lg:.5rem;--radius-xl:.75rem;--animate-ping:ping 1s cubic-bezier(0, 0, .2, 1) infinite;--animate-pulse:pulse 2s cubic-bezier(.4, 0, .6, 1) infinite;--blur-sm:8px;--blur-md:12px;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4, 0, .2, 1);--default-font-family:var(--font-sans);--default-mono-font-family:var(--font-mono)}}@layer base{*,:after,:before,::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}html,:host{-webkit-text-size-adjust:100%;tab-size:4;line-height:1.5;font-family:var(--default-font-family,-apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\");font-feature-settings:var(--default-font-feature-settings,normal);font-variation-settings:var(--default-font-variation-settings,normal);-webkit-tap-highlight-color:transparent}hr{height:0;color:inherit;border-top-width:1px}abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}h1,h2,h3,h4,h5,h6{font-size:inherit;font-weight:inherit}a{color:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}b,strong{font-weight:bolder}code,kbd,samp,pre{font-family:var(--default-mono-font-family,ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace);font-feature-settings:var(--default-mono-font-feature-settings,normal);font-variation-settings:var(--default-mono-font-variation-settings,normal);font-size:1em}small{font-size:80%}sub,sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}sub{bottom:-.25em}sup{top:-.5em}table{text-indent:0;border-color:inherit;border-collapse:collapse}:-moz-focusring:where(:not(iframe)){outline:auto}progress{vertical-align:baseline}summary{display:list-item}ol,ul,menu{list-style:none}img,svg,video,canvas,audio,iframe,embed,object{vertical-align:middle;display:block}img,video{max-width:100%;height:auto}button,input,select,optgroup,textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}:where(select:is([multiple],[size])) optgroup{font-weight:bolder}:where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}::file-selector-button{margin-inline-end:4px}::placeholder{opacity:1}@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){::placeholder{color:currentColor}@supports (color:color-mix(in lab, red, red)){::placeholder{color:color-mix(in oklab, currentcolor 50%, transparent)}}}textarea{resize:vertical}::-webkit-search-decoration{-webkit-appearance:none}::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}::-webkit-datetime-edit{display:inline-flex}::-webkit-datetime-edit-fields-wrapper{padding:0}::-webkit-datetime-edit{padding-block:0}::-webkit-datetime-edit-year-field{padding-block:0}::-webkit-datetime-edit-month-field{padding-block:0}::-webkit-datetime-edit-day-field{padding-block:0}::-webkit-datetime-edit-hour-field{padding-block:0}::-webkit-datetime-edit-minute-field{padding-block:0}::-webkit-datetime-edit-second-field{padding-block:0}::-webkit-datetime-edit-millisecond-field{padding-block:0}::-webkit-datetime-edit-meridiem-field{padding-block:0}::-webkit-calendar-picker-indicator{line-height:1}:-moz-ui-invalid{box-shadow:none}button,input:where([type=button],[type=reset],[type=submit]){appearance:button}::file-selector-button{appearance:button}::-webkit-inner-spin-button{height:auto}::-webkit-outer-spin-button{height:auto}[hidden]:where(:not([hidden=until-found])){display:none!important}body{font-feature-settings:\"cv02\", \"cv03\", \"cv04\", \"cv11\"}}@layer components;@layer utilities{.absolute{position:absolute}.fixed{position:fixed}.relative{position:relative}.static{position:static}.sticky{position:sticky}.inset-0{inset:0}.top-0{top:0}.top-1\\/2{top:50%}.top-20{top:calc(var(--spacing) * 20)}.top-full{top:100%}.right-0{right:0}.right-2{right:calc(var(--spacing) * 2)}.right-5{right:calc(var(--spacing) * 5)}.left-0{left:0}.z-30{z-index:30}.z-40{z-index:40}.z-50{z-index:50}.container{width:100%}@media (width>=40rem){.container{max-width:40rem}}@media (width>=48rem){.container{max-width:48rem}}@media (width>=64rem){.container{max-width:64rem}}@media (width>=80rem){.container{max-width:80rem}}@media (width>=96rem){.container{max-width:96rem}}.mx-1{margin-inline:var(--spacing)}.mx-auto{margin-inline:auto}.-mt-2{margin-top:calc(var(--spacing) * -2)}.mt-0\\.5{margin-top:calc(var(--spacing) * .5)}.mt-1{margin-top:var(--spacing)}.mt-2{margin-top:calc(var(--spacing) * 2)}.mb-4{margin-bottom:calc(var(--spacing) * 4)}.ml-0\\.5{margin-left:calc(var(--spacing) * .5)}.ml-1{margin-left:var(--spacing)}.ml-2{margin-left:calc(var(--spacing) * 2)}.ml-3{margin-left:calc(var(--spacing) * 3)}.ml-auto{margin-left:auto}.block{display:block}.flex{display:flex}.grid{display:grid}.hidden{display:none}.inline{display:inline}.inline-block{display:inline-block}.inline-flex{display:inline-flex}.h-1\\.5{height:calc(var(--spacing) * 1.5)}.h-2{height:calc(var(--spacing) * 2)}.h-2\\.5{height:calc(var(--spacing) * 2.5)}.h-3\\.5{height:calc(var(--spacing) * 3.5)}.h-4{height:calc(var(--spacing) * 4)}.h-5{height:calc(var(--spacing) * 5)}.h-6{height:calc(var(--spacing) * 6)}.h-8{height:calc(var(--spacing) * 8)}.h-10{height:calc(var(--spacing) * 10)}.h-48{height:calc(var(--spacing) * 48)}.h-64{height:calc(var(--spacing) * 64)}.h-full{height:100%}.max-h-48{max-height:calc(var(--spacing) * 48)}.max-h-56{max-height:calc(var(--spacing) * 56)}.max-h-96{max-height:calc(var(--spacing) * 96)}.min-h-screen{min-height:100vh}.w-1\\.5{width:calc(var(--spacing) * 1.5)}.w-2{width:calc(var(--spacing) * 2)}.w-2\\.5{width:calc(var(--spacing) * 2.5)}.w-3\\.5{width:calc(var(--spacing) * 3.5)}.w-5{width:calc(var(--spacing) * 5)}.w-6{width:calc(var(--spacing) * 6)}.w-8{width:calc(var(--spacing) * 8)}.w-10{width:calc(var(--spacing) * 10)}.w-11{width:calc(var(--spacing) * 11)}.w-14{width:calc(var(--spacing) * 14)}.w-16{width:calc(var(--spacing) * 16)}.w-20{width:calc(var(--spacing) * 20)}.w-24{width:calc(var(--spacing) * 24)}.w-36{width:calc(var(--spacing) * 36)}.w-72{width:calc(var(--spacing) * 72)}.w-\\[min\\(20rem\\,calc\\(100vw-2rem\\)\\)\\]{width:min(20rem,100vw - 2rem)}.w-full{width:100%}.w-px{width:1px}.max-w-2xl{max-width:var(--container-2xl)}.max-w-4xl{max-width:var(--container-4xl)}.max-w-7xl{max-width:var(--container-7xl)}.max-w-\\[calc\\(100vw-2rem\\)\\]{max-width:calc(100vw - 2rem)}.max-w-full{max-width:100%}.max-w-md{max-width:var(--container-md)}.max-w-xl{max-width:var(--container-xl)}.min-w-0{min-width:0}.min-w-\\[120px\\]{min-width:120px}.min-w-\\[160px\\]{min-width:160px}.flex-1{flex:1}.shrink-0{flex-shrink:0}.-translate-y-1\\/2{--tw-translate-y:calc(calc(1 / 2 * 100%) * -1);translate:var(--tw-translate-x) var(--tw-translate-y)}.animate-ping{animation:var(--animate-ping)}.animate-pulse{animation:var(--animate-pulse)}.cursor-crosshair{cursor:crosshair}.cursor-default{cursor:default}.cursor-grab{cursor:grab}.cursor-not-allowed{cursor:not-allowed}.cursor-pointer{cursor:pointer}.touch-none{touch-action:none}.scrollbar-none{scrollbar-width:none}.grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}.flex-col{flex-direction:column}.flex-wrap{flex-wrap:wrap}.items-center{align-items:center}.items-end{align-items:flex-end}.items-start{align-items:flex-start}.items-stretch{align-items:stretch}.justify-between{justify-content:space-between}.justify-center{justify-content:center}.justify-end{justify-content:flex-end}.gap-1{gap:var(--spacing)}.gap-1\\.5{gap:calc(var(--spacing) * 1.5)}.gap-2{gap:calc(var(--spacing) * 2)}.gap-2\\.5{gap:calc(var(--spacing) * 2.5)}.gap-3{gap:calc(var(--spacing) * 3)}.gap-3\\.5{gap:calc(var(--spacing) * 3.5)}.gap-4{gap:calc(var(--spacing) * 4)}.gap-6{gap:calc(var(--spacing) * 6)}.gap-x-2{column-gap:calc(var(--spacing) * 2)}.gap-y-1{row-gap:var(--spacing)}.truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.overflow-hidden{overflow:hidden}.overflow-visible{overflow:visible}.overflow-x-auto{overflow-x:auto}.overflow-x-clip{overflow-x:clip}.overflow-y-auto{overflow-y:auto}.rounded{border-radius:.25rem}.rounded-full{border-radius:2147483647px}.rounded-lg{border-radius:var(--radius-lg)}.rounded-md{border-radius:var(--radius-md)}.rounded-xl{border-radius:var(--radius-xl)}.border{border-style:var(--tw-border-style);border-width:1px}.border-t{border-top-style:var(--tw-border-style);border-top-width:1px}.border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}.border-amber-400{border-color:var(--color-amber-400)}.border-amber-500{border-color:var(--color-amber-500)}.border-amber-500\\/30{border-color:#f99c004d}@supports (color:color-mix(in lab, red, red)){.border-amber-500\\/30{border-color:color-mix(in oklab, var(--color-amber-500) 30%, transparent)}}.border-amber-500\\/60{border-color:#f99c0099}@supports (color:color-mix(in lab, red, red)){.border-amber-500\\/60{border-color:color-mix(in oklab, var(--color-amber-500) 60%, transparent)}}.border-amber-700{border-color:var(--color-amber-700)}.border-amber-700\\/80{border-color:#b75000cc}@supports (color:color-mix(in lab, red, red)){.border-amber-700\\/80{border-color:color-mix(in oklab, var(--color-amber-700) 80%, transparent)}}.border-amber-800{border-color:var(--color-amber-800)}.border-amber-800\\/50{border-color:#953d0080}@supports (color:color-mix(in lab, red, red)){.border-amber-800\\/50{border-color:color-mix(in oklab, var(--color-amber-800) 50%, transparent)}}.border-amber-800\\/60{border-color:#953d0099}@supports (color:color-mix(in lab, red, red)){.border-amber-800\\/60{border-color:color-mix(in oklab, var(--color-amber-800) 60%, transparent)}}.border-amber-800\\/80{border-color:#953d00cc}@supports (color:color-mix(in lab, red, red)){.border-amber-800\\/80{border-color:color-mix(in oklab, var(--color-amber-800) 80%, transparent)}}.border-amber-900\\/60{border-color:#7b330699}@supports (color:color-mix(in lab, red, red)){.border-amber-900\\/60{border-color:color-mix(in oklab, var(--color-amber-900) 60%, transparent)}}.border-emerald-500{border-color:var(--color-emerald-500)}.border-emerald-700{border-color:var(--color-emerald-700)}.border-emerald-700\\/60{border-color:#00795699}@supports (color:color-mix(in lab, red, red)){.border-emerald-700\\/60{border-color:color-mix(in oklab, var(--color-emerald-700) 60%, transparent)}}.border-emerald-700\\/80{border-color:#007956cc}@supports (color:color-mix(in lab, red, red)){.border-emerald-700\\/80{border-color:color-mix(in oklab, var(--color-emerald-700) 80%, transparent)}}.border-emerald-800{border-color:var(--color-emerald-800)}.border-emerald-800\\/60{border-color:#005f4699}@supports (color:color-mix(in lab, red, red)){.border-emerald-800\\/60{border-color:color-mix(in oklab, var(--color-emerald-800) 60%, transparent)}}.border-emerald-800\\/70{border-color:#005f46b3}@supports (color:color-mix(in lab, red, red)){.border-emerald-800\\/70{border-color:color-mix(in oklab, var(--color-emerald-800) 70%, transparent)}}.border-emerald-800\\/80{border-color:#005f46cc}@supports (color:color-mix(in lab, red, red)){.border-emerald-800\\/80{border-color:color-mix(in oklab, var(--color-emerald-800) 80%, transparent)}}.border-indigo-500{border-color:var(--color-indigo-500)}.border-indigo-800{border-color:var(--color-indigo-800)}.border-indigo-800\\/60{border-color:#372aac99}@supports (color:color-mix(in lab, red, red)){.border-indigo-800\\/60{border-color:color-mix(in oklab, var(--color-indigo-800) 60%, transparent)}}.border-indigo-800\\/70{border-color:#372aacb3}@supports (color:color-mix(in lab, red, red)){.border-indigo-800\\/70{border-color:color-mix(in oklab, var(--color-indigo-800) 70%, transparent)}}.border-indigo-800\\/80{border-color:#372aaccc}@supports (color:color-mix(in lab, red, red)){.border-indigo-800\\/80{border-color:color-mix(in oklab, var(--color-indigo-800) 80%, transparent)}}.border-rose-400{border-color:var(--color-rose-400)}.border-rose-500\\/40{border-color:#ff235766}@supports (color:color-mix(in lab, red, red)){.border-rose-500\\/40{border-color:color-mix(in oklab, var(--color-rose-500) 40%, transparent)}}.border-rose-500\\/70{border-color:#ff2357b3}@supports (color:color-mix(in lab, red, red)){.border-rose-500\\/70{border-color:color-mix(in oklab, var(--color-rose-500) 70%, transparent)}}.border-rose-700{border-color:var(--color-rose-700)}.border-rose-700\\/70{border-color:#c20039b3}@supports (color:color-mix(in lab, red, red)){.border-rose-700\\/70{border-color:color-mix(in oklab, var(--color-rose-700) 70%, transparent)}}.border-rose-800{border-color:var(--color-rose-800)}.border-rose-800\\/50{border-color:#a3003780}@supports (color:color-mix(in lab, red, red)){.border-rose-800\\/50{border-color:color-mix(in oklab, var(--color-rose-800) 50%, transparent)}}.border-rose-800\\/60{border-color:#a3003799}@supports (color:color-mix(in lab, red, red)){.border-rose-800\\/60{border-color:color-mix(in oklab, var(--color-rose-800) 60%, transparent)}}.border-rose-900\\/50{border-color:#8b083680}@supports (color:color-mix(in lab, red, red)){.border-rose-900\\/50{border-color:color-mix(in oklab, var(--color-rose-900) 50%, transparent)}}.border-rose-900\\/60{border-color:#8b083699}@supports (color:color-mix(in lab, red, red)){.border-rose-900\\/60{border-color:color-mix(in oklab, var(--color-rose-900) 60%, transparent)}}.border-slate-700{border-color:var(--color-slate-700)}.border-slate-700\\/60{border-color:#31415899}@supports (color:color-mix(in lab, red, red)){.border-slate-700\\/60{border-color:color-mix(in oklab, var(--color-slate-700) 60%, transparent)}}.border-slate-700\\/80{border-color:#314158cc}@supports (color:color-mix(in lab, red, red)){.border-slate-700\\/80{border-color:color-mix(in oklab, var(--color-slate-700) 80%, transparent)}}.border-slate-800{border-color:var(--color-slate-800)}.border-slate-800\\/60{border-color:#1d293d99}@supports (color:color-mix(in lab, red, red)){.border-slate-800\\/60{border-color:color-mix(in oklab, var(--color-slate-800) 60%, transparent)}}.border-slate-800\\/80{border-color:#1d293dcc}@supports (color:color-mix(in lab, red, red)){.border-slate-800\\/80{border-color:color-mix(in oklab, var(--color-slate-800) 80%, transparent)}}.border-slate-900{border-color:var(--color-slate-900)}.border-transparent{border-color:#0000}.border-white\\/20{border-color:#fff3}@supports (color:color-mix(in lab, red, red)){.border-white\\/20{border-color:color-mix(in oklab, var(--color-white) 20%, transparent)}}.border-white\\/40{border-color:#fff6}@supports (color:color-mix(in lab, red, red)){.border-white\\/40{border-color:color-mix(in oklab, var(--color-white) 40%, transparent)}}.bg-amber-400{background-color:var(--color-amber-400)}.bg-amber-500{background-color:var(--color-amber-500)}.bg-amber-500\\/20{background-color:#f99c0033}@supports (color:color-mix(in lab, red, red)){.bg-amber-500\\/20{background-color:color-mix(in oklab, var(--color-amber-500) 20%, transparent)}}.bg-amber-600{background-color:var(--color-amber-600)}.bg-amber-600\\/80{background-color:#dd7400cc}@supports (color:color-mix(in lab, red, red)){.bg-amber-600\\/80{background-color:color-mix(in oklab, var(--color-amber-600) 80%, transparent)}}.bg-amber-800{background-color:var(--color-amber-800)}.bg-amber-950{background-color:var(--color-amber-950)}.bg-amber-950\\/30{background-color:#4619014d}@supports (color:color-mix(in lab, red, red)){.bg-amber-950\\/30{background-color:color-mix(in oklab, var(--color-amber-950) 30%, transparent)}}.bg-amber-950\\/60{background-color:#46190199}@supports (color:color-mix(in lab, red, red)){.bg-amber-950\\/60{background-color:color-mix(in oklab, var(--color-amber-950) 60%, transparent)}}.bg-amber-950\\/70{background-color:#461901b3}@supports (color:color-mix(in lab, red, red)){.bg-amber-950\\/70{background-color:color-mix(in oklab, var(--color-amber-950) 70%, transparent)}}.bg-amber-950\\/80{background-color:#461901cc}@supports (color:color-mix(in lab, red, red)){.bg-amber-950\\/80{background-color:color-mix(in oklab, var(--color-amber-950) 80%, transparent)}}.bg-black\\/70{background-color:#000000b3}@supports (color:color-mix(in lab, red, red)){.bg-black\\/70{background-color:color-mix(in oklab, var(--color-black) 70%, transparent)}}.bg-black\\/75{background-color:#000000bf}@supports (color:color-mix(in lab, red, red)){.bg-black\\/75{background-color:color-mix(in oklab, var(--color-black) 75%, transparent)}}.bg-cyan-500{background-color:var(--color-cyan-500)}.bg-emerald-400{background-color:var(--color-emerald-400)}.bg-emerald-500{background-color:var(--color-emerald-500)}.bg-emerald-600{background-color:var(--color-emerald-600)}.bg-emerald-700{background-color:var(--color-emerald-700)}.bg-emerald-950{background-color:var(--color-emerald-950)}.bg-emerald-950\\/60{background-color:#002c2299}@supports (color:color-mix(in lab, red, red)){.bg-emerald-950\\/60{background-color:color-mix(in oklab, var(--color-emerald-950) 60%, transparent)}}.bg-emerald-950\\/70{background-color:#002c22b3}@supports (color:color-mix(in lab, red, red)){.bg-emerald-950\\/70{background-color:color-mix(in oklab, var(--color-emerald-950) 70%, transparent)}}.bg-emerald-950\\/80{background-color:#002c22cc}@supports (color:color-mix(in lab, red, red)){.bg-emerald-950\\/80{background-color:color-mix(in oklab, var(--color-emerald-950) 80%, transparent)}}.bg-indigo-400{background-color:var(--color-indigo-400)}.bg-indigo-500{background-color:var(--color-indigo-500)}.bg-indigo-600{background-color:var(--color-indigo-600)}.bg-indigo-950{background-color:var(--color-indigo-950)}.bg-indigo-950\\/70{background-color:#1e1a4db3}@supports (color:color-mix(in lab, red, red)){.bg-indigo-950\\/70{background-color:color-mix(in oklab, var(--color-indigo-950) 70%, transparent)}}.bg-indigo-950\\/80{background-color:#1e1a4dcc}@supports (color:color-mix(in lab, red, red)){.bg-indigo-950\\/80{background-color:color-mix(in oklab, var(--color-indigo-950) 80%, transparent)}}.bg-rose-500{background-color:var(--color-rose-500)}.bg-rose-600{background-color:var(--color-rose-600)}.bg-rose-700{background-color:var(--color-rose-700)}.bg-rose-950{background-color:var(--color-rose-950)}.bg-rose-950\\/30{background-color:#4d02184d}@supports (color:color-mix(in lab, red, red)){.bg-rose-950\\/30{background-color:color-mix(in oklab, var(--color-rose-950) 30%, transparent)}}.bg-rose-950\\/50{background-color:#4d021880}@supports (color:color-mix(in lab, red, red)){.bg-rose-950\\/50{background-color:color-mix(in oklab, var(--color-rose-950) 50%, transparent)}}.bg-rose-950\\/70{background-color:#4d0218b3}@supports (color:color-mix(in lab, red, red)){.bg-rose-950\\/70{background-color:color-mix(in oklab, var(--color-rose-950) 70%, transparent)}}.bg-rose-950\\/80{background-color:#4d0218cc}@supports (color:color-mix(in lab, red, red)){.bg-rose-950\\/80{background-color:color-mix(in oklab, var(--color-rose-950) 80%, transparent)}}.bg-rose-950\\/90{background-color:#4d0218e6}@supports (color:color-mix(in lab, red, red)){.bg-rose-950\\/90{background-color:color-mix(in oklab, var(--color-rose-950) 90%, transparent)}}.bg-slate-800{background-color:var(--color-slate-800)}.bg-slate-900{background-color:var(--color-slate-900)}.bg-slate-900\\/60{background-color:#0f172b99}@supports (color:color-mix(in lab, red, red)){.bg-slate-900\\/60{background-color:color-mix(in oklab, var(--color-slate-900) 60%, transparent)}}.bg-slate-900\\/80{background-color:#0f172bcc}@supports (color:color-mix(in lab, red, red)){.bg-slate-900\\/80{background-color:color-mix(in oklab, var(--color-slate-900) 80%, transparent)}}.bg-slate-900\\/90{background-color:#0f172be6}@supports (color:color-mix(in lab, red, red)){.bg-slate-900\\/90{background-color:color-mix(in oklab, var(--color-slate-900) 90%, transparent)}}.bg-slate-950{background-color:var(--color-slate-950)}.bg-slate-950\\/40{background-color:#02061866}@supports (color:color-mix(in lab, red, red)){.bg-slate-950\\/40{background-color:color-mix(in oklab, var(--color-slate-950) 40%, transparent)}}.bg-slate-950\\/60{background-color:#02061899}@supports (color:color-mix(in lab, red, red)){.bg-slate-950\\/60{background-color:color-mix(in oklab, var(--color-slate-950) 60%, transparent)}}.bg-slate-950\\/70{background-color:#020618b3}@supports (color:color-mix(in lab, red, red)){.bg-slate-950\\/70{background-color:color-mix(in oklab, var(--color-slate-950) 70%, transparent)}}.bg-slate-950\\/80{background-color:#020618cc}@supports (color:color-mix(in lab, red, red)){.bg-slate-950\\/80{background-color:color-mix(in oklab, var(--color-slate-950) 80%, transparent)}}.bg-slate-950\\/90{background-color:#020618e6}@supports (color:color-mix(in lab, red, red)){.bg-slate-950\\/90{background-color:color-mix(in oklab, var(--color-slate-950) 90%, transparent)}}.bg-transparent{background-color:#0000}.bg-white{background-color:var(--color-white)}.p-0\\.5{padding:calc(var(--spacing) * .5)}.p-1{padding:var(--spacing)}.p-1\\.5{padding:calc(var(--spacing) * 1.5)}.p-2{padding:calc(var(--spacing) * 2)}.p-2\\.5{padding:calc(var(--spacing) * 2.5)}.p-3{padding:calc(var(--spacing) * 3)}.p-3\\.5{padding:calc(var(--spacing) * 3.5)}.p-4{padding:calc(var(--spacing) * 4)}.p-5{padding:calc(var(--spacing) * 5)}.p-6{padding:calc(var(--spacing) * 6)}.px-0\\.5{padding-inline:calc(var(--spacing) * .5)}.px-1{padding-inline:var(--spacing)}.px-1\\.5{padding-inline:calc(var(--spacing) * 1.5)}.px-2{padding-inline:calc(var(--spacing) * 2)}.px-2\\.5{padding-inline:calc(var(--spacing) * 2.5)}.px-3{padding-inline:calc(var(--spacing) * 3)}.px-3\\.5{padding-inline:calc(var(--spacing) * 3.5)}.px-4{padding-inline:calc(var(--spacing) * 4)}.py-0\\.5{padding-block:calc(var(--spacing) * .5)}.py-1{padding-block:var(--spacing)}.py-1\\.5{padding-block:calc(var(--spacing) * 1.5)}.py-2{padding-block:calc(var(--spacing) * 2)}.py-3{padding-block:calc(var(--spacing) * 3)}.py-3\\.5{padding-block:calc(var(--spacing) * 3.5)}.py-4{padding-block:calc(var(--spacing) * 4)}.pt-1{padding-top:var(--spacing)}.pt-2{padding-top:calc(var(--spacing) * 2)}.pt-2\\.5{padding-top:calc(var(--spacing) * 2.5)}.pt-3{padding-top:calc(var(--spacing) * 3)}.pr-1{padding-right:var(--spacing)}.pr-1\\.5{padding-right:calc(var(--spacing) * 1.5)}.pr-7{padding-right:calc(var(--spacing) * 7)}.pb-0\\.5{padding-bottom:calc(var(--spacing) * .5)}.pb-1{padding-bottom:var(--spacing)}.pb-1\\.5{padding-bottom:calc(var(--spacing) * 1.5)}.pb-2{padding-bottom:calc(var(--spacing) * 2)}.pb-3{padding-bottom:calc(var(--spacing) * 3)}.pb-4{padding-bottom:calc(var(--spacing) * 4)}.pl-2{padding-left:calc(var(--spacing) * 2)}.pl-2\\.5{padding-left:calc(var(--spacing) * 2.5)}.pl-6{padding-left:calc(var(--spacing) * 6)}.text-center{text-align:center}.text-left{text-align:left}.font-mono{font-family:var(--font-mono)}.font-sans{font-family:var(--font-sans)}.text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}.text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}.text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}.text-xl{font-size:var(--text-xl);line-height:var(--tw-leading,var(--text-xl--line-height))}.text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}.text-\\[9px\\]{font-size:9px}.text-\\[10px\\]{font-size:10px}.text-\\[11px\\]{font-size:11px}.leading-none{--tw-leading:1;line-height:1}.leading-relaxed{--tw-leading:var(--leading-relaxed);line-height:var(--leading-relaxed)}.leading-tight{--tw-leading:var(--leading-tight);line-height:var(--leading-tight)}.font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}.font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}.font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}.tracking-tight{--tw-tracking:var(--tracking-tight);letter-spacing:var(--tracking-tight)}.tracking-wider{--tw-tracking:var(--tracking-wider);letter-spacing:var(--tracking-wider)}.break-all{word-break:break-all}.whitespace-nowrap{white-space:nowrap}.text-amber-100{color:var(--color-amber-100)}.text-amber-200{color:var(--color-amber-200)}.text-amber-300{color:var(--color-amber-300)}.text-amber-400{color:var(--color-amber-400)}.text-emerald-200{color:var(--color-emerald-200)}.text-emerald-300{color:var(--color-emerald-300)}.text-emerald-400{color:var(--color-emerald-400)}.text-indigo-300{color:var(--color-indigo-300)}.text-indigo-400{color:var(--color-indigo-400)}.text-rose-200{color:var(--color-rose-200)}.text-rose-300{color:var(--color-rose-300)}.text-rose-300\\/90{color:#ffa2aee6}@supports (color:color-mix(in lab, red, red)){.text-rose-300\\/90{color:color-mix(in oklab, var(--color-rose-300) 90%, transparent)}}.text-rose-400{color:var(--color-rose-400)}.text-sky-400{color:var(--color-sky-400)}.text-slate-100{color:var(--color-slate-100)}.text-slate-200{color:var(--color-slate-200)}.text-slate-300{color:var(--color-slate-300)}.text-slate-400{color:var(--color-slate-400)}.text-slate-500{color:var(--color-slate-500)}.text-white{color:var(--color-white)}.uppercase{text-transform:uppercase}.italic{font-style:italic}.underline{text-decoration-line:underline}.antialiased{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}.placeholder-slate-500::placeholder{color:var(--color-slate-500)}.placeholder-slate-600::placeholder{color:var(--color-slate-600)}.accent-amber-400{accent-color:var(--color-amber-400)}.accent-emerald-500{accent-color:var(--color-emerald-500)}.accent-indigo-500{accent-color:var(--color-indigo-500)}.accent-sky-400{accent-color:var(--color-sky-400)}.opacity-0{opacity:0}.opacity-60{opacity:.6}.opacity-70{opacity:.7}.opacity-80{opacity:.8}.shadow-2xl{--tw-shadow:0 25px 50px -12px var(--tw-shadow-color,#00000040);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-inner{--tw-shadow:inset 0 2px 4px 0 var(--tw-shadow-color,#0000000d);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a), 0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-md{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a), 0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-sm{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a), 0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-xl{--tw-shadow:0 20px 25px -5px var(--tw-shadow-color,#0000001a), 0 8px 10px -6px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow)}.shadow-amber-500\\/10{--tw-shadow-color:#f99c001a}@supports (color:color-mix(in lab, red, red)){.shadow-amber-500\\/10{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-amber-500) 10%, transparent) var(--tw-shadow-alpha), transparent)}}.shadow-amber-600\\/20{--tw-shadow-color:#dd740033}@supports (color:color-mix(in lab, red, red)){.shadow-amber-600\\/20{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-amber-600) 20%, transparent) var(--tw-shadow-alpha), transparent)}}.shadow-amber-600\\/30{--tw-shadow-color:#dd74004d}@supports (color:color-mix(in lab, red, red)){.shadow-amber-600\\/30{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-amber-600) 30%, transparent) var(--tw-shadow-alpha), transparent)}}.shadow-emerald-500\\/20{--tw-shadow-color:#00bb7f33}@supports (color:color-mix(in lab, red, red)){.shadow-emerald-500\\/20{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-emerald-500) 20%, transparent) var(--tw-shadow-alpha), transparent)}}.shadow-indigo-500\\/20{--tw-shadow-color:#625fff33}@supports (color:color-mix(in lab, red, red)){.shadow-indigo-500\\/20{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-indigo-500) 20%, transparent) var(--tw-shadow-alpha), transparent)}}.shadow-indigo-600\\/30{--tw-shadow-color:#4f39f64d}@supports (color:color-mix(in lab, red, red)){.shadow-indigo-600\\/30{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-indigo-600) 30%, transparent) var(--tw-shadow-alpha), transparent)}}.shadow-rose-500\\/10{--tw-shadow-color:#ff23571a}@supports (color:color-mix(in lab, red, red)){.shadow-rose-500\\/10{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-rose-500) 10%, transparent) var(--tw-shadow-alpha), transparent)}}.shadow-rose-600\\/25{--tw-shadow-color:#e7004440}@supports (color:color-mix(in lab, red, red)){.shadow-rose-600\\/25{--tw-shadow-color:color-mix(in oklab, color-mix(in oklab, var(--color-rose-600) 25%, transparent) var(--tw-shadow-alpha), transparent)}}.filter{filter:var(--tw-blur,) var(--tw-brightness,) var(--tw-contrast,) var(--tw-grayscale,) var(--tw-hue-rotate,) var(--tw-invert,) var(--tw-saturate,) var(--tw-sepia,) var(--tw-drop-shadow,)}.backdrop-blur{--tw-backdrop-blur:blur(8px);-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-blur-md{--tw-backdrop-blur:blur(var(--blur-md));-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.backdrop-blur-sm{--tw-backdrop-blur:blur(var(--blur-sm));-webkit-backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,);backdrop-filter:var(--tw-backdrop-blur,) var(--tw-backdrop-brightness,) var(--tw-backdrop-contrast,) var(--tw-backdrop-grayscale,) var(--tw-backdrop-hue-rotate,) var(--tw-backdrop-invert,) var(--tw-backdrop-opacity,) var(--tw-backdrop-saturate,) var(--tw-backdrop-sepia,)}.transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter,display,content-visibility,overlay,pointer-events;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}.duration-150{--tw-duration:.15s;transition-duration:.15s}.select-none{-webkit-user-select:none;user-select:none}@media (hover:hover){.group-hover\\:text-amber-300:is(:where(.group):hover *){color:var(--color-amber-300)}.group-hover\\:text-emerald-300:is(:where(.group):hover *){color:var(--color-emerald-300)}.group-hover\\:text-indigo-300:is(:where(.group):hover *){color:var(--color-indigo-300)}.group-hover\\:opacity-100:is(:where(.group):hover *){opacity:1}}.selection\\:bg-indigo-500 ::selection{background-color:var(--color-indigo-500)}.selection\\:bg-indigo-500::selection{background-color:var(--color-indigo-500)}.selection\\:text-white ::selection{color:var(--color-white)}.selection\\:text-white::selection{color:var(--color-white)}@media (hover:hover){.hover\\:border-amber-400:hover{border-color:var(--color-amber-400)}.hover\\:border-amber-500:hover{border-color:var(--color-amber-500)}.hover\\:border-emerald-500\\/50:hover{border-color:#00bb7f80}@supports (color:color-mix(in lab, red, red)){.hover\\:border-emerald-500\\/50:hover{border-color:color-mix(in oklab, var(--color-emerald-500) 50%, transparent)}}.hover\\:border-indigo-500\\/50:hover{border-color:#625fff80}@supports (color:color-mix(in lab, red, red)){.hover\\:border-indigo-500\\/50:hover{border-color:color-mix(in oklab, var(--color-indigo-500) 50%, transparent)}}.hover\\:border-slate-600:hover{border-color:var(--color-slate-600)}.hover\\:border-slate-700:hover{border-color:var(--color-slate-700)}.hover\\:bg-amber-500:hover{background-color:var(--color-amber-500)}.hover\\:bg-amber-900:hover{background-color:var(--color-amber-900)}.hover\\:bg-amber-900\\/80:hover{background-color:#7b3306cc}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-amber-900\\/80:hover{background-color:color-mix(in oklab, var(--color-amber-900) 80%, transparent)}}.hover\\:bg-emerald-500:hover{background-color:var(--color-emerald-500)}.hover\\:bg-indigo-500:hover{background-color:var(--color-indigo-500)}.hover\\:bg-rose-500:hover{background-color:var(--color-rose-500)}.hover\\:bg-rose-950\\/40:hover{background-color:#4d021866}@supports (color:color-mix(in lab, red, red)){.hover\\:bg-rose-950\\/40:hover{background-color:color-mix(in oklab, var(--color-rose-950) 40%, transparent)}}.hover\\:bg-slate-700:hover{background-color:var(--color-slate-700)}.hover\\:bg-slate-800:hover{background-color:var(--color-slate-800)}.hover\\:bg-slate-900:hover{background-color:var(--color-slate-900)}.hover\\:text-amber-300:hover{color:var(--color-amber-300)}.hover\\:text-amber-400:hover{color:var(--color-amber-400)}.hover\\:text-emerald-300:hover{color:var(--color-emerald-300)}.hover\\:text-rose-300:hover{color:var(--color-rose-300)}.hover\\:text-rose-400:hover{color:var(--color-rose-400)}.hover\\:text-slate-200:hover{color:var(--color-slate-200)}.hover\\:text-white:hover{color:var(--color-white)}}.focus\\:border-amber-500:focus{border-color:var(--color-amber-500)}.focus\\:border-emerald-500:focus{border-color:var(--color-emerald-500)}.focus\\:border-indigo-500:focus{border-color:var(--color-indigo-500)}.focus\\:outline-none:focus{--tw-outline-style:none;outline-style:none}.active\\:cursor-grabbing:active{cursor:grabbing}.disabled\\:opacity-40:disabled{opacity:.4}.disabled\\:opacity-60:disabled{opacity:.6}@media (hover:hover){.disabled\\:hover\\:bg-slate-800:disabled:hover{background-color:var(--color-slate-800)}}@media (width>=40rem){.sm\\:right-0{right:0}.sm\\:left-auto{left:auto}.sm\\:ml-0{margin-left:0}.sm\\:ml-1{margin-left:var(--spacing)}.sm\\:block{display:block}.sm\\:h-56{height:calc(var(--spacing) * 56)}.sm\\:h-64{height:calc(var(--spacing) * 64)}.sm\\:w-48{width:calc(var(--spacing) * 48)}.sm\\:w-80{width:calc(var(--spacing) * 80)}.sm\\:w-96{width:calc(var(--spacing) * 96)}.sm\\:flex-initial{flex:0 auto}.sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.sm\\:flex-row{flex-direction:row}.sm\\:flex-nowrap{flex-wrap:nowrap}.sm\\:items-center{align-items:center}.sm\\:gap-2{gap:calc(var(--spacing) * 2)}.sm\\:gap-4{gap:calc(var(--spacing) * 4)}.sm\\:p-4{padding:calc(var(--spacing) * 4)}.sm\\:p-6{padding:calc(var(--spacing) * 6)}.sm\\:px-6{padding-inline:calc(var(--spacing) * 6)}.sm\\:text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}}@media (width>=48rem){.md\\:col-span-2{grid-column:span 2/span 2}.md\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}.md\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}.md\\:flex-row{flex-direction:row}.md\\:items-start{align-items:flex-start}}@media (width>=64rem){.lg\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}}}@property --tw-translate-x{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-y{syntax:\"*\";inherits:false;initial-value:0}@property --tw-translate-z{syntax:\"*\";inherits:false;initial-value:0}@property --tw-border-style{syntax:\"*\";inherits:false;initial-value:solid}@property --tw-leading{syntax:\"*\";inherits:false}@property --tw-font-weight{syntax:\"*\";inherits:false}@property --tw-tracking{syntax:\"*\";inherits:false}@property --tw-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:\"*\";inherits:false}@property --tw-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:\"*\";inherits:false}@property --tw-inset-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:\"*\";inherits:false}@property --tw-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:\"*\";inherits:false}@property --tw-inset-ring-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:\"*\";inherits:false}@property --tw-ring-offset-width{syntax:\"<length>\";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:\"*\";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:\"*\";inherits:false;initial-value:0 0 #0000}@property --tw-blur{syntax:\"*\";inherits:false}@property --tw-brightness{syntax:\"*\";inherits:false}@property --tw-contrast{syntax:\"*\";inherits:false}@property --tw-grayscale{syntax:\"*\";inherits:false}@property --tw-hue-rotate{syntax:\"*\";inherits:false}@property --tw-invert{syntax:\"*\";inherits:false}@property --tw-opacity{syntax:\"*\";inherits:false}@property --tw-saturate{syntax:\"*\";inherits:false}@property --tw-sepia{syntax:\"*\";inherits:false}@property --tw-drop-shadow{syntax:\"*\";inherits:false}@property --tw-drop-shadow-color{syntax:\"*\";inherits:false}@property --tw-drop-shadow-alpha{syntax:\"<percentage>\";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:\"*\";inherits:false}@property --tw-backdrop-blur{syntax:\"*\";inherits:false}@property --tw-backdrop-brightness{syntax:\"*\";inherits:false}@property --tw-backdrop-contrast{syntax:\"*\";inherits:false}@property --tw-backdrop-grayscale{syntax:\"*\";inherits:false}@property --tw-backdrop-hue-rotate{syntax:\"*\";inherits:false}@property --tw-backdrop-invert{syntax:\"*\";inherits:false}@property --tw-backdrop-opacity{syntax:\"*\";inherits:false}@property --tw-backdrop-saturate{syntax:\"*\";inherits:false}@property --tw-backdrop-sepia{syntax:\"*\";inherits:false}@property --tw-duration{syntax:\"*\";inherits:false}@keyframes ping{75%,to{opacity:0;transform:scale(2)}}@keyframes pulse{50%{opacity:.5}}", Oy = class extends HTMLElement {
	app;
	currentHass;
	set hass(e) {
		this.currentHass = e, this.isConnected && Ho.setHass(e);
	}
	connectedCallback() {
		if (this.app) return;
		Ho.setEmbedded(!0), Ho.setHass(this.currentHass);
		let e = this.shadowRoot ?? this.attachShadow({ mode: "open" });
		e.replaceChildren();
		let t = document.createElement("style");
		t.textContent = Dy;
		let n = document.createElement("div");
		e.append(t, n), this.app = Mo(Ey), this.app.mount(n);
	}
	disconnectedCallback() {
		this.app?.unmount(), this.app = void 0, Ho.setHass(void 0);
	}
};
customElements.get("scheduled-scenes-panel") || customElements.define("scheduled-scenes-panel", Oy);
