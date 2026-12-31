#import <UIKit/UIKit.h>
#import <WebKit/WebKit.h>
#import <objc/runtime.h>
#import "Scripts.h"
#import "PoomSmartPolyfills.h"
#import "PopoverPolyfill.h"

#ifdef GHFIX_DEBUG
// Inside Safari's container: <container>/tmp/GitHubSafariFix.log
static void GHFLog(NSString *line) {
	NSString *path = [NSTemporaryDirectory() stringByAppendingPathComponent:@"GitHubSafariFix.log"];
	NSString *entry = [NSString stringWithFormat:@"%@ %@\n", [NSDate date], line];
	NSFileHandle *file = [NSFileHandle fileHandleForWritingAtPath:path];
	if (!file) {
		[entry writeToFile:path atomically:YES encoding:NSUTF8StringEncoding error:nil];
		return;
	}
	[file seekToEndOfFile];
	[file writeData:[entry dataUsingEncoding:NSUTF8StringEncoding]];
	[file closeFile];
}

@interface GHFLogHandler : NSObject <WKScriptMessageHandler>
@end

@implementation GHFLogHandler
- (void)userContentController:(WKUserContentController *)controller didReceiveScriptMessage:(WKScriptMessage *)message {
	NSString *host = message.frameInfo.securityOrigin.host;
	if (![host isEqualToString:@"github.com"] && ![host hasSuffix:@".github.com"]) return;
	if ([message.body isKindOfClass:[NSString class]]) GHFLog(message.body);
}
@end
#endif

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
#ifdef GHFIX_DEBUG
	GHFAddScript(controller, kLoggerJS);
#endif
}

#ifdef GHFIX_DEBUG
static void GHFAddLogHandler(WKUserContentController *controller) {
	[controller addScriptMessageHandler:[GHFLogHandler new] name:@"qnghfix"];
}
#endif

static void GHFInstall(WKUserContentController *controller) {
	if (!controller || objc_getAssociatedObject(controller, &kInstalledKey)) return;
	objc_setAssociatedObject(controller, &kInstalledKey, @YES, OBJC_ASSOCIATION_RETAIN_NONATOMIC);

#ifdef GHFIX_DEBUG
	GHFAddLogHandler(controller);
	GHFLog(@"[native] scripts added to a web view");
#endif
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

// Logos registers a hook even inside #ifdef, so only the body may be conditional
- (void)removeAllScriptMessageHandlers {
	%orig;
#ifdef GHFIX_DEBUG
	if (objc_getAssociatedObject(self, &kInstalledKey)) GHFAddLogHandler(self);
#endif
}

%end
