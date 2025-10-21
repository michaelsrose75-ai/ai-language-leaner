# Android permissions and emulator/device setup

This project uses microphone input (`react-native-voice`) and network calls (OpenAI). On Android you must declare and request runtime permissions for audio recording, and ensure your emulator or device provides a working microphone.

1) AndroidManifest permissions

Add these lines to `android/app/src/main/AndroidManifest.xml` (inside the `<manifest>` tag and above the `<application>` tag):

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.RECORD_AUDIO" />
```

Example (diff):

```diff
--- a/android/app/src/main/AndroidManifest.xml
+++ b/android/app/src/main/AndroidManifest.xml
@@
 <manifest xmlns:android="http://schemas.android.com/apk/res/android"
-    package="com.example">
+    package="com.example">
+    <!-- network + microphone -->
+    <uses-permission android:name="android.permission.INTERNET" />
+    <uses-permission android:name="android.permission.RECORD_AUDIO" />
@@
 </manifest>
```

2) Request runtime permission in JavaScript

Android requires runtime permission for audio. You can request it using React Native's `PermissionsAndroid` API or using `react-native-permissions`.

Minimal example using `PermissionsAndroid`:

```javascript
import { PermissionsAndroid, Platform } from 'react-native';

async function requestMicrophonePermission() {
  if (Platform.OS !== 'android') return true;

  const granted = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
    {
      title: 'Microphone Permission',
      message: 'This app needs access to your microphone to check spoken answers.',
      buttonPositive: 'OK',
    }
  );

  return granted === PermissionsAndroid.RESULTS.GRANTED;
}

// call requestMicrophonePermission() before starting Voice.start()
```

If you prefer a cross-platform library that handles iOS and Android nuances, use `react-native-permissions`:

https://github.com/zoontek/react-native-permissions

3) Emulator notes and adb

- Android emulators sometimes do not forward host microphone input. If your emulator does not capture audio, test on a device or try different emulator settings.
- To grant permission via adb (useful for debugging), run:

```bash
# replace <package> with your app package (check AndroidManifest or app.json)
adb shell pm grant <package> android.permission.RECORD_AUDIO
```

4) Package name / finding app package

You can find your Android applicationId / package in `android/app/build.gradle` (`applicationId`) or in `android/app/src/main/AndroidManifest.xml` (`package` attribute).

5) Testing tips

- On a physical device: ensure microphone access is granted in Settings -> Apps -> <your app> -> Permissions.
- On emulator: check the emulator's Microphone settings and ADB logs for `RECORD_AUDIO` permission denials.

6) Security and privacy

- Only request the microphone permission when needed and explain why to the user.
- Do not record or upload audio without explicit consent. For this app, we only use speech-to-text to capture a user's spoken answer; consider an explicit confirmation step before sending any audio to external services.

7) Further reading

- Android permissions docs: https://developer.android.com/guide/topics/permissions/overview
- React Native `PermissionsAndroid`: https://reactnative.dev/docs/permissionsandroid
