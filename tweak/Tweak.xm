#import <UIKit/UIKit.h>
#import <WebKit/WebKit.h>
#import <objc/runtime.h>
#import "Scripts.h"
#import "PoomSmartPolyfills.h"
#import "PopoverPolyfill.h"

static void GHFAddScript(WKUserContentController *controller, const char *source) {
	WKUserScript *script = [[WKUserScript alloc] initWithSource:@(source)
	                                              injectionTime:WKUserScriptInjectionTimeAtDocumentStart
	                                           forMainFrameOnly:YES];
	[controller addUserScript:script];
}

// Set on every content controller this tweak has installed into
static char kInstalledKey;

static void GHFAddScripts(WKUserContentController *controller) {
	GHFAddScript(controller, kPolyfillJS);
	for (const char *source : kVendorScripts) GHFAddScript(controller, source);
	GHFAddScript(controller, kPopoverJS);
}

static void GHFInstall(WKUserContentController *controller) {
	if (!controller || objc_getAssociatedObject(controller, &kInstalledKey)) return;
	objc_setAssociatedObject(controller, &kInstalledKey, @YES, OBJC_ASSOCIATION_RETAIN_NONATOMIC);
	GHFAddScripts(controller);
}

%hook WKWebView

- (instancetype)initWithFrame:(CGRect)frame configuration:(WKWebViewConfiguration *)configuration {
	GHFInstall(configuration.userContentController);
	return %orig;
}

- (instancetype)initWithCoder:(NSCoder *)coder {
	WKWebView *webView = %orig;
	GHFInstall(webView.configuration.userContentController);
	return webView;
}

%end

// Safari or an extension may clear the controller; put the scripts back
%hook WKUserContentController

- (void)removeAllUserScripts {
	%orig;
	if (objc_getAssociatedObject(self, &kInstalledKey)) GHFAddScripts(self);
}

%end
