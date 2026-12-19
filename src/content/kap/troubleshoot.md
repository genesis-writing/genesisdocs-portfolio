---
title: "Troubleshoot Kap"
description: "Resolve recording, audio, export, and plugin issues."
---

If you're having trouble recording your screen, exporting a recording, or using a plugin, use this guide to identify and resolve common issues.

## Kap can't record my screen

Kap requires permission from macOS to capture your screen.

1. Open the Apple menu and select **System Settings**.
2. Select **Privacy & Security** > **Screen & System Audio Recording**.
3. Confirm that Kap has permission to record your screen.
4. If macOS prompts you, quit and reopen Kap.
5. Try recording again.

For more information, see [Manage Recording Permissions](/work/kap/docs/recording-permissions/#enable-screen-recording-permissions).

## My recording doesn't include audio

If you intended to include microphone audio in your recording, check the following:

- Confirm Kap has microphone access in macOS System Settings. See [Manage Recording Permissions](/work/kap/docs/recording-permissions/#enable-microphone-permissions-optional).
- Enable **Audio recording** in Kap's **General** preferences.
- Choose the correct microphone under **Select input device**.

Record a short clip and preview it in the editor to confirm that your microphone audio was captured.

If you can hear audio in the editor but not in your exported recording, check your export format. GIF and APNG don't support audio. Try **MP4 (H264)**, which retained audible microphone audio in testing.

For more information, see [Record Your Screen](/work/kap/docs/record/#include-microphone-audio-optional) and [Edit and Export a Recording](/work/kap/docs/edit-and-export/#choose-a-file-format).

## I receive an error from the Hide Clock plugin

When starting a recording with the Hide Clock plugin enabled, you may encounter an error referencing the following command:

`defaults read com.apple.systemuiserver menuExtras`



Hide Clock reads the macOS `menuExtras` preference when a recording starts. In the observed error, that preference was missing.

:::note
This error was observed with Hide Clock version 1.1.3 on macOS 27.2.1.
:::

### Workaround

Temporarily disable the Hide Clock plugin:

1. Open the Kap recording toolbar.
2. Open the ellipsis (…) menu.
3. Select **Plugins**.
4. Select **Hide Clock** to remove its checkmark.

   <a class="media-link" href="/images/kap/kap-plugin-activation.png"><img src="/images/kap/kap-plugin-activation-inline.webp" alt="Plugins submenu showing Hide Clock disabled and two other plugins enabled." width="740" height="485" loading="lazy" decoding="async"><span>View full-size screenshot</span></a>

5. Try recording again.

The plugin remains installed but won't run during your next recording.

Disabling Hide Clock let me record without the error in the tested environment. It doesn't resolve the underlying plugin error.

For more information about enabling, disabling, or uninstalling plugins, see [Manage Plugins](/work/kap/docs/plugins/#enable-or-disable-a-recording-plugin).

## My exported GIF appears as still images

When you open an animated GIF in Preview, macOS may display its individual frames instead of playing the animation.

To check whether your GIF plays correctly:

1. Locate the GIF in Finder.
2. Select the file.
3. Press **Space** to open Quick Look.

Your GIF should play in the Quick Look preview.

If the animation plays in Quick Look, you don't need to export the recording again simply because Preview displays individual frames.

For more information, see [Apple's guidance on previewing files with Quick Look](https://support.apple.com/guide/mac-help/preview-a-file-mh14119/mac).

## I can't find my exported recording

If you exported your recording using **Save to Disk**, you can locate it from the completed export.

Open the completed export's menu and select **Show in Finder**.

If you've already closed the editor, open the ellipsis (…) menu from the recording toolbar and select **Export History** to check your recent exports.

Export history may not remain available after restarting Kap. If an export no longer appears in your history, check the folder you selected in the save dialog. If you usually save recordings to the same folder, check Kap's preferred save location.

For more information, see [View export history](/work/kap/docs/edit-and-export/#view-export-history) and [Change the save location](/work/kap/docs/preferences/#change-the-save-location).

## I need to change a recording I've already exported

If the original recording is still open in Kap, select the back arrow from the completed export to return to the editor.

From there, you can adjust your trim selection, change your export settings, and export another version of the recording.

If you've previously saved a copy of the original, you can try reopening it using **File** > **Open Video…**.

:::warning
Don't discard the original recording if you intend to continue editing or exporting it.
:::

For more information, see [Export another version of a recording](/work/kap/docs/edit-and-export/#export-another-version-of-a-recording) and [Save the original recording](/work/kap/docs/edit-and-export/#save-the-original-recording).

## macOS displays a compatibility warning

When opening Kap, macOS may display a notification indicating that a component used by the application won't work in macOS 28.

Recording and exporting worked in the tested environment, but compatibility with macOS 28 hasn't been verified. For the observed warning and what to check before upgrading, see [Install Kap](/work/kap/docs/install/#macos-compatibility).

## Report an issue

If you're still experiencing an issue, search the [Kap GitHub issues](https://github.com/wulkano/Kap/issues) to see whether it has already been reported.

If you can't find an existing issue, include the following information when submitting a new report:

- Kap version
- macOS version
- Mac processor type (Apple silicon or Intel)
- Steps to reproduce the issue
- Expected and actual results
- Relevant error messages, screenshots, and plugin names and versions

Before sharing screenshots or diagnostic information, remove any personal or sensitive information, such as usernames, file paths, or account details.
