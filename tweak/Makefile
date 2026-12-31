ARCHS = arm64 arm64e
TARGET = iphone:clang:16.5:15.0
INSTALL_TARGET_PROCESSES = MobileSafari SafariViewService

include $(THEOS)/makefiles/common.mk

TWEAK_NAME = GitHubSafariFix

GitHubSafariFix_FILES = Tweak.xm
GitHubSafariFix_FRAMEWORKS = UIKit WebKit
GitHubSafariFix_CFLAGS = -fobjc-arc

ifeq ($(GITHUBSAFARIFIX_DEBUG),1)
GitHubSafariFix_CFLAGS += -DGHFIX_DEBUG=1
endif

include $(THEOS_MAKE_PATH)/tweak.mk

# arm64e __objc_data auth-rebase fixups.
#
# Newer Apple clang (Xcode 26.4+) enables Objective-C pointer authentication on
# arm64e by default; those signed class pointers become arm64e auth_rebase
# chained fixups in __objc_data. iOS <= 15 dyld/libobjc does not handle them
# correctly and the process crashes or respring-loops on load. The deployment
# target is iOS 15.0, so the fixup is needed here.
#
# First ask the compiler to emit plain rebases when it supports the opt-out.
GITHUBSAFARIFIX_MIN_IOS = 15.0
GITHUBSAFARIFIX_OBJC_PTRAUTH_OPTOUT := $(shell "$(TARGET_CC)" -target arm64e-apple-ios$(GITHUBSAFARIFIX_MIN_IOS) -fno-ptrauth-objc-class-ro -fno-ptrauth-objc-isa -fno-ptrauth-objc-interface-sel -x c -fsyntax-only /dev/null >/dev/null 2>&1 && echo "-fno-ptrauth-objc-class-ro -fno-ptrauth-objc-isa -fno-ptrauth-objc-interface-sel")
ifneq ($(strip $(GITHUBSAFARIFIX_OBJC_PTRAUTH_OPTOUT)),)
ADDITIONAL_CFLAGS += $(GITHUBSAFARIFIX_OBJC_PTRAUTH_OPTOUT)
endif

# Fallback for a toolchain that still emits signed slots: rewrite them to plain
# rebases after staging and re-sign the dylib. Runs in the sub-make after the
# tweak has been copied into the staging directory, so it covers every scheme.
GITHUBSAFARIFIX_ARM64E_FIXUPS = packaging/patch_arm64e_fixups.py

after-$(TWEAK_NAME)-stage::
	@set -e; \
	f="$(THEOS_STAGING_DIR)/Library/MobileSubstrate/DynamicLibraries/$(TWEAK_NAME).dylib"; \
	[ -f "$$f" ] || { echo "GitHubSafariFix: staged dylib not found: $$f" >&2; exit 1; }; \
	status=0; \
	python3 $(GITHUBSAFARIFIX_ARM64E_FIXUPS) --status "$$f" || status=$$?; \
	if [ "$$status" -eq 0 ]; then \
		CODESIGN_ALLOCATE="$(TARGET_CODESIGN_ALLOCATE)" $(TARGET_CODESIGN) -S "$$f"; \
	elif [ "$$status" -ne 3 ]; then \
		exit "$$status"; \
	fi
