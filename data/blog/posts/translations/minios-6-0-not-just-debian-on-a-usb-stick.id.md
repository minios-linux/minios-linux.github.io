---
title: 'MiniOS 6.0: bukan sekadar Debian di USB'
excerpt: >-
  Image MiniOS 5 telah diunduh lebih dari 400.000 kali—hampir sebanyak gabungan
  semua rilis sebelumnya. Jumlah ini belum termasuk unduhan melalui torrent.
  Dengan MiniOS 6, kami berharap bisa mencapai satu juta unduhan. Persyaratan
  sistemnya tetap bisa dibuat ringan.


  Seiring waktu, MiniOS berkembang menjadi proyek internasional: orang-orang di
  seluruh dunia menggunakannya, membahasnya, dan mengulasnya dalam berbagai
  bahasa. Diolinux dari Brasil menunjukkan cara menggunakan Linux langsung dari
  USB, sementara kanal berbahasa Inggris DistroTube memperkenalkan sistem
  portabel yang menyimpan perubahan antar-boot. Adi Setiawan membuat ulasan
  MiniOS dalam bahasa Indonesia yang durasinya hampir setengah jam.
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
Image MiniOS 5 telah diunduh lebih dari 400.000 kali—hampir sebanyak gabungan semua rilis sebelumnya. Jumlah ini belum termasuk unduhan melalui torrent. Dengan MiniOS 6, kami berharap bisa mencapai satu juta unduhan. Persyaratan sistemnya tetap bisa dibuat ringan.

