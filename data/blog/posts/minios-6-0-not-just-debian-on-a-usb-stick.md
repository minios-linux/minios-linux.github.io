---
title: 'MiniOS 6.0: not just Debian on a USB stick'
excerpt: >-
  MiniOS 5 images have been downloaded more than 400,000 times—almost as many as
  all previous releases combined. And that’s not counting torrents. With MiniOS
  6, we’re hoping to reach a million downloads. The system requirements can stay
  modest.


  Over the years, MiniOS has become a truly international project: people around
  the world use it, discuss it, and review it in different languages. Brazil’s
  Diolinux showed how to use Linux straight from a USB stick, while the
  English-language channel DistroTube introduced viewers to a portable system
  that preserves changes between boots. Adi Setiawan devoted a nearly half-hour
  review to MiniOS in Indonesian.
author: crims0n
publishedAt: '2026-12-05T20:11:55.194Z'
updatedAt: '2026-12-05T20:11:56.778Z'
tags:
  - minios
  - linux
  - debian
  - release
  - live usb
  - xfce
  - flux
  - slax
  - open source
featuredImage: /assets/img/blog/minios-6-release-poster.jpg
published: true
telegramPostId: 434
telegramDiscussion: 'https://t.me/minios_news/434'
---
MiniOS 5 images have been downloaded more than 400,000 times—almost as many as all previous releases combined. And that’s not counting torrents. With MiniOS 6, we’re hoping to reach a million downloads. The system requirements can stay modest.

Over the years, MiniOS has become a truly international project: people around the world use it, discuss it, and review it in different languages. Brazil’s [Diolinux](https://www.youtube.com/watch?v=tNb5xMj1sJk) showed how to use Linux straight from a USB stick, while the English-language channel [DistroTube](https://www.youtube.com/watch?v=GeXFgJUYoco) introduced viewers to a portable system that preserves changes between boots. [Adi Setiawan](https://www.youtube.com/watch?v=nxmkYCUfx2c) devoted a nearly half-hour review to MiniOS in Indonesian.

The German magazine [LinuxUser](https://www.linux-community.de/ausgaben/linuxuser/2024/08/das-modulare-live-system-minios-im-detail/) took a detailed look at the editions and the system’s modular design. Italy’s [IlSoftware.it](https://www.ilsoftware.it/focus/minios-sistema-operativo-avviabile-da-usb-leggero-e-personalizzabile/) covered booting from USB and building custom images. A reviewer at [FOSS Force](https://fossforce.com/2026/01/minios-ultra-5-1-shrinks-the-iso-not-the-experience/) installed Ultra on two laptops and shared their experience of everyday use, including the shortcomings they encountered.

We’re especially interested in seeing how the system behaves on different hardware. The Spanish-language channel [Computadoras y Sensores](https://www.youtube.com/watch?v=7zi7m-ppFeA) tested MiniOS 5 on two ThinkPads released nine years apart. Meanwhile, [Spec Tech](https://www.youtube.com/watch?v=hJgU-t3k_18) tries web browsing, video playback, and old games on a nearly twenty-year-old Fujitsu running MiniOS Flux.

In community discussions, users explain what they use the system for. One member of the Brazilian Linux community carries a [USB stick with MiniOS and work files](https://www.reddit.com/r/linuxbrasil/comments/1rq6bxl/comment/o9pyg3l/) on their keyring. Wherever there’s a computer, they can get back to work. In the same thread, another user explained that they keep a USB stick handy in case they need to borrow their parents’ laptop: their applications and accounts are already set up. On the [EndeavourOS forum](https://forum.endeavouros.com/t/minios-a-persistent-debian-trixie-installed-to-usb/75170), a MiniOS USB stick has a different job: rescuing files when Windows lets friends or family down.

When we first started building MiniOS on Debian, our goal was simple too. We wanted to build Slax on Debian 10, since the original was still on Debian 9. Xfce editions came later, while the lightweight Flux edition stayed closest to that original idea. It looks a lot like Slax, but runs as a regular user by default, supports multiple languages, and retains most of the features familiar from other MiniOS editions.

We still follow Slax. In November, it [returned with a new release](https://www.slax.org/blog/49064-Slax-2026-11-is-out.html) after a three-year gap, and Tomáš Matějíček’s work proved useful in MiniOS 6. Flux has an updated application menu, and we extended his DynFileFS to support reclaiming unused space in session containers.

Work from PorteuX helped us update the Xfce window manager. We adapted AUFS-NG, developed by the PorteuX team, so modules can be loaded and unloaded without rebooting on supported stock Debian kernels. AUFS-NG is supported in every MiniOS edition.

Modules also help when you need to set up the same system for several people. Nikita Shalaev, an associate professor at RANEPA’s North-West Institute of Management in St. Petersburg, used MiniOS for an elective course on collecting data from the web. At the “Free Software in Higher Education” conference, he explained how he put together an [“instant lab”](https://0x1.tv/20260206C) for his students.

For the classes, he built modules with tools for image processing and working with databases. Adding the necessary software did not require rebuilding the entire system: he could simply share a module file with students through the course page.

Creating these modules is easier in MiniOS 6. MiniOS Store lets you install an application or build it into a module. And once you have the whole system set up, Image Builder can help turn it into your own bootable image.

We’ve also improved the tools for installation and session management. The installer now offers a choice between a modular live system and a traditional installation to disk. The session manager supports encrypted containers, so you can protect the files and settings inside them with a password.

We had hoped to have all these changes ready by August, but the to-do list outlasted the summer. We haven’t covered everything here: you’ll find the details in the [release notes](https://github.com/minios-linux/minios-live/releases/tag/v6.0.0).

We’ll start with four editions based on Debian 13: Standard, Toolbox, Ultra, and Flux. Images will be available on the [MiniOS website](https://minios.dev/#download) and in the [GitHub repository](https://github.com/minios-linux/minios-live/releases). Builds based on other distributions will follow later and will initially be available only to subscribers of the [MiniOS News channel on Telegram](https://t.me/minios_news). Give it a try and tell us what you use MiniOS for. That story about the USB stick on a keyring started as a forum comment, too.
