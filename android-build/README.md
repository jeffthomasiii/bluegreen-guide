# Android alpha

The existing PWA remains canonical. The workflow packages its assets, including local Leaflet, without changing GitHub Pages. Native map handoff uses Android geo intents and falls back to a browser; app compatibility and turn-by-turn behavior require device testing. Location is foreground only. Offline map tiles are not bundled.

PR builds produce a debug APK artifact for testing only. Debug signatures are not suitable for stable updates. For public alpha releases, create and securely back up a dedicated signing keystore, then configure repository Actions secrets ANDROID_KEYSTORE_BASE64, ANDROID_KEYSTORE_PASSWORD, ANDROID_KEY_ALIAS and ANDROID_KEY_PASSWORD. Never commit the key. Run Android APK from main with publish enabled after testing. The workflow creates a signed pre-release and checksum at https://github.com/jeffthomasiii/bluegreen-guide/releases .

Test startup online/offline, map and search, location allow/deny, nearby, saved places/trips/settings, Android back, external source links, Google Maps/Waze and other installed handlers, and signed upgrade persistence. Verify launcher icon, splash and system insets on physical devices. Update version code, version name and release tag together before subsequent releases.
