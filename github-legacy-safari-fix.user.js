// ==UserScript==
// @name         GitHub Legacy Safari Fix (iOS 16)
// @namespace    https://github.com/
// @version      1.0.0
// @description  Fixes GitHub "Looks like something went wrong!" on iOS 16 Safari by polyfilling missing JS APIs including Popover / :popover-open
// @match        https://github.com/*
// @match        https://*.github.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    "use strict";
    var host = location.hostname;
    if (host !== "github.com" && !host.endsWith(".github.com")) return;

try {
(function () {
(function () {
	var host = location.hostname;
	if (host !== 'github.com' && !host.endsWith('.github.com')) return;

	var added = [];
	function define(target, name, value) {
		if (typeof target[name] === 'function') return;
		Object.defineProperty(target, name, { configurable: true, writable: true, value: value });
		added.push(name);
	}

	// Safari 17.4
	define(Promise, 'withResolvers', function withResolvers() {
		var resolve, reject;
		var promise = new this(function (res, rej) { resolve = res; reject = rej; });
		return { promise: promise, resolve: resolve, reject: reject };
	});

	// Safari 17.0
	define(URL, 'canParse', function canParse(url, base) {
		try { new URL(url, base); return true; } catch (e) { return false; }
	});

	// Safari 18.0
	define(URL, 'parse', function parse(url, base) {
		try { return new URL(url, base); } catch (e) { return null; }
	});

	window.__qnghfixAdded = added;
})();
})();
} catch (e) { try { console.warn("[GitHubSafariFix] polyfill error:", e); } catch (_) {} }

try {
(function () {
if (/(^|\.)github\.com$/.test(location.hostname)) {
(function () {
if (typeof Object.groupBy === 'undefined' || (typeof Map === 'function' && typeof Map.groupBy === 'undefined')) {
    function define(target, name, value) {
        if (!(name in target)) {
            Object.defineProperty(target, name, {
                value: value,
                writable: true,
                configurable: true
            });
        }
    }

    function requireCallback(callback) {
        if (typeof callback !== 'function') {
            throw new TypeError('callback must be a function');
        }
        return callback;
    }

    function requireIterable(items) {
        const iteratorKey = typeof Symbol === 'function' && Symbol.iterator;
        const iterator = items != null && ((iteratorKey && items[iteratorKey]) || items['@@iterator']);
        if (typeof iterator !== 'function') {
            throw new TypeError('items must be iterable');
        }
        return items;
    }

    function toPropertyKey(value) {
        return typeof value === 'symbol' ? value : String(value);
    }

    define(Object, 'groupBy', function groupBy(items, callback) {
        const groups = Object.create(null);
        const callbackfn = requireCallback(callback);
        let index = 0;

        for (const value of requireIterable(items)) {
            const key = toPropertyKey(callbackfn(value, index++));
            if (!(key in groups)) {
                groups[key] = [];
            }
            groups[key].push(value);
        }

        return groups;
    });

    if (typeof Map === 'function') {
        define(Map, 'groupBy', function groupBy(items, callback) {
            const groups = new Map();
            const callbackfn = requireCallback(callback);
            let index = 0;

            for (const value of requireIterable(items)) {
                const key = callbackfn(value, index++);
                const group = groups.get(key);
                if (group) {
                    group.push(value);
                } else {
                    groups.set(key, [value]);
                }
            }

            return groups;
        });
    }
}
})();
}
})();
} catch (e) { try { console.warn("[GitHubSafariFix] polyfill error:", e); } catch (_) {} }

try {
(function () {
if (/(^|\.)github\.com$/.test(location.hostname)) {
(function () {
// https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/any_static
if (
    typeof AbortController !== 'undefined' &&
    typeof AbortSignal !== 'undefined' &&
    typeof AbortSignal.any !== 'function'
) {
    AbortSignal.any = function any(signals) {
        var controller = new AbortController();
        var list = Array.from(signals);
        function onAbort() {
            controller.abort(this.reason);
            cleanup();
        }
        function cleanup() {
            for (var i = 0; i < list.length; i++) {
                list[i].removeEventListener('abort', onAbort);
            }
        }
        for (var i = 0; i < list.length; i++) {
            var signal = list[i];
            if (signal.aborted) {
                controller.abort(signal.reason);
                return controller.signal;
            }
            signal.addEventListener('abort', onAbort);
        }
        return controller.signal;
    };
}
})();
}
})();
} catch (e) { try { console.warn("[GitHubSafariFix] polyfill error:", e); } catch (_) {} }

