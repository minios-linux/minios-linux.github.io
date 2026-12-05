---
title: 'MiniOS 6.0 : bien plus que Debian sur une clé USB'
excerpt: >-
  Les images de MiniOS 5 ont été téléchargées plus de 400 000 fois, soit presque
  autant que toutes les versions précédentes réunies. Et cela ne compte pas les
  téléchargements par torrent. Avec MiniOS 6, nous espérons atteindre le million
  de téléchargements, sans pour autant revoir à la hausse la configuration
  requise.


  Au fil des ans, MiniOS est devenu un projet véritablement international :
  partout dans le monde, des utilisateurs s’en servent, en discutent et le
  présentent dans différentes langues. La chaîne brésilienne Diolinux a montré
  comment utiliser Linux directement depuis une clé USB, tandis que la chaîne
  anglophone DistroTube a fait découvrir à son public un système portable qui
  conserve les modifications d’une session à l’autre. Adi Setiawan a consacré à
  MiniOS une présentation en indonésien de près d’une demi-heure.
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
Les images de MiniOS 5 ont été téléchargées plus de 400 000 fois, soit presque autant que toutes les versions précédentes réunies. Et cela ne compte pas les téléchargements par torrent. Avec MiniOS 6, nous espérons atteindre le million de téléchargements, sans pour autant revoir à la hausse la configuration requise.

