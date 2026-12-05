---
title: 'MiniOS 6.0: muito mais que Debian em um pendrive'
excerpt: >-
  As imagens do MiniOS 5 foram baixadas mais de 400 mil vezes — quase tanto
  quanto todas as versões anteriores somadas. E isso sem contar os torrents. Com
  o MiniOS 6, esperamos chegar a um milhão de downloads. E os requisitos de
  sistema podem continuar modestos.


  Ao longo dos anos, o MiniOS se tornou um projeto verdadeiramente
  internacional: pessoas do mundo todo usam, discutem e fazem análises do
  sistema em diferentes idiomas. O canal brasileiro
  [Diolinux](https://www.youtube.com/watch?v=tNb5xMj1sJk) mostrou como usar o
  Linux diretamente de um pendrive, enquanto o canal em inglês
  [DistroTube](https://www.youtube.com/watch?v=GeXFgJUYoco) apresentou aos
  espectadores um sistema portátil que mantém as alterações entre as
  inicializações. Adi Setiawan dedicou quase meia hora a uma análise do MiniOS
  em indonésio.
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
As imagens do MiniOS 5 foram baixadas mais de 400 mil vezes — quase tanto quanto todas as versões anteriores somadas. E isso sem contar os torrents. Com o MiniOS 6, esperamos chegar a um milhão de downloads. E os requisitos de sistema podem continuar modestos.

Ao longo dos anos, o MiniOS se tornou um projeto verdadeiramente internacional: pessoas do mundo todo usam, discutem e fazem análises do sistema em diferentes idiomas. O canal brasileiro [Diolinux](https://www.youtube.com/watch?v=tNb5xMj1sJk) mostrou como usar o Linux diretamente de um pendrive, enquanto o canal em inglês [DistroTube](https://www.youtube.com/watch?v=GeXFgJUYoco) apresentou aos espectadores um sistema portátil que mantém as alterações entre as inicializações. [Adi Setiawan](https://www.youtube.com/watch?v=nxmkYCUfx2c) dedicou quase meia hora a uma análise do MiniOS em indonésio.

A revista alemã [LinuxUser](https://www.linux-community.de/ausgaben/linuxuser/2024/08/das-modulare-live-system-minios-im-detail/) examinou em detalhes as edições e o design modular do sistema. O site italiano [IlSoftware.it](https://www.ilsoftware.it/focus/minios-sistema-operativo-avviabile-da-usb-leggero-e-personalizzabile/) abordou a inicialização por USB e a criação de imagens personalizadas. Um avaliador do [FOSS Force](https://fossforce.com/2026/01/minios-ultra-5-1-shrinks-the-iso-not-the-experience/) instalou o Ultra em dois notebooks e compartilhou sua experiência de uso no dia a dia, incluindo os problemas que encontrou.

Temos especial interesse em saber como o sistema se comporta em diferentes hardwares. O canal em espanhol [Computadoras y Sensores](https://www.youtube.com/watch?v=7zi7m-ppFeA) testou o MiniOS 5 em dois ThinkPads lançados com nove anos de diferença. Já o [Spec Tech](https://www.youtube.com/watch?v=hJgU-t3k_18) experimenta navegação na web, reprodução de vídeos e jogos antigos em um Fujitsu de quase vinte anos com o MiniOS Flux.

Nas conversas da comunidade, os usuários contam para que usam o sistema. Um integrante da comunidade brasileira de Linux leva no chaveiro um [pendrive com o MiniOS e arquivos de trabalho](https://www.reddit.com/r/linuxbrasil/comments/1rq6bxl/comment/o9pyg3l/). Onde houver um computador, pode voltar ao trabalho. No mesmo tópico, outro usuário contou que deixa um pendrive à mão para quando precisa pegar emprestado o notebook dos pais: seus aplicativos e contas já estão configurados. No [fórum do EndeavourOS](https://forum.endeavouros.com/t/minios-a-persistent-debian-trixie-installed-to-usb/75170), o pendrive com MiniOS tem outra função: recuperar arquivos quando o Windows deixa amigos ou familiares na mão.

Quando começamos a desenvolver o MiniOS com base no Debian, nosso objetivo também era simples. Queríamos criar o Slax com base no Debian 10, já que a versão original ainda usava o Debian 9. As edições com Xfce vieram depois, enquanto a edição leve Flux permaneceu mais próxima daquela ideia original. Ela se parece bastante com o Slax, mas por padrão é executada como um usuário comum, oferece suporte a vários idiomas e mantém a maioria dos recursos já conhecidos de outras edições do MiniOS.

Continuamos acompanhando o Slax. Em novembro, ele [voltou com uma nova versão](https://www.slax.org/blog/49064-Slax-2026-11-is-out.html) depois de três anos, e o trabalho de Tomáš Matějíček também foi útil no MiniOS 6. O Flux ganhou um menu de aplicativos atualizado, e ampliamos o DynFileFS dele para permitir recuperar espaço não utilizado nos contêineres de sessão.

O trabalho do PorteuX nos ajudou a atualizar o gerenciador de janelas do Xfce. Adaptamos o AUFS-NG, desenvolvido pela equipe do PorteuX, para que os módulos possam ser carregados e descarregados sem reiniciar o sistema nos kernels padrão do Debian compatíveis. O AUFS-NG está disponível em todas as edições do MiniOS.

Os módulos também são úteis quando você precisa configurar o mesmo sistema para várias pessoas. Nikita Shalaev, professor associado do Instituto de Gestão do Noroeste da RANEPA, em São Petersburgo, usou o MiniOS em uma disciplina eletiva sobre coleta de dados na web. Na conferência “Software Livre no Ensino Superior”, ele explicou como preparou um [“laboratório instantâneo”](https://0x1.tv/20260206C) para seus alunos.

Para as aulas, ele criou módulos com ferramentas de processamento de imagens e trabalho com bancos de dados. Não foi necessário reconstruir o sistema inteiro para adicionar os programas necessários: bastou compartilhar um arquivo de módulo com os alunos pela página da disciplina.

Criar esses módulos ficou mais fácil no MiniOS 6. Com o MiniOS Store, você pode instalar um aplicativo ou incluí-lo em um módulo. E, depois de configurar o sistema inteiro, o Image Builder pode ajudar a transformá-lo em uma imagem inicializável personalizada.

Também aprimoramos as ferramentas de instalação e gerenciamento de sessões. Agora, o instalador permite escolher entre um sistema live modular e uma instalação tradicional no disco. O gerenciador de sessões oferece suporte a contêineres criptografados, para que você possa proteger com senha os arquivos e as configurações armazenados neles.

Esperávamos concluir todas essas mudanças até agosto, mas a lista de tarefas atravessou o verão. Não abordamos tudo neste artigo: os detalhes estão nas [notas da versão](https://github.com/minios-linux/minios-live/releases/tag/v6.0.0).

Vamos começar com quatro edições baseadas no Debian 13: Standard, Toolbox, Ultra e Flux. As imagens estarão disponíveis no [site do MiniOS](https://minios.dev/#download) e no [repositório do GitHub](https://github.com/minios-linux/minios-live/releases). Versões baseadas em outras distribuições virão depois e, inicialmente, estarão disponíveis apenas para assinantes do [canal MiniOS News no Telegram](https://t.me/minios_news). Experimente e conte para que você usa o MiniOS. A história do pendrive no chaveiro também começou com um comentário em um fórum.