try {
(function () {
if (/(^|\.)github\.com$/.test(location.hostname)) {
(function () {
function defineSetMethod(name, fn) {
    if (!Set.prototype[name]) {
        Object.defineProperty(Set.prototype, name, {
            value: fn,
            writable: true,
            configurable: true
        });
    }
}

defineSetMethod('union', function (other) {
    const result = new Set(this);
    const keys = other.keys();
    let next;

    while (!(next = keys.next()).done) {
        result.add(next.value);
    }

    return result;
});

defineSetMethod('intersection', function (other) {
    const result = new Set();

    this.forEach(function (value) {
        if (other.has(value)) result.add(value);
    });

    return result;
});

defineSetMethod('difference', function (other) {
    const result = new Set();

    this.forEach(function (value) {
        if (!other.has(value)) result.add(value);
    });

    return result;
});

defineSetMethod('symmetricDifference', function (other) {
    const result = new Set(this);
    const keys = other.keys();
    let next;

    while (!(next = keys.next()).done) {
        if (result.has(next.value)) {
            result.delete(next.value);
        } else {
            result.add(next.value);
        }
    }

    return result;
});

defineSetMethod('isSubsetOf', function (other) {
    let result = true;

    if (this.size > other.size) return false;

    this.forEach(function (value) {
        if (!other.has(value)) result = false;
    });

    return result;
});

defineSetMethod('isSupersetOf', function (other) {
    const keys = other.keys();
    let next;

    if (this.size < other.size) return false;

    while (!(next = keys.next()).done) {
        if (!this.has(next.value)) return false;
    }

    return true;
});

defineSetMethod('isDisjointFrom', function (other) {
    let result = true;

    this.forEach(function (value) {
        if (other.has(value)) result = false;
    });

    return result;
});
})();
}
})();
} catch (e) { try { console.warn("[GitHubSafariFix] polyfill error:", e); } catch (_) {} }

try {
(function () {
if (/(^|\.)github\.com$/.test(location.hostname)) {
(function () {
if (!("try" in Promise)) {
    Object.defineProperty(Promise, 'try', {
        value: function (callback) {
            const PromiseConstructor = this;
            const args = Array.prototype.slice.call(arguments, 1);

            return new PromiseConstructor(function (resolve, reject) {
                try {
                    resolve(callback.apply(undefined, args));
                } catch (error) {
                    reject(error);
                }
            });
        },
        writable: true,
        configurable: true
    });
}
})();
}
})();
} catch (e) { try { console.warn("[GitHubSafariFix] polyfill error:", e); } catch (_) {} }

