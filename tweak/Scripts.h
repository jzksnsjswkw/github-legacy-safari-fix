// JavaScript injected into the page world at document start.

static const char *const kPolyfillJS = R"JS(
(function () {
	var host = location.hostname;
	if (host !== 'github.com' && !host.endsWith('.github.com')) return;

	function define(target, name, value) {
		if (typeof target[name] === 'function') return;
		Object.defineProperty(target, name, { configurable: true, writable: true, value: value });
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
})();
)JS";