Au fil des ans, MiniOS est devenu un projet véritablement international : partout dans le monde, des utilisateurs s’en servent, en discutent et le présentent dans différentes langues. La chaîne brésilienne [Diolinux](https://www.youtube.com/watch?v=tNb5xMj1sJk) a montré comment utiliser Linux directement depuis une clé USB, tandis que la chaîne anglophone [DistroTube](https://www.youtube.com/watch?v=GeXFgJUYoco) a fait découvrir à son public un système portable qui conserve les modifications d’une session à l’autre. [Adi Setiawan](https://www.youtube.com/watch?v=nxmkYCUfx2c) a consacré à MiniOS une présentation en indonésien de près d’une demi-heure.

Le magazine allemand [LinuxUser](https://www.linux-community.de/ausgaben/linuxuser/2024/08/das-modulare-live-system-minios-im-detail/) s’est penché en détail sur les éditions et la conception modulaire du système. Le site italien [IlSoftware.it](https://www.ilsoftware.it/focus/minios-sistema-operativo-avviabile-da-usb-leggero-e-personalizzabile/) a présenté le démarrage depuis une clé USB et la création d’images personnalisées. Un contributeur de [FOSS Force](https://fossforce.com/2026/01/minios-ultra-5-1-shrinks-the-iso-not-the-experience/) a installé Ultra sur deux ordinateurs portables et raconté son expérience au quotidien, sans omettre les limites constatées.

Nous sommes particulièrement curieux de voir comment le système se comporte sur différents matériels. La chaîne hispanophone [Computadoras y Sensores](https://www.youtube.com/watch?v=7zi7m-ppFeA) a testé MiniOS 5 sur deux ThinkPad sortis à neuf ans d’intervalle. De son côté, [Spec Tech](https://www.youtube.com/watch?v=hJgU-t3k_18) teste la navigation web, la lecture vidéo et de vieux jeux sur un Fujitsu de presque vingt ans équipé de MiniOS Flux.

Dans les discussions de la communauté, les utilisateurs racontent à quoi leur sert le système. Un membre de la communauté Linux brésilienne garde sur son porte-clés une [clé USB avec MiniOS et ses fichiers de travail](https://www.reddit.com/r/linuxbrasil/comments/1rq6bxl/comment/o9pyg3l/). Où qu’il trouve un ordinateur, il peut reprendre son travail. Dans le même fil, une autre personne explique qu’elle garde une clé USB à portée de main au cas où elle aurait besoin d’emprunter l’ordinateur portable de ses parents : ses applications et ses comptes sont déjà configurés. Sur le [forum EndeavourOS](https://forum.endeavouros.com/t/minios-a-persistent-debian-trixie-installed-to-usb/75170), une clé USB MiniOS a une autre utilité : récupérer des fichiers quand Windows fait défaut à des proches.

Quand nous avons commencé à créer MiniOS à partir de Debian, notre objectif était tout aussi simple. Nous voulions créer Slax sur Debian 10, alors que la version d’origine reposait encore sur Debian 9. Les éditions Xfce sont venues plus tard, tandis que l’édition légère Flux est restée la plus proche de cette idée initiale. Elle ressemble beaucoup à Slax, mais s’exécute par défaut avec un compte utilisateur standard, prend en charge plusieurs langues et conserve la plupart des fonctionnalités familières des autres éditions de MiniOS.

Nous continuons à suivre Slax. En novembre, le projet a [fait son retour avec une nouvelle version](https://www.slax.org/blog/49064-Slax-2026-11-is-out.html) après trois ans d’absence, et le travail de Tomáš Matějíček nous a été utile pour MiniOS 6. Flux dispose d’un menu d’applications mis à jour, et nous avons étendu DynFileFS, son système de fichiers, pour permettre de récupérer l’espace inutilisé dans les conteneurs de session.

Le travail de PorteuX nous a aidés à mettre à jour le gestionnaire de fenêtres Xfce. Nous avons adapté AUFS-NG, développé par l’équipe de PorteuX, afin de pouvoir charger et décharger des modules sans redémarrer, avec les noyaux Debian standard pris en charge. AUFS-NG est disponible dans toutes les éditions de MiniOS.

Les modules sont également utiles lorsqu’il faut configurer le même système pour plusieurs personnes. Nikita Shalaev, professeur associé à l’Institut de gestion du Nord-Ouest de la RANEPA, à Saint-Pétersbourg, a utilisé MiniOS dans le cadre d’un cours optionnel consacré à la collecte de données sur le web. Lors de la conférence « Free Software in Higher Education », il a expliqué comment il avait créé un [« labo prêt à l’emploi »](https://0x1.tv/20260206C) pour ses étudiants.

Pour les cours, il a créé des modules contenant des outils de traitement d’images et de gestion de bases de données. Il n’était pas nécessaire de reconstruire tout le système pour ajouter les logiciels requis : il lui suffisait de partager un fichier de module avec les étudiants sur la page du cours.

Créer ces modules est plus simple dans MiniOS 6. MiniOS Store permet d’installer une application ou de l’intégrer à un module. Et une fois le système entièrement configuré, Image Builder permet d’en faire votre propre image amorçable.

Nous avons également amélioré les outils d’installation et de gestion des sessions. L’installateur propose désormais de choisir entre un système live modulaire et une installation classique sur disque. Le gestionnaire de sessions prend en charge les conteneurs chiffrés : vous pouvez ainsi protéger par mot de passe les fichiers et les paramètres qu’ils contiennent.

Nous espérions avoir terminé tous ces changements en août, mais la liste des tâches a dépassé l’été. Nous n’avons pas tout détaillé ici : vous trouverez les informations complètes dans les [notes de version](https://github.com/minios-linux/minios-live/releases/tag/v6.0.0).

Nous commençons avec quatre éditions basées sur Debian 13 : Standard, Toolbox, Ultra et Flux. Les images seront disponibles sur le [site de MiniOS](https://minios.dev/#download) et dans le [dépôt GitHub](https://github.com/minios-linux/minios-live/releases). Des versions basées sur d’autres distributions suivront plus tard et seront d’abord réservées aux abonnés de la [chaîne MiniOS News sur Telegram](https://t.me/minios_news). Essayez MiniOS et dites-nous à quoi il vous sert. L’histoire de la clé USB accrochée à un porte-clés a, elle aussi, commencé par un commentaire sur un forum.