try {
(function () {
if (/(^|\.)github\.com$/.test(location.hostname)) {
(function () {
const global = typeof globalThis === 'object' ? globalThis : window;
const iteratorSymbol = typeof Symbol === 'function' && Symbol.iterator;
const iteratorPrototype = iteratorSymbol && typeof Object.getPrototypeOf === 'function'
    ? getIteratorPrototype()
    : null;

if (iteratorPrototype) {
    let IteratorConstructor = global.Iterator;
    if (typeof IteratorConstructor !== 'function') {
        IteratorConstructor = function Iterator() {
            throw new TypeError('Iterator is not constructible');
        };
        IteratorConstructor.prototype = iteratorPrototype;
        defineValue(global, 'Iterator', IteratorConstructor);
    }

    if (!IteratorConstructor.prototype) {
        IteratorConstructor.prototype = iteratorPrototype;
    }

    defineValue(iteratorPrototype, iteratorSymbol, function () {
        return this;
    });

    defineValue(IteratorConstructor, 'from', function (value) {
        const iterator = getIterator(value);
        if (isIteratorHelper(iterator)) return iterator;

        return createIterator(function () {
            return iterator.next();
        }, iterator);
    });

    defineValue(iteratorPrototype, 'map', function (callback) {
        if (typeof callback !== 'function') throw new TypeError('Expected a function');

        const iterator = getIterator(this);
        let index = 0;

        return createIterator(function () {
            const step = iterator.next();
            if (step.done) return done();

            return {
                value: callback(step.value, index++),
                done: false
            };
        }, iterator);
    });

    defineValue(iteratorPrototype, 'filter', function (callback) {
        if (typeof callback !== 'function') throw new TypeError('Expected a function');

        const iterator = getIterator(this);
        let index = 0;

        return createIterator(function () {
            let step;

            while (!(step = iterator.next()).done) {
                if (callback(step.value, index++)) {
                    return {
                        value: step.value,
                        done: false
                    };
                }
            }

            return done();
        }, iterator);
    });

    defineValue(iteratorPrototype, 'take', function (limit) {
        const iterator = getIterator(this);
        let remaining = toLimit(limit);

        return createIterator(function () {
            if (remaining <= 0) {
                closeIterator(iterator);
                return done();
            }

            const step = iterator.next();
            if (step.done) return done();

            remaining--;
            if (remaining <= 0) closeIterator(iterator);

            return {
                value: step.value,
                done: false
            };
        }, iterator);
    });

    defineValue(iteratorPrototype, 'drop', function (limit) {
        const iterator = getIterator(this);
        let remaining = toLimit(limit);

        return createIterator(function () {
            let step;

            while (remaining > 0) {
                step = iterator.next();
                if (step.done) return done();
                remaining--;
            }

            return iterator.next();
        }, iterator);
    });

    defineValue(iteratorPrototype, 'flatMap', function (callback) {
        if (typeof callback !== 'function') throw new TypeError('Expected a function');

        const iterator = getIterator(this);
        let innerIterator;
        let index = 0;

        return createIterator(function () {
            let innerStep;
            let outerStep;

            while (true) {
                if (innerIterator) {
                    innerStep = innerIterator.next();
                    if (!innerStep.done) {
                        return {
                            value: innerStep.value,
                            done: false
                        };
                    }
                    innerIterator = null;
                }

                outerStep = iterator.next();
                if (outerStep.done) return done();

                innerIterator = getIterator(callback(outerStep.value, index++));
            }
        }, iterator, function () {
            closeIterator(innerIterator);
            closeIterator(iterator);
        });
    });

    defineValue(iteratorPrototype, 'reduce', function (callback) {
        if (typeof callback !== 'function') throw new TypeError('Expected a function');

        const iterator = getIterator(this);
        let hasAccumulator = arguments.length > 1;
        let accumulator = arguments[1];
        let index = 0;
        let step;

        while (!(step = iterator.next()).done) {
            if (hasAccumulator) {
                accumulator = callback(accumulator, step.value, index++);
            } else {
                accumulator = step.value;
                hasAccumulator = true;
            }
        }

        if (!hasAccumulator) throw new TypeError('Reduce of empty iterator with no initial value');

        return accumulator;
    });

    defineValue(iteratorPrototype, 'toArray', function () {
        const iterator = getIterator(this);
        const result = [];
        let step;

        while (!(step = iterator.next()).done) {
            result.push(step.value);
        }

        return result;
    });

    defineValue(iteratorPrototype, 'forEach', function (callback) {
        if (typeof callback !== 'function') throw new TypeError('Expected a function');

        const iterator = getIterator(this);
        let index = 0;
        let step;

        while (!(step = iterator.next()).done) {
            callback(step.value, index++);
        }
    });

    defineValue(iteratorPrototype, 'some', function (callback) {
        if (typeof callback !== 'function') throw new TypeError('Expected a function');

        const iterator = getIterator(this);
        let index = 0;
        let step;

        while (!(step = iterator.next()).done) {
            if (callback(step.value, index++)) {
                closeIterator(iterator);
                return true;
            }
        }

        return false;
    });

    defineValue(iteratorPrototype, 'every', function (callback) {
        if (typeof callback !== 'function') throw new TypeError('Expected a function');

        const iterator = getIterator(this);
        let index = 0;
        let step;

        while (!(step = iterator.next()).done) {
            if (!callback(step.value, index++)) {
                closeIterator(iterator);
                return false;
            }
        }

        return true;
    });

    defineValue(iteratorPrototype, 'find', function (callback) {
        if (typeof callback !== 'function') throw new TypeError('Expected a function');

        const iterator = getIterator(this);
        let index = 0;
        let step;

        while (!(step = iterator.next()).done) {
            if (callback(step.value, index++)) {
                closeIterator(iterator);
                return step.value;
            }
        }
    });
}

function getIteratorPrototype() {
    if (!Array.prototype[iteratorSymbol]) return null;

    const arrayIterator = [][iteratorSymbol]();
    const arrayIteratorPrototype = Object.getPrototypeOf(arrayIterator);

    return Object.getPrototypeOf(arrayIteratorPrototype) || arrayIteratorPrototype;
}

function getIterator(value) {
    if (value == null) throw new TypeError('Expected an iterable or iterator');

    const method = value[iteratorSymbol];
    let iterator;
    if (typeof method === 'function') {
        iterator = method.call(value);
    } else {
        iterator = value;
    }

    if (!iterator || typeof iterator.next !== 'function') {
        throw new TypeError('Expected an iterable or iterator');
    }

    return iterator;
}

function createIterator(next, source, onReturn) {
    const iterator = Object.create(iteratorPrototype);
    let closed = false;

    defineValue(iterator, 'next', function () {
        let step;

        if (closed) return done();

        try {
            step = next();
        } catch (error) {
            closed = true;
            closeIterator(source);
            throw error;
        }

        if (!step || typeof step !== 'object') {
            closed = true;
            closeIterator(source);
            throw new TypeError('Iterator result is not an object');
        }

        if (step.done) closed = true;

        return step;
    });

    defineValue(iterator, 'return', function (value) {
        if (!closed) {
            closed = true;
            if (onReturn) {
                onReturn();
            } else {
                closeIterator(source);
            }
        }

        return {
            value: value,
            done: true
        };
    });

    return iterator;
}

function closeIterator(iterator) {
    if (!iterator) return;

    const returnMethod = iterator.return;
    if (typeof returnMethod === 'function') returnMethod.call(iterator);
}

function done() {
    return {
        value: undefined,
        done: true
    };
}

function toLimit(value) {
    const number = Number(value);

    if (number !== number || number < 0) {
        throw new RangeError('Limit must be a non-negative number');
    }

    if (number === Infinity) return number;

    return Math.floor(number);
}

function isIteratorHelper(value) {
    return value && typeof value.next === 'function' && typeof value.map === 'function';
}

function defineValue(target, name, value) {
    if (!target[name]) {
        Object.defineProperty(target, name, {
            value: value,
            writable: true,
            configurable: true
        });
    }
}
})();
}
})();
} catch (e) { try { console.warn("[GitHubSafariFix] polyfill error:", e); } catch (_) {} }

