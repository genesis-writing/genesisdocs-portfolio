---
title: "Record Your Screen"
description: "Choose a capture area, include microphone audio, and control your recording."
---

With Kap, you can record an application window, a custom area of your screen, or your entire display. You can also adjust the dimensions of your capture area and include microphone audio in your recording.

## Before you begin

- Install Kap in your **Applications** folder. See [Install Kap](/work/kap/docs/install/).
- Grant Kap permission to record your screen. See [Manage Recording Permissions](/work/kap/docs/recording-permissions/#enable-screen-recording-permissions).

## Access the recording toolbar

Open Kap from your **Applications** folder. If Kap is already running, select the Kap icon in the menu bar to display the recording toolbar.

You can also access the toolbar using the **Toggle Kap** keyboard shortcut configured in your preferences. See [Change Recording Preferences](/work/kap/docs/preferences/#manage-keyboard-shortcuts).

## Choose what to record

Choose a capture mode based on the content you want to record. Window recording was tested; the custom area and full-screen controls were confirmed in the interface and source, but separate recordings in those modes haven't been tested.

| Capture mode | When to use it |
|---|---|
| Window | Demonstrate a workflow within a specific application window. |
| Custom area | Capture a specific part of your screen, such as a menu, dialog, or section of an application. |
| Full screen | Demonstrate a workflow that spans multiple applications or requires your entire display. |

### Record an application window

1. Open the application window you want to record.
2. Select the window picker from the recording toolbar.
3. Choose the window you want to record.

Kap brings the selected window to the foreground and displays a capture boundary around it.

<a class="media-link" href="/images/kap/kap-window-capture.png"><img src="/images/kap/kap-window-capture-inline.webp" alt="Kap window picker with TextEdit selected and a capture boundary around the window." width="1233" height="1411" loading="lazy" decoding="async"><span>View full-size screenshot</span></a>

:::note
Kap records the area of your screen within the capture boundary. If another window overlaps this area during recording, its contents may also appear in your recording.
:::

### Record a custom area

1. Select the custom area control from the recording toolbar.
2. Drag across your screen to define the area you want to record.
3. Drag the capture boundary to reposition it, or use the resize handles to adjust its dimensions.

<a class="media-link" href="/images/kap/kap-custom-area.png"><img src="/images/kap/kap-custom-area-inline.webp" alt="Custom capture area with resize handles and dimension controls." width="1252" height="1289" loading="lazy" decoding="async"><span>View full-size screenshot</span></a>

### Record an entire display

Select the full-screen control from the recording toolbar.

<img src="/images/kap/kap-full-screen-toolbar.png" alt="Kap capture toolbar with full-screen capture selected." width="999" height="180" loading="lazy" decoding="async">

Kap sets the capture area to the entire active display.

If you're using multiple displays, full-screen capture applies to the active display rather than all connected displays.

## Adjust the capture area

When configuring a custom capture area, you can use the following controls to adjust its size and proportions:

| Control | Description |
|---|---|
| Aspect ratio | Select a preset ratio, such as 16:9 for widescreen recordings or 1:1 for square recordings. |
| Width and height | Enter specific dimensions for the capture area. |
| link control | Lock or unlock the aspect ratio when adjusting the width or height. |
| swap control | Swap the width and height of the capture area to switch between landscape and portrait proportions. |



:::tip
If you're recording content for a presentation, tutorial, or social media post, consider the dimensions required by your intended destination before you start recording.
:::

The capture area dimensions may differ from the exported recording's pixel dimensions, depending on your display's scaling settings.

## Include microphone audio (optional)

If you're recording a tutorial or walkthrough, you can include narration using your Mac's built-in microphone or another available audio input device.

Before enabling audio recording, grant Kap microphone access. See [Manage Recording Permissions](/work/kap/docs/recording-permissions/#enable-microphone-permissions-optional).

1. Open the ellipsis (…) menu from the recording toolbar.
2. Select **Preferences…**.
3. In **General**, enable **Audio recording**.
4. From **Select input device**, select the microphone you want to use.

   Select **System Default** to use your Mac's default audio input device.



:::note
Available input devices depend on your Mac and connected devices. Selecting an audio input device doesn't automatically capture audio playing from applications on your Mac. Direct system audio capture hasn't been verified.
:::

To record your screen without microphone audio, disable **Audio recording**.

For recordings with narration, choose **MP4 (H264)**. Microphone capture, playback in the editor, and audio in the saved H.264 MP4 were tested. See [Choose a file format](/work/kap/docs/edit-and-export/#choose-a-file-format) for more information.

## Start your recording

:::tip
Before starting a recording, close unrelated windows and consider enabling Do Not Disturb to prevent notifications from appearing in your recording.
:::

1. Confirm that the capture boundary includes everything you want to record.
2. Select the record button from the recording toolbar.
3. Perform the actions you want to capture.

While recording, Kap displays a recording indicator in the menu bar.

### Pause and resume a recording

If you need to take a break without ending your recording:

1. Right-click Kap's recording icon in the menu bar.
2. Select **Pause**.

   <img src="/images/kap/kap-recording-menu.png" alt="Recording menu with Pause and Stop options." width="315" height="325" loading="lazy" decoding="async">

To continue recording, right-click the Kap icon again and select **Resume**.

The Pause and Resume commands are confirmed by the Kap 3.6.0 source; the full pause-and-resume workflow hasn't been tested.

### Stop a recording

When you're finished, select Kap's stop icon in the menu bar.

<img src="/images/kap/kap-recording-stop.png" alt="Kap stop recording icon beside the macOS screen recording indicator." width="383" height="89" loading="lazy" decoding="async">

:::note
Depending on your macOS version and recording permissions, macOS may also display screen capture and microphone privacy indicators. These are separate from Kap's recording controls.
:::

Kap opens your recording in the editor, where you can preview it before making any changes or exporting it.

## Related articles

- [Edit and Export a Recording](/work/kap/docs/edit-and-export/)
- [Troubleshoot Kap](/work/kap/docs/troubleshoot/)
