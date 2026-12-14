# World of Whimsy

A cosy, collaborative Minecraft modpack for NeoForge 1.21.1, made by friends. 100% non-commercial.

This repository is published automatically. Do not edit it by hand: changes are overwritten on the
next publish.

## Playing

1. Install [Prism Launcher](https://prismlauncher.org/) and sign in with your Microsoft account.
2. Click **Add Instance**, choose **Import**, and paste this link:

   ```
   https://github.com/darkpit2602/world-of-whimsy/raw/master/World-of-Whimsy.zip
   ```

3. Click **Launch**. The first start downloads every mod, which takes a while. Every start after that
   only downloads what changed, so you are always on the current pack.

The instance asks for 8 GB of memory. To change it: right-click the instance, **Edit**, **Settings**,
**Java**.

## When the pack changes Minecraft or NeoForge version

Updates install themselves, except the NeoForge or Minecraft version, which Prism keeps per instance.
When the group announces a new version, right-click the instance, **Edit**, **Version**, select
NeoForge, click **Change version** and pick the announced one.

## What is in here

`pack/` is a [packwiz](https://packwiz.infra.link/) pack: one small file per mod pointing at its
official download (Modrinth or CurseForge) with a hash, plus configs and KubeJS scripts. No mod jars
are stored here; your launcher downloads each mod from its author's official page. Our own mods
(the Whimsy ones) are attached to this repository's releases.
