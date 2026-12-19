---
title: "Install Kap"
description: "Choose the download for your Mac and install Kap."
---

Kap offers separate downloads for Macs with Apple silicon and Intel processors. Choose the download that corresponds to your Mac.

## Before you begin

If you're unsure which processor your Mac uses, open the Apple menu and select **About This Mac**.

- **Chip:** Your Mac uses Apple silicon.
- **Processor:** If About This Mac lists an Intel processor, choose the Intel download.

For more information, see [how to identify whether your Mac uses Apple silicon](https://support.apple.com/en-ca/116943).

## Download Kap

1. Go to the [Kap website](https://getkap.co/).
2. Select **GET KAP**.
3. Select the download option that corresponds to your Mac:

   - **Download for Apple (M1):** For Macs with Apple silicon.
   - **Download for Apple (Intel):** For Macs with Intel processors.

To download a specific version, such as Kap 3.6.0, visit the [Kap releases page](https://github.com/wulkano/Kap/releases) on GitHub.

## Install and open Kap

1. Open the downloaded `.dmg` file.
2. Drag Kap into the **Applications** folder.
3. Eject the mounted disk image.
4. Open Kap from your **Applications** folder.

The Kap icon appears in your menu bar. Select this icon to access the recording toolbar.

## macOS compatibility

When opening Kap, macOS may display a notification indicating that a component used by the application won't work in macOS 28.

I encountered this notification while testing Kap 3.6.0 on macOS 27.2.1 on an Apple silicon Mac. Recording and exporting worked in that environment, but I haven't verified compatibility with macOS 28 or tested installation on an Intel Mac.

If you encounter this notification:

- Check the [Kap releases page](https://github.com/wulkano/Kap/releases) for updates.
- Search the [Kap GitHub issues](https://github.com/wulkano/Kap/issues) for reported compatibility issues.

If Kap is essential to your workflow, confirm its compatibility before upgrading macOS.

## What's next?

Before you can start recording, you need to grant Kap permission to capture your screen.

See [Manage Recording Permissions](/work/kap/docs/recording-permissions/).
