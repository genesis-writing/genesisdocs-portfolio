---
title: "Manage Plugins"
description: "Install, configure, enable, disable, or uninstall Kap plugins."
---

Plugins extend Kap's functionality beyond its built-in recording and export features. Depending on the plugin, you can customize what happens during a recording, perform additional actions in the editor, or export recordings to external services.

## Access your plugins

1. Open the Kap recording toolbar.
2. Open the ellipsis (…) menu.
3. Select **Preferences…**.
4. Select **Plugins**.

Choose an action based on whether you want to install, temporarily disable, or remove a plugin.

| Task | Where to do it |
|---|---|
| Install a plugin | Turn on its switch in **Discover**. |
| Temporarily disable a recording plugin | Remove its checkmark in the recording toolbar's **Plugins** menu. |
| Uninstall a plugin and remove its configuration | Turn off its switch in **Installed**. |

## Install a plugin

:::note
Before installing a third-party plugin, review its provider, functionality, and any data it may access or share, particularly if the plugin uploads recordings to an external service.
:::

1. Select the **Discover** tab.
2. Find the plugin you want to install.
3. Turn on the switch next to the plugin.



4. Select the **Installed** tab to confirm that Kap installed the plugin.

## View installed plugins

Select the **Installed** tab to view your installed plugins and their version numbers.

<a class="media-link" href="/images/kap/kap-installed-plugins.png"><img src="/images/kap/kap-installed-plugins-inline.webp" alt="Installed plugins with version numbers and activation switches." width="989" height="983" loading="lazy" decoding="async"><span>View full-size screenshot</span></a>

From this tab, you can configure or uninstall plugins.

:::important
Turning off a plugin's switch in the **Installed** tab uninstalls the plugin rather than temporarily disabling it. To temporarily disable a recording plugin, see [Enable or disable a recording plugin](#enable-or-disable-a-recording-plugin).
:::

## Configure a plugin

Some plugins have additional settings that you can customize.

1. From the **Installed** tab, locate the plugin you want to configure.
2. Select the pencil icon next to the plugin, if available.
3. Configure the plugin's settings.



4. Select **Done** to close the configuration window.

Kap saves changes as you adjust the plugin's settings.

Available settings vary by plugin. For additional information about a plugin, select **View plugin on GitHub**, if available.

## Enable or disable a recording plugin

Recording plugins perform actions during the recording process, such as hiding desktop icons or the menu bar clock.

You can temporarily disable a recording plugin without uninstalling it or losing its configuration.

1. Open the Kap recording toolbar.
2. Open the ellipsis (…) menu.
3. Select **Plugins**.
4. Select the plugin to toggle its enabled state.

   <a class="media-link" href="/images/kap/kap-plugin-activation.png"><img src="/images/kap/kap-plugin-activation-inline.webp" alt="Plugins submenu showing Hide Clock disabled and two other plugins enabled." width="740" height="485" loading="lazy" decoding="async"><span>View full-size screenshot</span></a>

A checkmark indicates that the recording plugin is enabled. Removing the checkmark disables the plugin without uninstalling it. The plugin remains listed in the menu, so you can enable it again when needed.

Unlike turning off the installation switch in **Preferences…**, removing the checkmark preserves the plugin's configuration.

:::tip
If a recording plugin causes an error, try disabling it before starting another recording. See [Troubleshoot Kap](/work/kap/docs/troubleshoot/#i-receive-an-error-from-the-hide-clock-plugin).
:::

## Use an export plugin

Some plugins provide additional export destinations, allowing you to send recordings to external applications or services.

1. Open a recording in the Kap editor.
2. Select your export format.
3. Open the export destination menu.
4. Select the destination provided by the plugin.
5. Select **Convert** and follow any additional instructions provided by the plugin.

Available destinations depend on your installed plugins, their configuration, and the selected export format.

If the export destination menu includes **Get Plugins…**, select it to discover additional plugins. Otherwise, open **Preferences…** > **Plugins** > **Discover**.

:::note
Installing an export plugin doesn't guarantee that its associated service is available or compatible with your current setup. Some services may require an account or additional configuration.
:::

## Uninstall a plugin

Uninstall a plugin if you no longer need it.

:::warning
Uninstalling a plugin removes its configuration. Reinstalling the plugin doesn't restore its previous settings; configure it again if needed.
:::

1. Open **Preferences…** from the recording toolbar's ellipsis (…) menu.
2. Select **Plugins** > **Installed**.
3. Turn off the switch next to the plugin you want to uninstall.

To reinstall the plugin, return to the **Discover** tab and install it again, if available.

## Related articles

- [Record Your Screen](/work/kap/docs/record/)
- [Edit and Export a Recording](/work/kap/docs/edit-and-export/)
