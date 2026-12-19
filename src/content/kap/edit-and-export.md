---
title: "Edit and Export a Recording"
description: "Trim a recording, choose export settings, and save or re-export your work."
---

After recording your screen, Kap opens your recording in the editor. From here, you can preview and trim your recording, adjust its export settings, and choose where to save it.

## Preview and trim your recording

You can trim the beginning and end of a recording to remove unwanted content, such as the time spent preparing an application or stopping a recording.

1. Use the playback controls in the editor to preview your recording.
2. Drag the start trim handle to where you want your recording to begin.
3. Drag the end trim handle to where you want your recording to end.
4. Preview the trimmed recording.

<a class="media-link" href="/images/kap/kap-trim-recording.png"><img src="/images/kap/kap-trim-recording-inline.webp" alt="Recording timeline with trim handles and shaded areas outside the selection." width="1252" height="176" loading="lazy" decoding="async"><span>View full-size screenshot</span></a>

Trimming lets you choose which portion of the recording to export without modifying the original. You can continue adjusting the trim handles while the original is open in the editor.

## Configure your export

Before exporting, choose a file format, size, and frame rate based on how you intend to use your recording.

### Choose a file format

Kap supports the following export formats:

| Format | When to use it |
|---|---|
| **GIF** | Short, silent demonstrations. |
| **MP4 (H264)** | General video recordings, including narrated walkthroughs. |
| **WebM** | Web destinations that support WebM. |
| **MP4 (H265)** | Workflows that require H.265 (HEVC) video. |
| **MP4 (AV1)** | Workflows that require AV1 video. |
| **APNG** | Animated PNG images when your destination supports them. |



:::important
GIF and APNG don't support audio. For narration, choose **MP4 (H264)**, which retained microphone audio in testing. GIF and MP4 (H264) were the only formats exported during validation. Audio retention in the other video formats hasn't been tested.
:::

The three MP4 options use the same file extension but different video codecs: H.264, H.265, and AV1. Before exporting, check which formats and codecs are supported by the application or platform where you intend to use your recording.

### Adjust the export size

You can export your recording at its original size, select a preset scale ranging from 10% to 75%, or enter custom dimensions.

Select the size option marked **(Original)** to retain the original size. Kap maintains the original aspect ratio and limits the export dimensions to those of the original recording. Final pixel dimensions can vary slightly depending on the export format.

<img src="/images/kap/kap-export-scale.png" alt="Export scaling menu with 50 percent selected." width="702" height="403" loading="lazy" decoding="async">

:::tip
If you're creating a recording for documentation or a website, consider the readability of text and interface elements before reducing its size.
:::

### Adjust the frame rate

Select the number of frames per second (FPS) for your exported recording.

A lower frame rate can help reduce file size, while a higher frame rate retains more of the motion captured in the original recording.

The available export frame rates depend on the frame rate of the original recording. To change the frame rate used when capturing new recordings, see [Change Recording Preferences](/work/kap/docs/preferences/#change-the-capture-frame-rate).

## Export your recording

1. Confirm your trim selection, file format, export size, and frame rate.
2. Select **Save to Disk** as the export destination.
3. Select **Convert**.
4. Enter a filename, choose a save location, and save the file.
5. Wait for Kap to display **Export completed**.

To locate your saved recording, open the completed export's menu and select **Show in Finder**.

<a class="media-link" href="/images/kap/kap-export-actions.png"><img src="/images/kap/kap-export-actions-inline.webp" alt="Completed export with Copy and Show in Finder options." width="934" height="809" loading="lazy" decoding="async"><span>View full-size screenshot</span></a>

### Use other export destinations

Depending on your selected file format and installed plugins, Kap may offer additional export destinations.

| Destination | Description |
|---|---|
| **Copy to Clipboard** | Copies a file reference to your clipboard. Not all applications or input fields accept file references. |
| **Open With…** | Opens the exported recording in a compatible application. |
| Plugin destinations | Export recordings using services provided by installed and enabled plugins. |

For information about installing and configuring plugins, see [Use an export plugin](/work/kap/docs/plugins/#use-an-export-plugin).

## Export another version of a recording

You can export multiple versions of the same recording without recording your screen again.

1. From the completed export, select the back arrow to return to the editor.
2. Adjust the trim selection or export settings as needed.
3. Select an export destination.
4. Select **Convert**.
5. If you selected **Save to Disk**, enter a filename, choose a save location, and save the file.

For example, you might export an MP4 for a narrated walkthrough and a smaller GIF for a knowledge base article.

## Save the original recording

If you want to continue editing or exporting a recording later, save a copy of the original before closing the editor.

1. Open the **File** menu.
2. Select **Save Original…**.
3. Choose a filename and save location.

To open a previously saved recording, select **File** > **Open Video…** and choose the file.

Kap accepts files with `.mp4`, `.mov`, and `.m4v` extensions. Compatibility may vary depending on how the video was encoded. These commands are confirmed by the interface and source, but saving and reopening the original hasn't been tested. Don't assume reopening restores your previous editing state.

## Discard the original recording

When you close the editor, Kap may prompt you to discard the original recording.

:::warning
Discarding the original recording prevents you from continuing to edit or export that original in Kap. Save a copy of the original before discarding it if you intend to use it again.
:::

<img src="/images/kap/kap-discard-recording.png" alt="Confirmation dialog with Cancel and Discard buttons." width="699" height="552" loading="lazy" decoding="async">

Discarding the original doesn't delete recordings you've already exported and saved to disk.

If you want to change your export settings instead of discarding the original, select the back arrow to return to the editor.

## View export history

You can access your recent exports through Kap's export history.

1. Open the ellipsis (…) menu from the recording toolbar.
2. Select **Export History**.



You can also access your export history by selecting **Window** > **Export History**.

To locate a recording exported to disk, open the completed export's menu and select **Show in Finder**.

:::important
Don't rely on export history to remain available after restarting Kap. Save the recordings you want to retain in an accessible folder.
:::

## Related articles

- [Troubleshoot Kap](/work/kap/docs/troubleshoot/)
