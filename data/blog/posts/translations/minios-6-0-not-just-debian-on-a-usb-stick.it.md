---
title: 'MiniOS 6.0: molto più di Debian su una chiavetta USB'
excerpt: >-
  Le immagini di MiniOS 5 sono state scaricate oltre 400.000 volte, quasi quanto
  tutte le versioni precedenti messe insieme. E il conteggio non include i
  torrent. Con MiniOS 6 speriamo di arrivare a un milione di download,
  mantenendo requisiti di sistema contenuti.


  Negli anni MiniOS è diventato un progetto davvero internazionale: persone di
  tutto il mondo lo usano, ne parlano e lo recensiscono in diverse lingue. Il
  canale brasiliano Diolinux ha mostrato come usare Linux direttamente da una
  chiavetta USB, mentre il canale in inglese DistroTube ha presentato agli
  spettatori un sistema portatile che conserva le modifiche tra un avvio e
  l’altro. Adi Setiawan ha dedicato a MiniOS una recensione in indonesiano di
  quasi mezz’ora.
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
Le immagini di MiniOS 5 sono state scaricate oltre 400.000 volte, quasi quanto tutte le versioni precedenti messe insieme. E il conteggio non include i torrent. Con MiniOS 6 speriamo di arrivare a un milione di download, mantenendo requisiti di sistema contenuti.

Negli anni MiniOS è diventato un progetto davvero internazionale: persone di tutto il mondo lo usano, ne parlano e lo recensiscono in diverse lingue. Il canale brasiliano [Diolinux](https://www.youtube.com/watch?v=tNb5xMj1sJk) ha mostrato come usare Linux direttamente da una chiavetta USB, mentre il canale in inglese [DistroTube](https://www.youtube.com/watch?v=GeXFgJUYoco) ha presentato agli spettatori un sistema portatile che conserva le modifiche tra un avvio e l’altro. [Adi Setiawan](https://www.youtube.com/watch?v=nxmkYCUfx2c) ha dedicato a MiniOS una recensione in indonesiano di quasi mezz’ora.

La rivista tedesca [LinuxUser](https://www.linux-community.de/ausgaben/linuxuser/2024/08/das-modulare-live-system-minios-im-detail/) ha esaminato nel dettaglio le edizioni e il design modulare del sistema. Il sito italiano [IlSoftware.it](https://www.ilsoftware.it/focus/minios-sistema-operativo-avviabile-da-usb-leggero-e-personalizzabile/) ha parlato dell’avvio da USB e della creazione di immagini personalizzate. Un recensore di [FOSS Force](https://fossforce.com/2026/01/minios-ultra-5-1-shrinks-the-iso-not-the-experience/) ha installato Ultra su due portatili e ne ha raccontato l’uso quotidiano, compresi i limiti riscontrati.

Ci interessa in particolare vedere come si comporta il sistema su hardware diversi. Il canale in lingua spagnola [Computadoras y Sensores](https://www.youtube.com/watch?v=7zi7m-ppFeA) ha provato MiniOS 5 su due ThinkPad usciti a nove anni di distanza. Intanto, [Spec Tech](https://www.youtube.com/watch?v=hJgU-t3k_18) prova a navigare sul web, guardare video e giocare a vecchi videogiochi su un Fujitsu di quasi vent’anni con MiniOS Flux.

Nelle discussioni della community, gli utenti raccontano a cosa serve loro il sistema. Un membro della community Linux brasiliana tiene al portachiavi una [chiavetta USB con MiniOS e i file di lavoro](https://www.reddit.com/r/linuxbrasil/comments/1rq6bxl/comment/o9pyg3l/). Ovunque ci sia un computer, può rimettersi al lavoro. Nello stesso thread, un altro utente ha spiegato di tenere a portata di mano una chiavetta USB nel caso debba usare il portatile dei genitori: applicazioni e account sono già configurati. Sul [forum di EndeavourOS](https://forum.endeavouros.com/t/minios-a-persistent-debian-trixie-installed-to-usb/75170), una chiavetta USB con MiniOS serve invece a recuperare i file quando Windows lascia nei guai amici o familiari.

Quando abbiamo iniziato a sviluppare MiniOS su Debian, anche il nostro obiettivo era semplice. Volevamo creare Slax basato su Debian 10, mentre l’originale era ancora basato su Debian 9. In seguito sono arrivate le edizioni Xfce, mentre Flux, la versione leggera, è rimasta la più fedele all’idea iniziale. Assomiglia molto a Slax, ma per impostazione predefinita viene eseguita come utente normale, supporta più lingue e conserva gran parte delle funzionalità comuni alle altre edizioni di MiniOS.

Continuiamo a seguire Slax. A novembre, dopo tre anni di pausa, è [tornato con una nuova versione](https://www.slax.org/blog/49064-Slax-2026-11-is-out.html) e il lavoro di Tomáš Matějíček ci è stato utile per MiniOS 6. Flux ora ha un menu delle applicazioni aggiornato e abbiamo esteso DynFileFS, sviluppato da Tomáš, per recuperare lo spazio inutilizzato nei contenitori di sessione.

Il lavoro di PorteuX ci ha aiutato ad aggiornare il gestore delle finestre di Xfce. Abbiamo adattato AUFS-NG, sviluppato dal team di PorteuX, per consentire il caricamento e la rimozione dei moduli senza riavviare, sui kernel Debian standard supportati. AUFS-NG è disponibile in tutte le edizioni di MiniOS.

I moduli sono utili anche quando occorre configurare lo stesso sistema per più persone. Nikita Shalaev, professore associato presso l’Istituto di Management del Nord-Ovest della RANEPA, a San Pietroburgo, ha usato MiniOS per un corso opzionale sulla raccolta di dati dal web. Alla conferenza “Free Software in Higher Education” ha spiegato come ha allestito un [“laboratorio pronto all’uso”](https://0x1.tv/20260206C) per i suoi studenti.

Per le lezioni ha creato moduli con strumenti per l’elaborazione delle immagini e il lavoro con i database. Per aggiungere i programmi necessari non è stato necessario ricostruire l’intero sistema: è bastato condividere con gli studenti un file modulo tramite la pagina del corso.

Con MiniOS 6 creare questi moduli è più semplice. MiniOS Store consente di installare un’applicazione o integrarla in un modulo. E una volta configurato il sistema, Image Builder può aiutarti a trasformarlo in una tua immagine avviabile.

Abbiamo migliorato anche gli strumenti per l’installazione e la gestione delle sessioni. Ora l’installer permette di scegliere tra un sistema live modulare e una tradizionale installazione su disco. Il gestore delle sessioni supporta i contenitori cifrati, così puoi proteggere con una password i file e le impostazioni che contengono.

Speravamo di completare tutte queste modifiche entro agosto, ma la lista delle cose da fare ha superato l’estate. Qui non abbiamo descritto tutto: trovi i dettagli nelle [note di rilascio](https://github.com/minios-linux/minios-live/releases/tag/v6.0.0).

Partiremo con quattro edizioni basate su Debian 13: Standard, Toolbox, Ultra e Flux. Le immagini saranno disponibili sul [sito di MiniOS](https://minios.dev/#download) e nel [repository GitHub](https://github.com/minios-linux/minios-live/releases). In seguito arriveranno le build basate su altre distribuzioni, inizialmente riservate agli abbonati al [canale MiniOS News su Telegram](https://t.me/minios_news). Provalo e raccontaci a cosa usi MiniOS. Anche la storia della chiavetta al portachiavi è iniziata con un commento su un forum.