Seiring waktu, MiniOS berkembang menjadi proyek internasional: orang-orang di seluruh dunia menggunakannya, membahasnya, dan mengulasnya dalam berbagai bahasa. [Diolinux](https://www.youtube.com/watch?v=tNb5xMj1sJk) dari Brasil menunjukkan cara menggunakan Linux langsung dari USB, sementara kanal berbahasa Inggris [DistroTube](https://www.youtube.com/watch?v=GeXFgJUYoco) memperkenalkan sistem portabel yang menyimpan perubahan antar-boot. [Adi Setiawan](https://www.youtube.com/watch?v=nxmkYCUfx2c) membuat ulasan MiniOS dalam bahasa Indonesia yang durasinya hampir setengah jam.

Majalah Jerman [LinuxUser](https://www.linux-community.de/ausgaben/linuxuser/2024/08/das-modulare-live-system-minios-im-detail/) mengulas secara mendalam berbagai edisi dan desain modular sistem ini. Situs Italia [IlSoftware.it](https://www.ilsoftware.it/focus/minios-sistema-operativo-avviabile-da-usb-leggero-e-personalizzabile/) membahas proses boot dari USB dan pembuatan image kustom. Seorang pengulas di [FOSS Force](https://fossforce.com/2026/01/minios-ultra-5-1-shrinks-the-iso-not-the-experience/) memasang Ultra di dua laptop dan menceritakan pengalamannya menggunakan sistem ini sehari-hari, termasuk kekurangan yang ditemuinya.

Kami terutama ingin melihat bagaimana sistem ini berjalan di berbagai perangkat keras. Kanal berbahasa Spanyol [Computadoras y Sensores](https://www.youtube.com/watch?v=7zi7m-ppFeA) menguji MiniOS 5 pada dua ThinkPad yang dirilis dengan jarak sembilan tahun. Sementara itu, [Spec Tech](https://www.youtube.com/watch?v=hJgU-t3k_18) mencoba menjelajah web, memutar video, dan memainkan gim lawas di Fujitsu yang hampir berusia dua puluh tahun dengan MiniOS Flux.

Dalam diskusi komunitas, pengguna berbagi cerita tentang kegunaan sistem ini bagi mereka. Salah satu anggota komunitas Linux Brasil membawa [USB berisi MiniOS dan berkas kerja](https://www.reddit.com/r/linuxbrasil/comments/1rq6bxl/comment/o9pyg3l/) di gantungan kuncinya. Di mana pun ada komputer, ia bisa langsung melanjutkan pekerjaan. Di utas yang sama, pengguna lain bercerita bahwa ia selalu membawa USB untuk berjaga-jaga jika perlu meminjam laptop orang tuanya: aplikasi dan akunnya sudah siap digunakan. Di [forum EndeavourOS](https://forum.endeavouros.com/t/minios-a-persistent-debian-trixie-installed-to-usb/75170), USB MiniOS punya fungsi lain: menyelamatkan berkas saat Windows bermasalah di komputer teman atau keluarga.

Saat pertama kali mulai membangun MiniOS di atas Debian, tujuan kami juga sederhana. Kami ingin membangun Slax di atas Debian 10, karena Slax aslinya masih menggunakan Debian 9. Edisi Xfce hadir belakangan, sementara edisi ringan Flux tetap paling dekat dengan gagasan awal tersebut. Tampilannya sangat mirip Slax, tetapi secara default berjalan sebagai pengguna biasa, mendukung banyak bahasa, dan mempertahankan sebagian besar fitur yang dikenal dari edisi MiniOS lainnya.

Kami masih mengikuti perkembangan Slax. Pada November, Slax [kembali dengan rilis baru](https://www.slax.org/blog/49064-Slax-2026-11-is-out.html) setelah tiga tahun vakum, dan karya Tomáš Matějíček juga bermanfaat bagi MiniOS 6. Flux kini memiliki menu aplikasi yang diperbarui, dan kami memperluas DynFileFS buatannya agar bisa mengosongkan kembali ruang yang tidak terpakai di dalam kontainer sesi.

Karya dari PorteuX membantu kami memperbarui pengelola jendela Xfce. Kami mengadaptasi AUFS-NG, yang dikembangkan oleh tim PorteuX, agar modul dapat dimuat dan dilepas tanpa reboot pada kernel Debian standar yang didukung. AUFS-NG tersedia di semua edisi MiniOS.

Modul juga berguna saat Anda perlu menyiapkan sistem yang sama untuk beberapa orang. Nikita Shalaev, associate professor di Institut Manajemen Barat Laut RANEPA di St. Petersburg, menggunakan MiniOS untuk mata kuliah pilihan tentang pengumpulan data dari web. Dalam konferensi “Perangkat Lunak Bebas di Pendidikan Tinggi”, ia menjelaskan cara menyiapkan [“lab instan”](https://0x1.tv/20260206C) bagi para mahasiswanya.

Untuk perkuliahan tersebut, ia membuat modul berisi alat untuk pengolahan gambar dan pengelolaan basis data. Menambahkan perangkat lunak yang diperlukan tidak mengharuskannya membangun ulang seluruh sistem: ia cukup membagikan berkas modul kepada mahasiswa melalui halaman mata kuliah.

Di MiniOS 6, pembuatan modul ini semakin mudah. MiniOS Store memungkinkan Anda memasang aplikasi atau mengemasnya menjadi modul. Setelah seluruh sistem siap, Image Builder dapat membantu Anda membuat image bootable sendiri.

Kami juga menyempurnakan alat untuk instalasi dan pengelolaan sesi. Installer kini menawarkan pilihan antara sistem live modular dan instalasi tradisional ke disk. Pengelola sesi mendukung kontainer terenkripsi, sehingga berkas dan pengaturan di dalamnya dapat dilindungi dengan kata sandi.

Kami berharap semua perubahan ini siap pada Agustus, tetapi daftar tugas ternyata lebih panjang dari musim panas. Belum semua hal kami bahas di sini: detailnya bisa Anda temukan di [catatan rilis](https://github.com/minios-linux/minios-live/releases/tag/v6.0.0).

Kami akan memulai dengan empat edisi berbasis Debian 13: Standard, Toolbox, Ultra, dan Flux. Image tersedia di [situs MiniOS](https://minios.dev/#download) dan [repositori GitHub](https://github.com/minios-linux/minios-live/releases). Build berbasis distribusi lain akan menyusul dan pada awalnya hanya tersedia bagi pelanggan [kanal MiniOS News di Telegram](https://t.me/minios_news). Coba MiniOS dan ceritakan kegunaannya bagi Anda. Kisah tentang USB di gantungan kunci itu juga bermula dari komentar di forum.
