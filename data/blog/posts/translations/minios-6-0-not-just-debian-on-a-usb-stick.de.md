---
title: 'MiniOS 6.0: mehr als nur Debian auf einem USB-Stick'
excerpt: >-
  Die Images von MiniOS 5 wurden mehr als 400.000-mal heruntergeladen – fast so
  oft wie alle früheren Versionen zusammen. Torrents sind dabei noch nicht
  mitgezählt. Mit MiniOS 6 hoffen wir, die Marke von einer Million Downloads zu
  erreichen. Die Systemanforderungen bleiben trotzdem bescheiden.


  Im Laufe der Jahre ist MiniOS zu einem echten internationalen Projekt
  geworden: Menschen auf der ganzen Welt nutzen, diskutieren und rezensieren das
  System in verschiedenen Sprachen. Das brasilianische Projekt Diolinux zeigte,
  wie sich Linux direkt von einem USB-Stick nutzen lässt. Der englischsprachige
  Kanal DistroTube stellte ein portables System vor, das Änderungen über
  Neustarts hinweg speichert. Adi Setiawan widmete MiniOS eine fast halbstündige
  Rezension auf Indonesisch.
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
---
Die Images von MiniOS 5 wurden mehr als 400.000-mal heruntergeladen – fast so oft wie alle früheren Versionen zusammen. Torrents sind dabei noch nicht mitgezählt. Mit MiniOS 6 hoffen wir, die Marke von einer Million Downloads zu erreichen. Die Systemanforderungen bleiben trotzdem bescheiden.

