---
title: 'MiniOS 6.0: mucho más que Debian en una memoria USB'
excerpt: >-
  Las imágenes de MiniOS 5 se han descargado más de 400.000 veces, casi tantas
  como todas las versiones anteriores juntas. Y eso sin contar los torrents. Con
  MiniOS 6, esperamos llegar al millón de descargas. Los requisitos del sistema
  pueden seguir siendo modestos.


  Con los años, MiniOS se ha convertido en un proyecto verdaderamente
  internacional: gente de todo el mundo lo usa, habla de él y publica reseñas en
  distintos idiomas. El canal brasileño Diolinux mostró cómo usar Linux
  directamente desde una memoria USB, mientras que el canal en inglés DistroTube
  presentó a su audiencia un sistema portátil que conserva los cambios entre
  reinicios. Adi Setiawan dedicó a MiniOS una reseña en indonesio de casi media
  hora.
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
Las imágenes de MiniOS 5 se han descargado más de 400.000 veces, casi tantas como todas las versiones anteriores juntas. Y eso sin contar los torrents. Con MiniOS 6, esperamos llegar al millón de descargas. Los requisitos del sistema pueden seguir siendo modestos.

Con los años, MiniOS se ha convertido en un proyecto verdaderamente internacional: gente de todo el mundo lo usa, habla de él y publica reseñas en distintos idiomas. El canal brasileño [Diolinux](https://www.youtube.com/watch?v=tNb5xMj1sJk) mostró cómo usar Linux directamente desde una memoria USB, mientras que el canal en inglés [DistroTube](https://www.youtube.com/watch?v=GeXFgJUYoco) presentó a su audiencia un sistema portátil que conserva los cambios entre reinicios. [Adi Setiawan](https://www.youtube.com/watch?v=nxmkYCUfx2c) dedicó a MiniOS una reseña en indonesio de casi media hora.

La revista alemana [LinuxUser](https://www.linux-community.de/ausgaben/linuxuser/2024/08/das-modulare-live-system-minios-im-detail/) analizó en detalle las ediciones y el diseño modular del sistema. El medio italiano [IlSoftware.it](https://www.ilsoftware.it/focus/minios-sistema-operativo-avviabile-da-usb-leggero-e-personalizzabile/) habló del arranque desde USB y de cómo crear imágenes personalizadas. Un colaborador de [FOSS Force](https://fossforce.com/2026/01/minios-ultra-5-1-shrinks-the-iso-not-the-experience/) instaló Ultra en dos portátiles y compartió su experiencia de uso diario, incluidos los inconvenientes que encontró.

Nos interesa especialmente saber cómo se comporta el sistema en distintos equipos. El canal en español [Computadoras y Sensores](https://www.youtube.com/watch?v=7zi7m-ppFeA) probó MiniOS 5 en dos ThinkPad lanzados con nueve años de diferencia. Por su parte, [Spec Tech](https://www.youtube.com/watch?v=hJgU-t3k_18) prueba la navegación web, la reproducción de vídeo y juegos antiguos en un Fujitsu de casi veinte años con MiniOS Flux.

En los debates de la comunidad, los usuarios cuentan para qué usan el sistema. Un miembro de la comunidad brasileña de Linux lleva en su llavero una [memoria USB con MiniOS y archivos de trabajo](https://www.reddit.com/r/linuxbrasil/comments/1rq6bxl/comment/o9pyg3l/). Así, puede ponerse a trabajar en cualquier ordenador. En el mismo hilo, otro usuario explicó que siempre tiene una memoria USB a mano por si necesita pedir prestado el portátil de sus padres: sus aplicaciones y cuentas ya están configuradas. En el [foro de EndeavourOS](https://forum.endeavouros.com/t/minios-a-persistent-debian-trixie-installed-to-usb/75170), una memoria USB con MiniOS cumple otra función: recuperar archivos cuando Windows les falla a amigos o familiares.

Cuando empezamos a crear MiniOS sobre Debian, nuestro objetivo también era sencillo. Queríamos crear Slax sobre Debian 10, ya que el original seguía basado en Debian 9. Más adelante llegaron las ediciones Xfce, mientras que la edición ligera Flux se mantuvo más fiel a aquella idea inicial. Se parece mucho a Slax, pero se ejecuta por defecto como usuario normal, admite varios idiomas y conserva la mayoría de las funciones habituales de las demás ediciones de MiniOS.

Seguimos de cerca Slax. En noviembre, [llegó una nueva versión](https://www.slax.org/blog/49064-Slax-2026-11-is-out.html) tras una pausa de tres años, y el trabajo de Tomáš Matějíček también nos resultó útil para MiniOS 6. Flux ahora tiene un menú de aplicaciones actualizado, y ampliamos DynFileFS, desarrollado por él, para que permita recuperar el espacio sin usar en los contenedores de sesión.

El trabajo de PorteuX nos ayudó a actualizar el gestor de ventanas de Xfce. Adaptamos AUFS-NG, desarrollado por el equipo de PorteuX, para que los módulos se puedan cargar y descargar sin reiniciar en los kernels estándar de Debian compatibles. AUFS-NG está disponible en todas las ediciones de MiniOS.

Los módulos también son útiles cuando hay que configurar el mismo sistema para varias personas. Nikita Shalaev, profesor asociado del Instituto de Gestión del Noroeste de la RANEPA, en San Petersburgo, usó MiniOS en una asignatura optativa sobre recopilación de datos de la web. En la conferencia «Software libre en la educación superior», explicó cómo preparó un [«laboratorio al instante»](https://0x1.tv/20260206C) para sus estudiantes.

Para las clases, creó módulos con herramientas de procesamiento de imágenes y trabajo con bases de datos. No tuvo que reconstruir todo el sistema para añadir el software necesario: bastó con compartir un archivo de módulo con los estudiantes a través de la página del curso.

Crear estos módulos es más fácil en MiniOS 6. MiniOS Store permite instalar una aplicación o integrarla en un módulo. Y, una vez que tengas todo el sistema configurado, Image Builder te ayudará a convertirlo en tu propia imagen arrancable.

También hemos mejorado las herramientas de instalación y gestión de sesiones. Ahora, el instalador permite elegir entre un sistema live modular y una instalación tradicional en disco. El gestor de sesiones admite contenedores cifrados, para que puedas proteger con contraseña los archivos y la configuración que contienen.

Esperábamos tener listos todos estos cambios en agosto, pero la lista de tareas pendientes se alargó más que el verano. Aquí no hemos podido contarlo todo: encontrarás los detalles en las [notas de la versión](https://github.com/minios-linux/minios-live/releases/tag/v6.0.0).

Empezaremos con cuatro ediciones basadas en Debian 13: Standard, Toolbox, Ultra y Flux. Las imágenes estarán disponibles en el [sitio web de MiniOS](https://minios.dev/#download) y en el [repositorio de GitHub](https://github.com/minios-linux/minios-live/releases). Más adelante llegarán compilaciones basadas en otras distribuciones; al principio, solo estarán disponibles para quienes estén suscritos al [canal de noticias de MiniOS en Telegram](https://t.me/minios_news). Pruébalo y cuéntanos para qué usas MiniOS. La historia de la memoria USB en un llavero también empezó con un comentario en un foro.