try {
(function () {
function _typeof(e){return(_typeof="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e})(e)}function _createForOfIteratorHelper(e,t){var n,o,r,a,i="undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(i)return r=!(o=!0),{s:function(){i=i.call(e)},n:function(){var e=i.next();return o=e.done,e},e:function(e){r=!0,n=e},f:function(){try{o||null==i.return||i.return()}finally{if(r)throw n}}};if(Array.isArray(e)||(i=_unsupportedIterableToArray(e))||t&&e&&"number"==typeof e.length)return i&&(e=i),a=0,{s:t=function(){},n:function(){return a>=e.length?{done:!0}:{done:!1,value:e[a++]}},e:function(e){throw e},f:t};throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function _toConsumableArray(e){return _arrayWithoutHoles(e)||_iterableToArray(e)||_unsupportedIterableToArray(e)||_nonIterableSpread()}function _nonIterableSpread(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}function _unsupportedIterableToArray(e,t){var n;if(e)return"string"==typeof e?_arrayLikeToArray(e,t):"Map"===(n="Object"===(n={}.toString.call(e).slice(8,-1))&&e.constructor?e.constructor.name:n)||"Set"===n?Array.from(e):"Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?_arrayLikeToArray(e,t):void 0}function _iterableToArray(e){if("undefined"!=typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}function _arrayWithoutHoles(e){if(Array.isArray(e))return _arrayLikeToArray(e)}function _arrayLikeToArray(e,t){(null==t||t>e.length)&&(t=e.length);for(var n=0,o=Array(t);n<t;n++)o[n]=e[n];return o}function _callSuper(e,t,n){return t=_getPrototypeOf(t),_possibleConstructorReturn(e,_isNativeReflectConstruct()?Reflect.construct(t,n||[],_getPrototypeOf(e).constructor):t.apply(e,n))}function _possibleConstructorReturn(e,t){if(t&&("object"==_typeof(t)||"function"==typeof t))return t;if(void 0!==t)throw new TypeError("Derived constructors may only return object or undefined");return _assertThisInitialized(e)}function _assertThisInitialized(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function _isNativeReflectConstruct(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],function(){}))}catch(e){}return(_isNativeReflectConstruct=function(){return!!e})()}function _getPrototypeOf(e){return(_getPrototypeOf=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)})(e)}function _inherits(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&_setPrototypeOf(e,t)}function _setPrototypeOf(e,t){return(_setPrototypeOf=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e})(e,t)}function _defineProperty(e,t,n){return(t=_toPropertyKey(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function _defineProperties(e,t){for(var n=0;n<t.length;n++){var o=t[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,_toPropertyKey(o.key),o)}}function _createClass(e,t,n){return t&&_defineProperties(e.prototype,t),n&&_defineProperties(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function _toPropertyKey(e){e=_toPrimitive(e,"string");return"symbol"==_typeof(e)?e:e+""}function _toPrimitive(e,t){if("object"!=_typeof(e)||!e)return e;var n=e[Symbol.toPrimitive];if(void 0===n)return("string"===t?String:Number)(e);n=n.call(e,t||"default");if("object"!=_typeof(n))return n;throw new TypeError("@@toPrimitive must return a primitive value.")}function _classCallCheck(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}!function(){var D=globalThis.Event||_createClass(function e(){_classCallCheck(this,e)}),l=function(){function o(e){var t=1<arguments.length&&void 0!==arguments[1]?arguments[1]:{},n=(_classCallCheck(this,o),Object.assign({},t));return delete n.oldState,delete n.newState,_defineProperty(_assertThisInitialized(e=_callSuper(this,o,[e,n])),"oldState",void 0),_defineProperty(_assertThisInitialized(e),"newState",void 0),e.oldState=String(t.oldState||""),e.newState=String(t.newState||""),e}return _inherits(o,D),_createClass(o)}(),o=new WeakMap;function u(e,t,n){o.set(e,setTimeout(function(){o.has(e)&&e.dispatchEvent(new l("toggle",{cancelable:!1,oldState:t,newState:n}))},0))}var s=globalThis.ShadowRoot||function(){},N=globalThis.HTMLDialogElement||function(){},c=new WeakMap,p=new WeakMap,f=new WeakMap,d=new WeakMap;function h(e){return d.get(e)||"hidden"}var v=new WeakMap;function y(e){return _toConsumableArray(e).pop()}function m(e,t){return!("auto"!==e.popover&&"manual"!==e.popover&&"hint"!==e.popover||!e.isConnected||t&&"showing"!==h(e)||!t&&"hidden"!==h(e)||e instanceof N&&e.hasAttribute("open")||document.fullscreenElement===e)}function n(e){var t,n;return e?(t=p.get(document)||new Set,(n=f.get(document)||new Set).has(e)?_toConsumableArray(n).indexOf(e)+t.size+1:t.has(e)?_toConsumableArray(t).indexOf(e)+1:0):0}function x(e){var t=w(e),e=function(e){for(;e;){var t=e.popoverTargetElement;if(t instanceof HTMLElement)return t;if((e=(e=e.parentElement||g(e))instanceof s?e.host:e)instanceof Document)return}}(e);return n(t)>n(e)?t:e}function b(e){var t=f.get(e)||new Set,n=p.get(e)||new Set,t=0<t.size?t:0<n.size?n:null;return t?(n=y(t)).isConnected?n:(t.delete(n),b(e)):null}function i(e){var t,n=_createForOfIteratorHelper(e||[]);try{for(n.s();!(t=n.n()).done;){var o=t.value;if(o.isConnected)return o;e.delete(o)}}catch(e){n.e(e)}finally{n.f()}return null}function g(e){return"function"==typeof e.getRootNode?e.getRootNode():e.parentNode?g(e.parentNode):e}function w(e){for(;e;){if(e instanceof HTMLElement&&"auto"===e.popover&&"showing"===d.get(e))return e;if((e=(e=e instanceof Element&&e.assignedSlot||e.parentElement||g(e))instanceof s?e.host:e)instanceof Document)return}}function S(r,e){var t,a=new Map,n=0,o=_createForOfIteratorHelper(e||[]);try{for(o.s();!(t=o.n()).done;){var i=t.value;a.set(i,n),n+=1}}catch(e){o.e(e)}finally{o.f()}a.set(r,n),n+=1;var l=null;return function(e){if(e){for(var t=!1,n=null;!t;){if(null===(n=w(e)||null)||!a.has(n))return;(t="hint"!==r.popover&&"auto"!==n.popover?t:!0)||(e=n.parentElement)}var o=null!=(o=a.get(n))?o:null;(null===l||a.get(l)<o)&&(l=n)}}(r.parentElement||g(r)),l}function W(e){if(e.shadowRoot&&!0!==e.shadowRoot.delegatesFocus)return null;var t=e,n=(t=t.shadowRoot?t.shadowRoot:t).querySelector("[autofocus]");if(n)return n;var o,r=_createForOfIteratorHelper(t.querySelectorAll("slot"));try{for(r.s();!(o=r.n()).done;){var a,i=_createForOfIteratorHelper(o.value.assignedElements({flatten:!0}));try{for(i.s();!(a=i.n()).done;){var l=a.value;if(l.hasAttribute("autofocus"))return l;if(n=l.querySelector("[autofocus]"))return n}}catch(e){i.e(e)}finally{i.f()}}}catch(e){r.e(e)}finally{r.f()}for(var u,c=e.ownerDocument.createTreeWalker(t,NodeFilter.SHOW_ELEMENT),p=c.currentNode;p;){if(!((u=p).hidden||u instanceof s||(u instanceof HTMLButtonElement||u instanceof HTMLInputElement||u instanceof HTMLSelectElement||u instanceof HTMLTextAreaElement||u instanceof HTMLOptGroupElement||u instanceof HTMLOptionElement||u instanceof HTMLFieldSetElement)&&u.disabled||u instanceof HTMLInputElement&&"hidden"===u.type||u instanceof HTMLAnchorElement&&""===u.href)&&"number"==typeof u.tabIndex&&-1!==u.tabIndex)return p;p=c.nextNode()}}var _=new WeakMap;function r(e){if(m(e,!1)){var t=e.ownerDocument;if(e.dispatchEvent(new l("beforetoggle",{cancelable:!0,oldState:"closed",newState:"open"}))&&m(e,!1)){var n=!1,o=e.popover,r=null,a=S(e,p.get(t)||new Set),i=S(e,f.get(t)||new Set);if("auto"===o&&(T(f.get(t)||new Set,n,!0),A(a||t,n,!0),r="auto"),"hint"===o&&(r=i?(A(i,n,!0),"hint"):(T(f.get(t)||new Set,n,!0),a?(A(a,n,!0),"auto"):"hint")),"auto"===o||"hint"===o){if(o!==e.popover||!m(e,!1))return;b(t)||(n=!0),"auto"===r?(p.has(t)||p.set(t,new Set),p.get(t).add(e)):"hint"===r&&(f.has(t)||f.set(t,new Set),f.get(t).add(e))}_.delete(e);i=t.activeElement;e.classList.add(":popover-open"),d.set(e,"showing"),c.has(t)||c.set(t,new Set),c.get(t).add(e),L(v.get(e),!0),null!=(a=W(a=e))&&a.focus(),n&&i&&"auto"===e.popover&&_.set(e,i),u(e,"closed","open")}}}function E(e,t,n){var o,r,a,t=1<arguments.length&&void 0!==t&&t,n=2<arguments.length&&void 0!==n&&n;m(e,!0)&&(o=e.ownerDocument,["auto","hint"].includes(e.popover)&&(A(e,t,n),!m(e,!0))||(r=(a=p.get(o)||new Set).has(e)&&y(a)===e,L(v.get(e),!1),v.delete(e),n&&(e.dispatchEvent(new l("beforetoggle",{oldState:"open",newState:"closed"})),r&&y(a)!==e&&A(e,t,n),!m(e,!0)))||(null!=(r=c.get(o))&&r.delete(e),a.delete(e),null!=(r=f.get(o))&&r.delete(e),e.classList.remove(":popover-open"),d.set(e,"hidden"),n&&u(e,"open","closed"),(a=_.get(e))&&(_.delete(e),t)&&a.focus()))}function T(e,t,n){for(var o=1<arguments.length&&void 0!==t&&t,r=2<arguments.length&&void 0!==n&&n,a=i(e);a;)E(a,o,r),a=i(e)}function a(e,t,n,o){for(var r=!1,a=!1;r||!a;){var i,a=!0,l=null,u=!1,c=_createForOfIteratorHelper(t);try{for(c.s();!(i=c.n()).done;){var p=i.value;if(p===e)u=!0;else if(u){l=p;break}}}catch(e){c.e(e)}finally{c.f()}if(!l)return;for(;"showing"===h(l)&&t.size;)E(y(t),n,o);(r=t.has(e)&&y(t)!==e?!0:r)&&(o=!1)}}function A(e,t,n){var o,r=e.ownerDocument||e;if(e instanceof Document)return function(e,t,n){for(var o=1<arguments.length&&void 0!==t&&t,r=2<arguments.length&&void 0!==n&&n,a=b(e);a;)E(a,o,r),a=b(e)}(r,t,n);null!=(o=f.get(r))&&o.has(e)?a(e,f.get(r),t,n):(T(f.get(r)||new Set,t,n),null!=(o=p.get(r))&&o.has(e)&&a(e,p.get(r),t,n))}var O=new WeakMap;function e(e){var t,n;e.isTrusted&&(n=e.composedPath()[0])&&b(t=n.ownerDocument||n)&&((n=x(n))&&"pointerdown"===e.type?O.set(t,n):"pointerup"===e.type&&(e=O.get(t)===n,O.delete(t),e)&&A(n||t,!1,!0))}var P=new WeakMap;function L(e,t){var n,t=1<arguments.length&&void 0!==t&&t;e&&(P.has(e)||P.set(e,e.getAttribute("aria-expanded")),(n=e.popoverTargetElement)instanceof HTMLElement&&"auto"===n.popover?e.setAttribute("aria-expanded",String(t)):(n=P.get(e))?e.setAttribute("aria-expanded",n):e.removeAttribute("aria-expanded"))}var z=globalThis.ShadowRoot||function(){},F="popover-polyfill";function t(e,t,n){var o=e[t];Object.defineProperty(e,t,{value:function(e){return o.call(this,n(e))}})}var q=/(^|[^\\]):popover-open\b/g;function B(e){var t="function"==typeof globalThis.CSSLayerBlockRule,e=(null!=(e=null!=e?e:null==(e=window.POPOVER_POLYFILL_OPTIONS)?void 0:e.layerName)?e:F).split(".").map(function(e){return CSS.escape(e)}).join(".");return"\n".concat(t?"@layer ".concat(e," {"):"","\n  :where([popover]) {\n    position: fixed;\n    z-index: 2147483647;\n    inset: 0;\n    padding: 0.25em;\n    width: fit-content;\n    height: fit-content;\n    border-width: initial;\n    border-color: initial;\n    border-image: initial;\n    border-style: solid;\n    background-color: canvas;\n    color: canvastext;\n    overflow: auto;\n    margin: auto;\n  }\n\n  :where([popover]:not(.\\:popover-open)) {\n    display: none;\n  }\n\n  :where(dialog[popover].\\:popover-open) {\n    display: block;\n  }\n\n  :where(dialog[popover][open]) {\n    display: revert;\n  }\n\n  :where([anchor].\\:popover-open) {\n    inset: auto;\n  }\n\n  :where([anchor]:popover-open) {\n    inset: auto;\n  }\n\n  @supports not (background-color: canvas) {\n    :where([popover]) {\n      background-color: white;\n      color: black;\n    }\n  }\n\n  @supports (width: -moz-fit-content) {\n    :where([popover]) {\n      width: -moz-fit-content;\n      height: -moz-fit-content;\n    }\n  }\n\n  @supports not (inset: 0) {\n    :where([popover]) {\n      top: 0;\n      left: 0;\n      right: 0;\n      bottom: 0;\n    }\n  }\n").concat(t?"}":"","\n")}var M,H,K,$,C,I,k=null;function j(e,t){var n,t=B(t);if(null===k)try{(k=new CSSStyleSheet).replaceSync(t)}catch(e){k=!1}!1!==k&&e.adoptedStyleSheets?e.adoptedStyleSheets=[k].concat(_toConsumableArray(e.adoptedStyleSheets)):((n=document.createElement("style")).textContent=t,(e instanceof Document?e.head:e).prepend(n))}function R(e){return e=null!=e&&e.includes(":popover-open")?e.replace(q,"$1.\\:popover-open"):e}function G(e){Object.defineProperties(e.prototype,{popoverTargetElement:{enumerable:!0,configurable:!0,set:function(e){if(null===e)this.removeAttribute("popovertarget"),C.delete(this);else{if(!(e instanceof Element))throw new TypeError("popoverTargetElement must be an element or null");this.setAttribute("popovertarget",""),C.set(this,e)}},get:function(){var e,t;return"button"!==this.localName&&"input"!==this.localName||"input"===this.localName&&"reset"!==this.type&&"image"!==this.type&&"button"!==this.type||this.disabled||this.form&&"submit"===this.type?null:(e=C.get(this))&&e.isConnected?e:e&&!e.isConnected?(C.delete(this),null):(e=g(this),t=this.getAttribute("popovertarget"),(e instanceof Document||e instanceof z)&&t&&e.getElementById(t)||null)}},popoverTargetAction:{enumerable:!0,configurable:!0,get:function(){var e=(this.getAttribute("popovertargetaction")||"").toLowerCase();return"show"===e||"hide"===e?e:"toggle"},set:function(e){this.setAttribute("popovertargetaction",e)}}})}("undefined"==typeof HTMLElement?"undefined":_typeof(HTMLElement))<"u"&&"object"==_typeof(HTMLElement.prototype)&&"popover"in HTMLElement.prototype&&"showPopover"in HTMLElement.prototype||"u"<("undefined"==typeof window?"undefined":_typeof(window))||(H=null==M?void 0:M.layerName,window.ToggleEvent=window.ToggleEvent||l,t(Document.prototype,"querySelector",R),t(Document.prototype,"querySelectorAll",R),t(Element.prototype,"querySelector",R),t(Element.prototype,"querySelectorAll",R),t(Element.prototype,"matches",R),t(Element.prototype,"closest",R),t(DocumentFragment.prototype,"querySelectorAll",R),Object.defineProperties(HTMLElement.prototype,{popover:{enumerable:!0,configurable:!0,get:function(){var e;return this.hasAttribute("popover")?""===(e=(this.getAttribute("popover")||"").toLowerCase())||"auto"==e?"auto":"hint"==e?"hint":"manual":null},set:function(e){null===e?this.removeAttribute("popover"):this.setAttribute("popover",e)}},showPopover:{enumerable:!0,configurable:!0,writable:!0,value:function(){r(this)}},hidePopover:{enumerable:!0,configurable:!0,writable:!0,value:function(){E(this,!0,!0)}},togglePopover:{enumerable:!0,configurable:!0,writable:!0,value:function(){var e=0<arguments.length&&void 0!==arguments[0]?arguments[0]:{};return"boolean"==typeof e&&(e={force:e}),"showing"===d.get(this)&&void 0===e.force||!1===e.force?E(this,!0,!0):void 0!==e.force&&!0!==e.force||r(this),"showing"===d.get(this)}}}),(K=Element.prototype.attachShadow)&&Object.defineProperties(Element.prototype,{attachShadow:{enumerable:!0,configurable:!0,writable:!0,value:function(e){e=K.call(this,e);return j(e,H),e}}}),($=HTMLElement.prototype.attachInternals)&&Object.defineProperties(HTMLElement.prototype,{attachInternals:{enumerable:!0,configurable:!0,writable:!0,value:function(){var e=$.call(this);return e.shadowRoot&&j(e.shadowRoot,H),e}}}),C=new WeakMap,G(HTMLButtonElement),G(HTMLInputElement),M=function(e){var t=e.key,n=e.target;e.defaultPrevented||!n||"Escape"!==t&&"Esc"!==t||A(n.ownerDocument||n,!0,!0)},(I=document).addEventListener("click",function(e){var t,n,o;e.defaultPrevented||(o=(t=e.composedPath())[0])instanceof Element&&(null==o||!o.shadowRoot)&&((o=g(o))instanceof z||o instanceof Document)&&(o=t.find(function(e){var t;return null==(t=e.matches)?void 0:t.call(e,"[popovertargetaction],[popovertarget]")}))&&((o=(t=o).popoverTargetElement)instanceof HTMLElement&&(n=h(o),"show"===t.popoverTargetAction&&"showing"===n||"hide"===t.popoverTargetAction&&"hidden"===n||("showing"===n?E(o,!0,!0):m(o,!1)&&(v.set(o,t),r(o)))),e.preventDefault())}),I.addEventListener("keydown",M),I.addEventListener("pointerdown",e),I.addEventListener("pointerup",e),j(document,H))}();
})();
} catch (e) { try { console.warn("[GitHubSafariFix] polyfill error:", e); } catch (_) {} }
})();
