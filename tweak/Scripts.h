// JavaScript injected into the page world at document start.

static const char *const kPolyfillJS = R"JS(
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
)JS";

#ifdef GHFIX_DEBUG
// Forwards page errors to the tweak, which appends them to a log file.
static const char *const kLoggerJS = R"JS(
(function () {
	var host = location.hostname;
	if (host !== 'github.com' && !host.endsWith('.github.com')) return;

	var handler = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.qnghfix;
	if (!handler) return;

	var count = 0;
	function text(value) {
		try {
			if (value instanceof Error) return value.name + ': ' + value.message + '\n' + value.stack;
			if (typeof value === 'object' && value !== null) return JSON.stringify(value);
			return String(value);
		} catch (e) {
			return '<unprintable>';
		}
	}
	function send(tag, message) {
		if (count++ >= 300) return;
		try { handler.postMessage('[' + tag + '] ' + String(message).slice(0, 4000)); } catch (e) {}
	}

	send('start', location.href + ' | polyfilled: ' + (window.__qnghfixAdded || []).join(',') + ' | ' + navigator.userAgent);

	window.addEventListener('error', function (e) {
		if (e.target && e.target !== window) {
			send('resource', e.target.src || e.target.href || e.target.tagName);
		} else {
			send('error', e.message + ' @ ' + e.filename + ':' + e.lineno + ':' + e.colno + '\n' + text(e.error));
		}
	}, true);

	window.addEventListener('unhandledrejection', function (e) {
		send('rejection', text(e.reason));
	});

	var consoleError = console.error;
	console.error = function () {
		send('console', Array.prototype.map.call(arguments, text).join(' '));
		return consoleError.apply(this, arguments);
	};

	// GitHub posts the errors it catches itself to .../_private/browser/errors
	function report(url, body) {
		if (String(url).indexOf('browser/errors') !== -1) send('github-report', text(body));
	}
	var originalFetch = window.fetch;
	window.fetch = function (input, init) {
		report(input && input.url || input, init && init.body);
		return originalFetch.apply(this, arguments);
	};
	var originalBeacon = navigator.sendBeacon;
	if (originalBeacon) {
		navigator.sendBeacon = function (url, data) {
			report(url, data);
			return originalBeacon.apply(this, arguments);
		};
	}

	// Note when the error screen shows up, so the lines before it can be matched
	var observer = new MutationObserver(function () {
		if (document.body && document.body.textContent.indexOf('Looks like something went wrong') !== -1) {
			send('error-screen', location.href);
			observer.disconnect();
		}
	});
	observer.observe(document, { childList: true, subtree: true });
})();
)JS";
#endif
