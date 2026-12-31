PIXELS AND PLATES – STARTER PWA PROJECT

WHAT IS INCLUDED
- index.html: mobile-friendly booking demo
- manifest.webmanifest: installable app metadata
- sw.js: basic offline caching
- icons/: app icons

IMPORTANT LIMITATIONS
This is a prototype, not a production booking platform.
Bookings are stored only in the browser's local storage on the device used.
There is no real OTP, shared live availability, admin authentication, online payment,
server database, or push notification. Do not use it to accept real customer bookings
until a secure backend and payment/identity integrations are added.

HOW TO GET AN ANDROID APK USING ONLY AN IPHONE
You cannot compile an Android APK directly on an iPhone. Use a cloud build service.

1. Extract this ZIP in the Files app.
2. Create a GitHub account at https://github.com if you do not have one.
3. In Safari, create a new public repository, for example pixels-and-plates.
4. Upload the contents of this folder (index.html, manifest.webmanifest, sw.js, icons folder)
   to the repository root.
5. In the repository, open Settings > Pages. Under Build and deployment choose
   Deploy from a branch, select main and /(root), then Save.
6. Wait for GitHub Pages to publish. Your site URL will look like:
   https://YOUR-USERNAME.github.io/pixels-and-plates/
7. Open https://www.pwabuilder.com/ in Safari and paste your published URL.
8. Choose Package for Stores / Android. Follow the current Android packaging flow
   and download the generated package. PWABuilder's available options and signing
   requirements can change; follow its current prompts.
9. If the downloaded file is an AAB rather than APK, use the Android publishing/
   build route offered by PWABuilder or an Android cloud build service to obtain an APK.
10. Install the APK on an Android device for testing. Android may ask you to allow
    installation from that browser/files app.

EASIER IPHONE OPTION
After GitHub Pages is live, open the URL in Safari, tap Share, then Add to Home Screen.
This installs it as a web app on your iPhone; it is not an APK.

NEXT PRODUCTION STEP
Move booking records to a shared backend (e.g. Supabase), implement OTP login,
server-side slot locking, protected admin access and a payment gateway before launch.