Im Laufe der Jahre ist MiniOS zu einem echten internationalen Projekt geworden: Menschen auf der ganzen Welt nutzen, diskutieren und rezensieren das System in verschiedenen Sprachen. Das brasilianische Projekt [Diolinux](https://www.youtube.com/watch?v=tNb5xMj1sJk) zeigte, wie sich Linux direkt von einem USB-Stick nutzen lässt. Der englischsprachige Kanal [DistroTube](https://www.youtube.com/watch?v=GeXFgJUYoco) stellte ein portables System vor, das Änderungen über Neustarts hinweg speichert. [Adi Setiawan](https://www.youtube.com/watch?v=nxmkYCUfx2c) widmete MiniOS eine fast halbstündige Rezension auf Indonesisch.

Das deutsche Magazin [LinuxUser](https://www.linux-community.de/ausgaben/linuxuser/2024/08/das-modulare-live-system-minios-im-detail/) nahm die Editionen und den modularen Aufbau des Systems genau unter die Lupe. Das italienische Portal [IlSoftware.it](https://www.ilsoftware.it/focus/minios-sistema-operativo-avviabile-da-usb-leggero-e-personalizzabile/) berichtete über den Start vom USB-Stick und das Erstellen eigener Images. Ein Redakteur von [FOSS Force](https://fossforce.com/2026/01/minios-ultra-5-1-shrinks-the-iso-not-the-experience/) installierte Ultra auf zwei Laptops und schilderte seine Erfahrungen im Alltag – einschließlich der dabei festgestellten Schwächen.

Besonders interessiert uns, wie sich das System auf unterschiedlicher Hardware schlägt. Der spanischsprachige Kanal [Computadoras y Sensores](https://www.youtube.com/watch?v=7zi7m-ppFeA) testete MiniOS 5 auf zwei ThinkPads, die neun Jahre auseinanderliegen. [Spec Tech](https://www.youtube.com/watch?v=hJgU-t3k_18) wiederum probiert auf einem fast zwanzig Jahre alten Fujitsu mit MiniOS Flux das Surfen im Web, die Videowiedergabe und alte Spiele aus.

In Community-Diskussionen erzählen Nutzer, wofür sie das System einsetzen. Ein Mitglied der brasilianischen Linux-Community trägt einen [USB-Stick mit MiniOS und Arbeitsdateien](https://www.reddit.com/r/linuxbrasil/comments/1rq6bxl/comment/o9pyg3l/) am Schlüsselbund. So kann die Arbeit an jedem Computer weitergehen. Im selben Thread berichtet ein anderer Nutzer, dass er einen USB-Stick bereithält, falls er den Laptop seiner Eltern ausleihen muss: Anwendungen und Konten sind bereits eingerichtet. Im [EndeavourOS-Forum](https://forum.endeavouros.com/t/minios-a-persistent-debian-trixie-installed-to-usb/75170) erfüllt ein MiniOS-USB-Stick einen anderen Zweck: Er hilft dabei, Dateien zu retten, wenn Windows Freunde oder Familie im Stich lässt.

Als wir anfingen, MiniOS auf Debian aufzubauen, war unser Ziel ebenfalls ganz einfach. Wir wollten Slax auf Debian 10 aufbauen, denn das Original basierte noch auf Debian 9. Später kamen die Xfce-Editionen hinzu. Die schlanke Flux-Edition blieb der ursprünglichen Idee am nächsten. Sie sieht Slax sehr ähnlich, läuft standardmäßig aber als normaler Benutzer, unterstützt mehrere Sprachen und behält die meisten Funktionen bei, die man von anderen MiniOS-Editionen kennt.

Wir verfolgen die Entwicklung von Slax weiterhin. Im November [erschien nach drei Jahren eine neue Version](https://www.slax.org/blog/49064-Slax-2026-11-is-out.html). Die Arbeit von Tomáš Matějíček kam auch MiniOS 6 zugute. Flux hat ein aktualisiertes Anwendungsmenü, und wir haben sein DynFileFS erweitert, damit sich ungenutzter Speicherplatz in Sitzungskontainern zurückgewinnen lässt.

Die Arbeit an PorteuX hat uns bei der Aktualisierung des Xfce-Fenstermanagers geholfen. Wir haben AUFS-NG, entwickelt vom PorteuX-Team, so angepasst, dass sich Module mit unterstützten unveränderten Debian-Kernels ohne Neustart laden und entladen lassen. AUFS-NG wird in allen MiniOS-Editionen unterstützt.

Module sind auch hilfreich, wenn dasselbe System für mehrere Personen eingerichtet werden soll. Nikita Shalaev, außerordentlicher Professor am Nordwestlichen Institut für Management der RANEPA in Sankt Petersburg, setzte MiniOS in einem Wahlfach zum Sammeln von Daten aus dem Web ein. Auf der Konferenz „Free Software in Higher Education“ erklärte er, wie er für seine Studierenden ein [„Sofortlabor“](https://0x1.tv/20260206C) zusammengestellt hat.

Für den Unterricht erstellte er Module mit Werkzeugen zur Bildverarbeitung und Datenbankarbeit. Um die benötigte Software bereitzustellen, musste er nicht das gesamte System neu aufbauen: Es genügte, den Studierenden die Moduldatei über die Kursseite zur Verfügung zu stellen.

Mit MiniOS 6 lassen sich solche Module einfacher erstellen. Im MiniOS Store können Sie Anwendungen installieren oder in ein Modul integrieren. Und wenn das System vollständig eingerichtet ist, hilft der Image Builder dabei, daraus ein eigenes bootfähiges Image zu erstellen.

Auch die Werkzeuge für die Installation und Sitzungsverwaltung haben wir verbessert. Das Installationsprogramm bietet jetzt die Wahl zwischen einem modularen Live-System und einer herkömmlichen Installation auf einem Datenträger. Die Sitzungsverwaltung unterstützt verschlüsselte Container. So können Sie die darin gespeicherten Dateien und Einstellungen mit einem Passwort schützen.

Wir hatten gehofft, all diese Änderungen bis August fertigzustellen, doch die Aufgabenliste reichte über den Sommer hinaus. Hier konnten wir nicht alles behandeln – die Einzelheiten finden Sie in den [Versionshinweisen](https://github.com/minios-linux/minios-live/releases/tag/v6.0.0).

Zum Start gibt es vier Editionen auf Basis von Debian 13: Standard, Toolbox, Ultra und Flux. Die Images stehen auf der [MiniOS-Website](https://minios.dev/#download) und im [GitHub-Repository](https://github.com/minios-linux/minios-live/releases) bereit. Builds auf Basis anderer Distributionen folgen später und sind zunächst nur für Abonnenten des [MiniOS-News-Kanals auf Telegram](https://t.me/minios_news) verfügbar. Probieren Sie MiniOS aus und erzählen Sie uns, wofür Sie es nutzen. Die Geschichte mit dem USB-Stick am Schlüsselbund begann schließlich auch mit einem Kommentar im Forum.
