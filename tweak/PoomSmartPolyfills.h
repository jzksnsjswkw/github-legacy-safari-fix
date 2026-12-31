// Polyfills copied from https://github.com/PoomSmart/Polyfills, each limited to github.com here.
//
// MIT License
//
// Copyright (c) 2025 - 2026 PoomSmart
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

// scripts/17.4/groupBy.js
static const char *const kGroupByJS = R"JS(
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
)JS";

// scripts/17.4/AbortSignal.any.js
static const char *const kAbortSignalAnyJS = R"JS(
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
)JS";

// scripts/17.0/Set.methods.js
static const char *const kSetMethodsJS = R"JS(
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
)JS";

// scripts/18.2/Promise.try.js
static const char *const kPromiseTryJS = R"JS(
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
)JS";

// scripts/18.4/Iterator.helpers.js
static const char *const kIteratorHelpersJS = R"JS(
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
)JS";

static const char *const kVendorScripts[] = { kGroupByJS, kAbortSignalAnyJS, kSetMethodsJS, kPromiseTryJS, kIteratorHelpersJS };
