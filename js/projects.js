/*
 * ============================================================
 *  ДАННЫЕ САЙТА
 *  Чтобы добавить новый проект — скопируйте один блок { ... }
 *  в массив PROJECTS и поменяйте значения. Больше ничего
 *  трогать не нужно: каталог, поиск, страницы и меню
 *  обновятся сами.
 *
 *  ПЕРЕВОД: любой текст можно записать на двух языках —
 *  { ru: "по-русски", en: "in English" }. Если оставить просто
 *  строку, она будет показана на обоих языках.
 * ============================================================
 */

window.SITE = {
  name: "Tiny Tide",
  // Заголовок на главной: первая строка обычная, вторая — с градиентом
  tagline: { ru: "Небольшие проекты,", en: "Tiny projects" },
  taglineAccent: { ru: "которые делают волну", en: "that make big waves" },
  about: {
    ru: "Здесь я публикую свои проекты. Все программы можно бесплатно скачать для Windows и Android.",
    en: "This is where I publish my projects. Every app is free to download for Windows and Android.",
  },
  // Куда приходят письма с кнопки «Сообщить об ошибке» (пусто — кнопка скрыта)
  bugEmail: "tinytide.connect@gmail.com",
};

/*
 * Поля проекта:
 *  id           — уникальный идентификатор латиницей (используется в адресе страницы)
 *  title        — название
 *  short        — короткое описание (для карточки)
 *  description  — полное описание (можно несколько абзацев через \n\n)
 *  category     — категория ("Игра", "Утилита", "Приложение" ...)
 *  tags         — список тегов
 *  colors       — два цвета для обложки, если нет картинки
 *  icon         — путь к иконке (необязательно), например "assets/projects/myapp/icon.png"
 *  cover        — путь к обложке (необязательно), например "assets/projects/myapp/cover.jpg"
 *  screenshots  — скриншоты (необязательно): путь "assets/..." или { src: "assets/...", caption: "подпись" };
 *                 для вертикальных снимков с телефона добавьте phone: true
 *  featured     — true, чтобы показать в большом баннере на главной
 *  upcoming     — true, если проект ещё не вышел (метка «Скоро», кнопки неактивны)
 *  version      — текущая версия
 *  updated      — дата обновления "ГГГГ-ММ-ДД"
 *  downloads    — файлы для скачивания по платформам (windows / android).
 *                 url: "" — кнопка покажет «скоро».
 *  extraFiles   — дополнительные файлы: { platform, label, url, size, file }
 *  requirements — системные требования по платформам (необязательно)
 *  changelog    — история версий, новая сверху (необязательно). Показывается на вкладке «Версии»:
 *                 { version, date, notes, downloads, extraFiles }
 *                 notes — список строк или разделов { title, items: [...] };
 *                 downloads / extraFiles — файлы именно этой версии, чтобы старые
 *                 версии тоже можно было скачать.
 *                 Новая версия: добавьте блок в начало changelog и поменяйте
 *                 version / updated / downloads проекта.
 */

// Установщики и APK лежат в GitHub Releases: <RELEASES><тег релиза>/<имя файла>
const RELEASES = "https://github.com/tinytideconnect-rgb/tinytideconnect-rgb.github.io/releases/download/";

window.PROJECTS = [
  {
    id: "open-it",
    title: "Open it",
    short: {
      ru: "Быстрый просмотрщик почти любых файлов: откройте один — и листайте колёсиком всю папку. Фото, видео, музыка, PDF, документы, код.",
      en: "A fast viewer for almost any file: open one and scroll through the whole folder. Photos, video, music, PDF, documents, code.",
    },
    description: {
      ru:
        "Open it — быстрый просмотрщик для Windows, который открывает почти всё. Откройте один файл и крутите колёсико мыши: программа листает всю папку, не нужно выбирать файлы заранее. Окно появляется меньше чем за полсекунды, а если программа уже открыта, новый файл открывается в ней мгновенно.\n\n" +
        "Фото открываются почти сразу даже на 50 мегапикселей: сначала картинка декодируется под размер экрана, а при приближении подгружается полное разрешение. Плавный зум к курсору, поворот с сохранением в файл, GIF и анимированные WebP, HEIC, RAW с камер, а AVIF, PSD и другие редкие форматы — через ffmpeg.\n\n" +
        "Видео и музыка играют через движок mpv: декодирование на видеокарте, почти любые кодеки, субтитры .srt подхватываются сами, скорость, покадровая перемотка, а длинные фильмы продолжаются с места, где вы остановились.\n\n" +
        "PDF листаются страницами, Word, Excel и RTF показываются встроенными просмотрщиками Windows, код подсвечивается, Markdown выглядит как оформленная страница, шрифты — как образец, а внутри zip-архивов можно листать картинки без распаковки. Сетка миниатюр, слайд-шоу и плавающие «стеклянные» панели, которые прячутся, когда не нужны.\n\n" +
        "Установщик на 11 языках сам добавит программу в меню «Открыть с помощью» — права администратора не нужны.",
      en:
        "Open it is a fast Windows viewer that opens almost anything. Open one file and turn the mouse wheel: the app flips through the whole folder, no need to pick files first. The window shows up in under half a second, and if the app is already open, a new file opens in it instantly.\n\n" +
        "Photos open almost immediately, even at 50 megapixels: the picture is decoded to screen size first, and full resolution loads when you zoom in. Smooth zoom to the cursor, rotation saved into the file, GIFs and animated WebP, HEIC, camera RAW, and AVIF, PSD and other rare formats through ffmpeg.\n\n" +
        "Video and music play through the mpv engine: GPU decoding, nearly any codec, .srt subtitles picked up automatically, playback speed, frame stepping, and long movies resume where you left off.\n\n" +
        "PDFs scroll page by page, Word, Excel and RTF are shown with Windows' built-in previewers, code is syntax-highlighted, Markdown looks like a formatted page, fonts get a specimen sheet, and you can flip through pictures inside zip archives without unpacking. Thumbnail grid, slideshow and floating glass panels that hide when you don't need them.\n\n" +
        "The installer speaks 11 languages and adds the app to “Open with” for you — no administrator rights needed.",
    },
    category: { ru: "Утилита", en: "Utility" },
    tags: { ru: ["Просмотрщик", "Фото", "Видео", "PDF", "Быстро"], en: ["Viewer", "Photos", "Video", "PDF", "Fast"] },
    colors: ["#14131c", "#966eff"],
    icon: "assets/projects/open-it/icon.svg",
    cover: "assets/projects/open-it/cover.svg",
    screenshots: {
      ru: [
        { src: "assets/projects/open-it/pc-1-photo.jpg", caption: "Фото: откройте одно и листайте колёсиком всю папку" },
        { src: "assets/projects/open-it/pc-2-video.jpg", caption: "Видео через mpv: декодирование на видеокарте, субтитры, скорость" },
        { src: "assets/projects/open-it/pc-3-grid.jpg", caption: "Сетка миниатюр всей папки (клавиша G)" },
        { src: "assets/projects/open-it/pc-4-markdown.jpg", caption: "Markdown показывается как оформленная страница" },
        { src: "assets/projects/open-it/pc-5-code.jpg", caption: "Код с подсветкой синтаксиса" },
        { src: "assets/projects/open-it/setup-ru.png", caption: "Установщик на 11 языках" },
      ],
      en: [
        { src: "assets/projects/open-it/pc-1-photo.jpg", caption: "Photos: open one and scroll through the whole folder" },
        { src: "assets/projects/open-it/pc-2-video.jpg", caption: "Video through mpv: GPU decoding, subtitles, speed" },
        { src: "assets/projects/open-it/pc-3-grid.jpg", caption: "Thumbnail grid of the whole folder (G key)" },
        { src: "assets/projects/open-it/pc-4-markdown.jpg", caption: "Markdown shown as a formatted page" },
        { src: "assets/projects/open-it/pc-5-code.jpg", caption: "Code with syntax highlighting" },
        { src: "assets/projects/open-it/setup-en.png", caption: "The installer speaks 11 languages" },
      ],
    },
    featured: true,
    version: "2.0.0",
    updated: "2026-12-18",
    downloads: {
      windows: { url: RELEASES + "open-it-v2.0.0/OpenIt-Setup-2.0.0.exe", size: "47 МБ", file: "OpenIt-Setup-2.0.0.exe" },
    },
    requirements: {
      windows: {
        ru: ["Windows 10 / 11 (64-bit)", "Всё нужное уже внутри, включая видеодвижок mpv", "Права администратора не нужны (только для необязательного «Быстрого запуска»)", "Необязательно: ffmpeg в PATH для AVIF, PSD и других редких форматов"],
        en: ["Windows 10 / 11 (64-bit)", "Everything is bundled, including the mpv video engine", "No administrator rights needed (only for the optional “Faster startup”)", "Optional: ffmpeg on PATH for AVIF, PSD and other rare formats"],
      },
    },
    changelog: [
      {
        version: "2.0.0",
        date: "2026-12-18",
        downloads: {
          windows: { url: RELEASES + "open-it-v2.0.0/OpenIt-Setup-2.0.0.exe", size: "47 МБ", file: "OpenIt-Setup-2.0.0.exe" },
        },
        notes: {
          ru: ["Первый релиз на сайте", "Фото, видео, музыка, PDF, документы Office, код, Markdown, шрифты и zip-архивы", "Видео через mpv: видеокарта, субтитры, скорость, продолжение с места остановки", "Сетка миниатюр, слайд-шоу, поворот с сохранением в файл", "Мгновенное открытие в уже запущенном окне", "Анимированный установщик на 11 языках"],
          en: ["First release on the site", "Photos, video, music, PDF, Office documents, code, Markdown, fonts and zip archives", "Video through mpv: GPU decoding, subtitles, speed, resume where you left off", "Thumbnail grid, slideshow, rotation saved into the file", "Instant open in the already running window", "Animated installer in 11 languages"],
        },
      },
    ],
  },
  {
    id: "walkthrough-studio",
    title: "Walkthrough Studio",
    short: {
      ru: "Монтаж прохождений из записей OBS с помощью Claude: паузы вырезаны, тишина в таймлапсе, превью и тексты для YouTube.",
      en: "Edit walkthroughs from OBS recordings with Claude: pauses cut, quiet parts as timelapse, thumbnails and YouTube texts.",
    },
    description: {
      ru:
        "Walkthrough Studio превращает длинную запись прохождения из OBS в готовое видео для YouTube. Выберите запись — Claude Code смонтирует её по скиллу walkthrough-edit: вырежет паузы и загрузки, ускорит тихую игру таймлапсом, поставит титр «ИГРА / ЧАСТЬ N» и концовку, сделает превью из настоящих кадров.\n\n" +
        "Слева — плеер, статистика монтажа (сколько вырезано, где таймлапс, на сколько короче) и этапы с оценкой времени до готового. Справа — чат Claude Code прямо в окне: можно попросить правки, и программа сохранит каждую версию видео.\n\n" +
        "Видео из нескольких файлов (30-1, 30-2…), свои материалы — картинки, музыку, вставки. Для YouTube — три варианта названия, описание с главами и теги, загрузка на канал одной кнопкой, вертикальные Shorts из лучших моментов.\n\n" +
        "Очередь на ночь: отметьте эпизоды, выберите время — к утру всё смонтировано. Программа сама замечает новые записи OBS, следит за местом на диске и присылает уведомления в Windows и на телефон (ntfy).\n\n" +
        "Установщик сам поставит всё нужное: ffmpeg, Python, распознавание речи Whisper и скилл монтажа. Программа работает в своём окне, обновляется одной кнопкой и следит за памятью: если её не хватает, монтаж остановится сам, а не подвесит компьютер. Интерфейс на 7 языках.",
      en:
        "Walkthrough Studio turns a long OBS walkthrough recording into a finished YouTube video. Pick a recording and Claude Code edits it with the walkthrough-edit skill: it cuts pauses and loading screens, speeds quiet gameplay up as a timelapse, adds a “GAME / PART N” title and end card, and makes thumbnails from real frames.\n\n" +
        "On the left: the player, edit stats (how much was cut, where the timelapse is, how much shorter) and the steps with an estimate of the time left. On the right: the Claude Code chat right in the window — ask for changes and the app keeps every version of the video.\n\n" +
        "Videos made of several files (30-1, 30-2…), your own materials — images, music, inserts. For YouTube: three title options, a description with chapters and tags, one-click upload to your channel, vertical Shorts from the best moments.\n\n" +
        "Night queue: tick the episodes, pick a time — everything is edited by morning. The app notices new OBS recordings, watches your disk space and sends notifications to Windows and your phone (ntfy).\n\n" +
        "The installer sets up everything it needs: ffmpeg, Python, Whisper speech recognition and the editing skill. The app runs in its own window, updates with one click and watches memory: if it runs low, editing stops by itself instead of freezing the PC. The interface comes in 7 languages.",
    },
    category: { ru: "Видео", en: "Video" },
    tags: { ru: ["Claude Code", "OBS", "Монтаж", "YouTube", "Прохождения"], en: ["Claude Code", "OBS", "Video editing", "YouTube", "Walkthroughs"] },
    colors: ["#14121f", "#ffd23f"],
    icon: "assets/projects/walkthrough-studio/icon.svg",
    cover: "assets/projects/walkthrough-studio/cover.svg",
    // Скриншоты сняты на обоих языках интерфейса — показываем на языке посетителя.
    screenshots: {
      ru: [
        { src: "assets/projects/walkthrough-studio/pc-ru-1-episodes.jpg", caption: "Эпизоды, серии игр и общая статистика" },
        { src: "assets/projects/walkthrough-studio/pc-ru-2-workspace.jpg", caption: "Рабочее пространство: видео и статистика монтажа слева, Claude Code справа" },
        { src: "assets/projects/walkthrough-studio/pc-ru-3-youtube.jpg", caption: "Названия, описание с главами и теги для YouTube" },
        { src: "assets/projects/walkthrough-studio/pc-ru-4-create.jpg", caption: "Новый эпизод: запись OBS, игра и часть подставляются сами" },
        { src: "assets/projects/walkthrough-studio/pc-ru-5-queue.jpg", caption: "Очередь на ночь" },
      ],
      en: [
        { src: "assets/projects/walkthrough-studio/pc-en-1-episodes.jpg", caption: "Episodes, game series and overall stats" },
        { src: "assets/projects/walkthrough-studio/pc-en-2-workspace.jpg", caption: "Workspace: video and edit stats on the left, Claude Code on the right" },
        { src: "assets/projects/walkthrough-studio/pc-en-3-youtube.jpg", caption: "YouTube titles, description with chapters and tags" },
        { src: "assets/projects/walkthrough-studio/pc-en-4-create.jpg", caption: "New episode: the OBS recording, game and part are filled in for you" },
        { src: "assets/projects/walkthrough-studio/pc-en-5-queue.jpg", caption: "Night queue" },
      ],
    },
    featured: true,
    version: "1.0.14",
    updated: "2026-12-23",
    released: "2026-12-23T23:10",
    downloads: {
      windows: { url: RELEASES + "walkthrough-studio-v1.0.14/WalkthroughStudio-Setup-1.0.14.exe", size: "11 МБ", file: "WalkthroughStudio-Setup-1.0.14.exe" },
    },
    requirements: {
      windows: {
        ru: ["Windows 10 / 11 (64-bit)", "Подписка Claude с доступом к Claude Code", "Записи из OBS", "Остальное (ffmpeg, Python, Whisper) установщик поставит сам", "Права администратора не нужны"],
        en: ["Windows 10 / 11 (64-bit)", "A Claude subscription with Claude Code access", "Recordings from OBS", "Everything else (ffmpeg, Python, Whisper) is installed for you", "No administrator rights required"],
      },
    },
    changelog: [
      {
        version: "1.0.14",
        date: "2026-12-23",
        downloads: {
          windows: { url: RELEASES + "walkthrough-studio-v1.0.14/WalkthroughStudio-Setup-1.0.14.exe", size: "11 МБ", file: "WalkthroughStudio-Setup-1.0.14.exe" },
        },
        notes: {
          ru: ["Исправлены зависания компьютера при монтаже длинных записей: память расходуется в десятки раз меньше", "Защита памяти: если её не хватает, монтаж останавливается сам и потом продолжается с того же места", "Своё окно программы вместо окна Microsoft Edge", "Обновление в одну кнопку: скачивается, проверяется и ставится само", "Предупреждение о нехватке памяти; программа меньше нагружает компьютер в фоне"],
          en: ["Fixed PC freezes when editing long recordings: dozens of times less memory used", "Memory guard: if memory runs low, editing stops by itself and later continues from the same point", "Its own app window instead of a Microsoft Edge window", "One-click updates: downloaded, verified and installed automatically", "Low-memory warning; lighter background load on the PC"],
        },
      },
      {
        version: "1.0.13",
        date: "2026-12-17",
        downloads: {
          windows: { url: RELEASES + "walkthrough-studio-v1.0.13/WalkthroughStudio-Setup-1.0.13.exe", size: "10 МБ", file: "WalkthroughStudio-Setup-1.0.13.exe" },
        },
        notes: {
          ru: ["Выбор плейлиста или создание нового при загрузке на YouTube", "Кнопка «Сделать Shorts» (1–5) у любого готового видео", "Кнопка «Попросить Claude» — тексты для YouTube одним нажатием", "Загрузка на YouTube для всех готовых эпизодов", "Очередь на ночь стала проще: подсказка в 3 шага, всё отмечено сразу"],
          en: ["Pick a playlist or create a new one when uploading to YouTube", "“Make Shorts” button (1–5) for any finished video", "“Ask Claude” button — YouTube texts in one click", "YouTube upload for every finished episode", "Simpler night queue: 3-step guide, everything ticked by default"],
        },
      },
      {
        version: "1.0.10",
        date: "2026-12-17",
        downloads: {
          windows: { url: RELEASES + "walkthrough-studio-v1.0.10/WalkthroughStudio-Setup-1.0.10.exe", size: "10 МБ", file: "WalkthroughStudio-Setup-1.0.10.exe" },
        },
        notes: {
          ru: ["Первый релиз на сайте", "Монтаж записей OBS чатом Claude Code прямо в окне", "Тексты для YouTube, загрузка на канал и Shorts", "Очередь на ночь, автоподхват новых записей, место на диске", "Уведомления в Windows и ntfy, 7 языков, автообновление"],
          en: ["First release on the site", "Edit OBS recordings with the Claude Code chat right in the window", "YouTube texts, channel upload and Shorts", "Night queue, new recording detection, disk space", "Windows and ntfy notifications, 7 languages, auto-update"],
        },
      },
    ],
  },
  {
    id: "lumovibe",
    title: "Vibe Sound",
    short: {
      ru: "Бесплатный музыкальный плеер: найдите трек — он заиграет через пару секунд. «Моя волна», тексты, офлайн.",
      en: "A free music player: find a track and it plays in a couple of seconds. My Wave, lyrics, offline.",
    },
    description: {
      ru:
        "Vibe Sound — бесплатный музыкальный плеер для телефона и компьютера. Найдите трек по названию или вставьте ссылку — из YouTube, YouTube Music, Spotify и других сервисов: музыка заиграет через пару секунд. Понравившееся одним нажатием скачивается и потом играет без интернета, а если связь пропала посреди потока, плеер сам включит похожие скачанные треки.\n\n" +
        "«Моя волна» под настроение, «Микс дня» и подборки по вашим вкусам, радио по любому треку, страницы исполнителей, тексты песен, импорт плейлистов из Spotify. Дизлайк убирает трек из подборок.\n\n" +
        "Звук: 10-полосный эквалайзер с пресетами и своими настройками, выравнивание громкости, плавные переходы без пауз, скорость и тон. Волны вокруг обложки чувствуют всю песню — тихий куплет, дроп, голос и удары, а в стиле «Инструменты» каждая линия следит за своим инструментом. Есть будильник с музыкой, таймер сна и режим «В машине».\n\n" +
        "Библиотека, плейлисты и лайки синхронизируются между телефоном и ПК через ваш аккаунт Google, а начатый трек можно продолжить на другом устройстве с того же места. Поделитесь треком ссылкой или QR-кодом — у кого стоит Vibe Sound, она откроется прямо в приложении. Интерфейс на русском и английском.",
      en:
        "Vibe Sound is a free music player for your phone and PC. Search for a track by name or paste a link — from YouTube, YouTube Music, Spotify and other services: the music starts in a couple of seconds. Anything you like downloads with one tap and then plays offline, and if the connection drops mid-stream, the player switches to similar downloaded tracks.\n\n" +
        "My Wave for every mood, a Daily Mix and picks for your taste, radio from any track, artist pages, lyrics, Spotify playlist import. A dislike keeps a track out of your mixes.\n\n" +
        "Sound: a 10-band equalizer with presets and your own custom curves, volume normalization, gapless playback and crossfade, speed and pitch. The waves around the cover follow the whole song — quiet verses, drops, vocals and hits — and in the Instruments style each line follows its own instrument. There's also a music alarm, a sleep timer and a car mode.\n\n" +
        "Your library, playlists and likes sync between phone and PC with your Google account, and a track you started can be continued on another device from the same spot. Share a track with a link or QR code — if the other person has Vibe Sound, it opens right in the app. Interface in English and Russian.",
    },
    category: { ru: "Музыка", en: "Music" },
    tags: { ru: ["Плеер", "Офлайн", "Плейлисты", "Тексты песен", "Моя волна"], en: ["Player", "Offline", "Playlists", "Lyrics", "My Wave"] },
    colors: ["#2a1352", "#FF4F8B"],
    icon: "assets/projects/lumovibe/icon.svg",
    cover: "assets/projects/lumovibe/cover.svg",
    // Скриншоты сняты на обоих языках интерфейса — показываем на языке посетителя.
    screenshots: {
      ru: [
        { src: "assets/projects/lumovibe/pc-ru-1-home.jpg", caption: "Главная: «Моя волна», «Микс дня» и подборки" },
        { src: "assets/projects/lumovibe/pc-ru-2-player.jpg", caption: "Плеер и очередь — обложка двигается в такт музыке" },
        { src: "assets/projects/lumovibe/pc-ru-3-search.jpg", caption: "Поиск по названию или ссылке" },
        { src: "assets/projects/lumovibe/pc-ru-4-artist.jpg", caption: "Страница исполнителя: альбомы и похожие артисты" },
        { src: "assets/projects/lumovibe/pc-ru-5-library.jpg", caption: "Библиотека: скачанное и треки на устройстве" },
        { src: "assets/projects/lumovibe/pc-ru-6-sound.jpg", caption: "Звук: эквалайзер, скорость, переходы без пауз" },
        { src: "assets/projects/lumovibe/phone-ru-1-foryou.jpg", caption: "Android: «Для вас» — «Моя волна» и «Микс дня»", phone: true },
        { src: "assets/projects/lumovibe/phone-ru-2-stats.jpg", caption: "Android: статистика прослушиваний за 30 дней", phone: true },
        { src: "assets/projects/lumovibe/phone-ru-3-library.jpg", caption: "Android: библиотека", phone: true },
        { src: "assets/projects/lumovibe/phone-ru-4-playlists.jpg", caption: "Android: плейлисты и импорт", phone: true },
        { src: "assets/projects/lumovibe/phone-1-player.jpg", caption: "Android: плеер", phone: true },
      ],
      en: [
        { src: "assets/projects/lumovibe/pc-en-1-home.jpg", caption: "Home: My Wave, Daily Mix and picks for you" },
        { src: "assets/projects/lumovibe/pc-en-2-player.jpg", caption: "Player and queue — the cover moves to the beat" },
        { src: "assets/projects/lumovibe/pc-en-3-search.jpg", caption: "Search by name or link" },
        { src: "assets/projects/lumovibe/pc-en-4-artist.jpg", caption: "Artist page: albums and similar artists" },
        { src: "assets/projects/lumovibe/pc-en-5-library.jpg", caption: "Library: downloads and tracks on the device" },
        { src: "assets/projects/lumovibe/pc-en-6-sound.jpg", caption: "Sound: equalizer, speed, gapless transitions" },
        { src: "assets/projects/lumovibe/phone-en-1-foryou.jpg", caption: "Android: For you — My Wave and Daily Mix", phone: true },
        { src: "assets/projects/lumovibe/phone-en-2-stats.jpg", caption: "Android: your last 30 days of listening", phone: true },
        { src: "assets/projects/lumovibe/phone-en-3-library.jpg", caption: "Android: library", phone: true },
        { src: "assets/projects/lumovibe/phone-en-4-playlists.jpg", caption: "Android: playlists and import", phone: true },
        { src: "assets/projects/lumovibe/phone-1-player.jpg", caption: "Android: player", phone: true },
        { src: "assets/projects/lumovibe/phone-en-5-lyrics.jpg", caption: "Android: lyrics right in the player", phone: true },
      ],
    },
    featured: true,
    version: "1.1.4",
    updated: "2026-12-30",
    released: "2026-12-30T18:30",
    downloads: {
      windows: { url: RELEASES + "vibesound-v1.1.4/VibeSound-Setup-1.1.4.exe", size: "102 МБ", file: "VibeSound-Setup-1.1.4.exe" },
      android: { url: RELEASES + "vibesound-v1.1.4/VibeSound.apk", size: "69 МБ", file: "VibeSound.apk" },
    },
    extraFiles: [
      {
        platform: "android",
        label: { ru: "APK для старых 32-битных телефонов", en: "APK for older 32-bit phones" },
        url: RELEASES + "vibesound-v1.1.4/VibeSound-old-32bit-phones.apk",
        size: "62 МБ",
        file: "VibeSound-old-32bit-phones.apk",
      },
    ],
    requirements: {
      windows: {
        ru: [
          "Windows 10 / 11 (64-bit)",
          "Java уже внутри — ничего доустанавливать не нужно",
          "Интернет при первом запуске: скачается yt-dlp (~15 МБ) и, если нет VLC, портативный VLC (~45 МБ)",
        ],
        en: [
          "Windows 10 / 11 (64-bit)",
          "Java is bundled — nothing else to install",
          "Internet on first launch: yt-dlp (~15 MB) and, if VLC is missing, portable VLC (~45 MB) are downloaded",
        ],
      },
      android: {
        ru: ["Android 8.0 и выше", "Первый поиск занимает несколько секунд — распаковывается yt-dlp"],
        en: ["Android 8.0 or newer", "The first search takes a few seconds while yt-dlp is unpacked"],
      },
    },
    changelog: [
      {
        version: "1.1.4",
        date: "2026-12-30",
        downloads: {
          windows: { url: RELEASES + "vibesound-v1.1.4/VibeSound-Setup-1.1.4.exe", size: "102 МБ", file: "VibeSound-Setup-1.1.4.exe" },
          android: { url: RELEASES + "vibesound-v1.1.4/VibeSound.apk", size: "69 МБ", file: "VibeSound.apk" },
        },
        extraFiles: [
          {
            platform: "android",
            label: { ru: "APK для старых 32-битных телефонов", en: "APK for older 32-bit phones" },
            url: RELEASES + "vibesound-v1.1.4/VibeSound-old-32bit-phones.apk",
            size: "62 МБ",
            file: "VibeSound-old-32bit-phones.apk",
          },
        ],
        notes: {
          ru: [
            {
              title: "Исправлено",
              items: [
                "Когда пропадает интернет, приложение пишет «Нет соединения с интернетом» и само пробует загрузить трек снова",
                "Android: запрос к YouTube, упавший с «Network is unreachable», повторяется по IPv4",
              ],
            },
          ],
          en: [
            {
              title: "Fixed",
              items: [
                "When the connection drops, the app says \"No internet connection\" and retries loading the track on its own",
                "Android: a YouTube request that fails with \"Network is unreachable\" is retried over IPv4",
              ],
            },
          ],
        },
      },
      {
        version: "1.1.3",
        date: "2026-12-30",
        downloads: {
          windows: { url: RELEASES + "vibesound-v1.1.3/VibeSound-Setup-1.1.3.exe", size: "102 МБ", file: "VibeSound-Setup-1.1.3.exe" },
          android: { url: RELEASES + "vibesound-v1.1.3/VibeSound.apk", size: "69 МБ", file: "VibeSound.apk" },
        },
        extraFiles: [
          {
            platform: "android",
            label: { ru: "APK для старых 32-битных телефонов", en: "APK for older 32-bit phones" },
            url: RELEASES + "vibesound-v1.1.3/VibeSound-old-32bit-phones.apk",
            size: "62 МБ",
            file: "VibeSound-old-32bit-phones.apk",
          },
        ],
        notes: {
          ru: [
            {
              title: "Исправлено",
              items: ["«Source error — Response code: 403» после переустановки на Android: yt-dlp теперь обновляется и в этом случае"],
            },
          ],
          en: [
            {
              title: "Fixed",
              items: ["\"Source error — Response code: 403\" after reinstalling on Android: yt-dlp now updates in that case too"],
            },
          ],
        },
      },
      {
        version: "1.1.2",
        date: "2026-12-30",
        downloads: {
          windows: { url: RELEASES + "vibesound-v1.1.2/VibeSound-Setup-1.1.2.exe", size: "102 МБ", file: "VibeSound-Setup-1.1.2.exe" },
          android: { url: RELEASES + "vibesound-v1.1.2/VibeSound.apk", size: "69 МБ", file: "VibeSound.apk" },
        },
        extraFiles: [
          {
            platform: "android",
            label: { ru: "APK для старых 32-битных телефонов", en: "APK for older 32-bit phones" },
            url: RELEASES + "vibesound-v1.1.2/VibeSound-old-32bit-phones.apk",
            size: "62 МБ",
            file: "VibeSound-old-32bit-phones.apk",
          },
        ],
        notes: {
          ru: [
            {
              title: "Исправлено",
              items: [
                "«Source error — Response code: 403»: музыка снова играет",
                "yt-dlp проверяет обновления каждый день (Android и Windows), а если YouTube откажет, приложение само обновит его и попробует снова",
              ],
            },
          ],
          en: [
            {
              title: "Fixed",
              items: [
                "\"Source error — Response code: 403\": music plays again",
                "yt-dlp is checked for updates daily (Android and Windows), and if YouTube refuses a stream, the app updates it and retries on its own",
              ],
            },
          ],
        },
      },
      {
        version: "1.1.1",
        date: "2026-12-21",
        downloads: {
          windows: { url: RELEASES + "vibesound-v1.1.1/VibeSound-Setup-1.1.1.exe", size: "102 МБ", file: "VibeSound-Setup-1.1.1.exe" },
          android: { url: RELEASES + "vibesound-v1.1.1/VibeSound.apk", size: "68 МБ", file: "VibeSound.apk" },
        },
        extraFiles: [
          {
            platform: "android",
            label: { ru: "APK для старых 32-битных телефонов", en: "APK for older 32-bit phones" },
            url: RELEASES + "vibesound-v1.1.1/VibeSound-old-32bit-phones.apk",
            size: "62 МБ",
            file: "VibeSound-old-32bit-phones.apk",
          },
        ],
        notes: {
          ru: [
            { title: "Новое имя", items: ["LumoVibe теперь называется Vibe Sound: новое имя и новая иконка", "Библиотека, плейлисты и настройки остаются на месте"] },
            {
              title: "Исправлено",
              items: [
                "Приложение больше не закрывается само при поиске и переключении треков",
                "«Source error» на новых телефонах: yt-dlp теперь обновляется сам, и музыка снова играет",
              ],
            },
            {
              title: "Новое",
              items: [
                "Автообновления: приложение само предложит новую версию (Windows и Android)",
                "Голосовой поиск (Android)",
                "История прослушиваний: Музыка → История",
                "Новый установщик для Windows",
                "После сбоя можно скопировать отчёт об ошибке; журнал ошибок — в Настройки → О приложении",
              ],
            },
          ],
          en: [
            { title: "New name", items: ["LumoVibe is now Vibe Sound: a new name and a new icon", "Your library, playlists and settings stay where they are"] },
            {
              title: "Fixed",
              items: [
                "The app no longer closes by itself while searching or switching tracks",
                "\"Source error\" on new phones: yt-dlp now updates itself, so music plays again",
              ],
            },
            {
              title: "New",
              items: [
                "Automatic updates: the app offers new versions by itself (Windows and Android)",
                "Voice search (Android)",
                "Listening history: Music → History",
                "A new Windows installer",
                "After a crash you can copy an error report; the error log is in Settings → About",
              ],
            },
          ],
        },
      },
      {
        version: "1.1.0",
        date: "2026-11-24",
        downloads: {
          windows: { url: RELEASES + "lumovibe-v1.1.0/LumoVibe-Setup-1.1.0.exe", size: "91 МБ", file: "LumoVibe-Setup-1.1.0.exe" },
          android: { url: RELEASES + "lumovibe-v1.1.0/LumoVibe.apk", size: "68 МБ", file: "LumoVibe.apk" },
        },
        extraFiles: [
          {
            platform: "android",
            label: { ru: "APK для старых 32-битных телефонов", en: "APK for older 32-bit phones" },
            url: RELEASES + "lumovibe-v1.1.0/LumoVibe-old-32bit-phones.apk",
            size: "62 МБ",
            file: "LumoVibe-old-32bit-phones.apk",
          },
        ],
        notes: {
          ru: [
            {
              title: "Звук и эквалайзер",
              items: [
                "Новый 10-полосный эквалайзер (32 Гц – 16 кГц): график показывает реальную кривую звука, а не просто соединённые точки",
                "Точки на графике можно тянуть мышью или пальцем, двойной тап возвращает полосу в ноль",
                "Свои эквалайзеры: можно создать, переименовать, сбросить и удалить. Если начать править встроенный пресет, автоматически создаётся «Мой эквалайзер»",
                "Новые пресеты: Бас, Тихо, Хип-хоп, Электроника, Рок, Вокал, Акустика, Классика, Детализация, Мягко",
                "Эквалайзер одинаково звучит на телефоне и на компьютере, а автоматический предусилитель не даёт звуку хрипеть",
              ],
            },
            {
              title: "Анимация под музыку",
              items: [
                "Волны вокруг обложки чувствуют всю песню: тихий куплет выглядит тихим, дроп и громкий припев раздувают волны всё время, пока звучат, вокал держит волны в движении, удары толкают обложку",
                "На компьютере волны и обложка теперь двигаются в такт реальному звуку",
                "Новый стиль волн «Инструменты»: обложка реагирует на бочку, ближняя линия на барабаны, средняя на ведущий инструмент, дальняя на голос",
              ],
            },
            {
              title: "Без интернета",
              items: [
                "Если пропал интернет, а трек не скачан, играют похожие скачанные треки (те же исполнители, похожие подборки, то, что вы слушали вместе)",
                "Когда интернет возвращается, текущая песня доигрывает, и плеер возвращается в прежний плейлист или рекомендации на то же место",
              ],
            },
            {
              title: "Интерфейс",
              items: [
                "Новые настройки: разделы с иконками и текущим состоянием, каждый открывается отдельной страницей",
                "Отдельный раздел «Анимация» с выбором стиля волн",
                "Во всех меню нормальные иконки вместо эмодзи",
                "На телефоне обложка в плеере стала крупнее: кнопки компактнее, а «Далее» сжато в одну строку",
              ],
            },
            {
              title: "Исправления",
              items: ["На компьютере звук больше не пропадает на целый трек, когда система сильно нагружена (например, с USB-гарнитурой)"],
            },
          ],
          en: [
            {
              title: "Sound and equalizer",
              items: [
                "New 10-band equalizer (32 Hz – 16 kHz) whose graph shows the real sound curve",
                "Drag the dots to shape the sound; double-tap puts a band back to zero",
                "Custom equalizers: create, rename, reset and delete. Editing a built-in preset creates “My EQ” automatically",
                "New presets: Bass, Low volume, Hip-hop, Electronic, Rock, Vocal, Acoustic, Classical, Detail, Soft",
                "The equalizer sounds the same on phone and PC, with an automatic preamp so it never distorts",
              ],
            },
            {
              title: "Music-reactive visuals",
              items: [
                "The waves around the cover follow the whole song: quiet verses look quiet, drops and loud choruses swell the waves for as long as they last, vocals keep them moving, hits punch the cover",
                "On PC the waves and the cover now move to the actual sound",
                "New “Instruments” wave style: the cover reacts to the kick, the inner line to drums, the middle one to the lead instrument, the outer one to the voice",
              ],
            },
            {
              title: "Offline",
              items: [
                "When the connection drops and the track isn't downloaded, similar downloaded tracks play (same artists, related mixes, what you listened to together)",
                "When the connection is back, the current song finishes and the player returns to your playlist or recommendations where it left off",
              ],
            },
            {
              title: "Interface",
              items: [
                "Redesigned settings: sections with icons and their current state, each opening as its own page",
                "New “Animation” section with the wave style choice",
                "Proper icons instead of emoji in every menu",
                "Bigger cover in the phone player thanks to compact controls and a one-line “Up next”",
              ],
            },
            {
              title: "Fixes",
              items: ["On PC the sound no longer goes silent for a whole track when the system is under heavy load (for example, with a USB headset)"],
            },
          ],
        },
      },
      {
        version: "1.0.0",
        date: "2026-11-21",
        downloads: {
          windows: { url: RELEASES + "lumovibe-v1.0.0/LumoVibe-Setup-1.0.0.exe", size: "91 МБ", file: "LumoVibe-Setup-1.0.0.exe" },
          android: { url: RELEASES + "lumovibe-v1.0.0/LumoVibe.apk", size: "68 МБ", file: "LumoVibe.apk" },
        },
        extraFiles: [
          {
            platform: "android",
            label: { ru: "APK для старых 32-битных телефонов", en: "APK for older 32-bit phones" },
            url: RELEASES + "lumovibe-v1.0.0/LumoVibe-old-32bit-phones.apk",
            size: "62 МБ",
            file: "LumoVibe-old-32bit-phones.apk",
          },
        ],
        notes: {
          ru: [
            "Первый релиз",
            "Поиск и мгновенное воспроизведение, офлайн-загрузки, плейлисты и импорт из Spotify",
            "«Моя волна», «Микс дня», радио, дизлайки и страницы исполнителей",
            "Эквалайзер, выравнивание громкости, переходы без пауз, тексты песен",
            "Синхронизация через Google и продолжение на другом устройстве",
            "Ссылки и QR-коды на треки, открытие ссылок YouTube и Spotify",
            "Русский и английский интерфейс",
          ],
          en: [
            "First release",
            "Search with instant playback, offline downloads, playlists and Spotify import",
            "My Wave, Daily Mix, radio, dislikes and artist pages",
            "Equalizer, volume normalization, gapless playback, lyrics",
            "Google sync and continue on another device",
            "Track links and QR codes, opens YouTube and Spotify links",
            "English and Russian interface",
          ],
        },
      },
    ],
  },
  {
    id: "project-manager",
    title: "Claude Workspace",
    short: {
      ru: "Рабочее место для вайб-кодинга: файлы, Claude Code, терминал и Godot в одном окне — со всеми вашими проектами.",
      en: "A workspace for vibe coding: files, Claude Code, a terminal and Godot in one window — with all your projects.",
    },
    description: {
      ru:
        "Claude Workspace — новая версия «Менеджера проектов». Теперь это целое рабочее место: слева — файлы и инструменты, в центре — редактор и терминал, справа — Claude Code прямо в окне. Всё в одном окне, без переключений.\n\n" +
        "Начинается всё с лаунчера: поиск, «Продолжить» для последнего проекта и карточки с иконками. Enter — открыть, Shift+Enter — открыть и сразу запустить Claude, Ctrl+1…9 — сразу в нужный проект.\n\n" +
        "Слева девять инструментов: файлы с git-статусами, карта проекта (точки-шаги: наведение — название, клик — что делает шаг и кнопка «Claude, сделай этот шаг»), поиск по всему проекту, git с диффами и коммитом, запуск команд (npm, Python, .bat, игра в Godot по F5), браузер с превью localhost, Godot со сценами, библиотека промптов и заметки.\n\n" +
        "Для Godot-проектов редактор открывается сам. У проекта может быть несколько категорий, иконка подбирается из папки, её можно обрезать прямо в окне.\n\n" +
        "Горячие клавиши для всего (Ctrl+K — палитра команд), 11 языков интерфейса, анимированный установщик. Без аккаунтов и интернета: список проектов хранится локально.",
      en:
        "Claude Workspace is the new version of Project Manager. It's now a whole workspace: files and tools on the left, an editor and terminal in the middle, and Claude Code right in the window on the right. Everything in one window, no switching.\n\n" +
        "It starts with a launcher: search, “Continue” for your last project and cards with icons. Enter opens a project, Shift+Enter opens it and starts Claude, Ctrl+1…9 jumps straight in.\n\n" +
        "Nine tools on the left: files with git status, a project map (steps as dots: hover for the name, click for what the step does and a “Claude, do this step” button), project-wide search, git with diffs and commit, run commands (npm, Python, .bat, run a Godot game with F5), a browser with localhost preview, Godot with scenes, a prompt library and notes.\n\n" +
        "Godot projects open the editor automatically. A project can have several categories, and its icon is picked up from the folder — crop it right in the window.\n\n" +
        "Keyboard shortcuts for everything (Ctrl+K opens the command palette), 11 interface languages, an animated installer. No accounts, no internet: your project list stays on your PC.",
    },
    category: { ru: "Для разработчиков", en: "Developer tools" },
    tags: { ru: ["Claude Code", "Вайб-кодинг", "Godot", "Терминал", "Проекты"], en: ["Claude Code", "Vibe coding", "Godot", "Terminal", "Projects"] },
    colors: ["#14102a", "#7c5cff"],
    icon: "assets/projects/project-manager/icon.png",
    cover: "assets/projects/project-manager/cover.png",
    screenshots: {
      ru: [
        { src: "assets/projects/project-manager/pc-ru-1-launcher.jpg", caption: "Лаунчер: поиск, «Продолжить» и все проекты" },
        { src: "assets/projects/project-manager/pc-ru-2-map.jpg", caption: "Рабочее место: карта проекта слева, Claude справа" },
        { src: "assets/projects/project-manager/setup-ru.png", caption: "Установщик на 11 языках" },
      ],
      en: [
        { src: "assets/projects/project-manager/pc-en-1-launcher.jpg", caption: "Launcher: search, “Continue” and all your projects" },
        { src: "assets/projects/project-manager/pc-en-2-map.jpg", caption: "Workspace: project map on the left, Claude on the right" },
        { src: "assets/projects/project-manager/setup-ru.png", caption: "The installer speaks 11 languages" },
      ],
    },
    featured: true,
    version: "2.0.2",
    updated: "2026-12-30",
    released: "2026-12-30T23:13",
    downloads: {
      windows: { url: RELEASES + "claude-workspace-v2.0.2/ClaudeWorkspace-Setup-2.0.2.exe", size: "13 МБ", file: "ClaudeWorkspace-Setup-2.0.2.exe" },
    },
    requirements: {
      windows: {
        ru: ["Windows 10 / 11 (64-bit)", "WebView2 (уже есть в Windows 10 / 11)", "Установленный Claude Code", "Необязательно: Godot, git, VS Code", "Права администратора не нужны"],
        en: ["Windows 10 / 11 (64-bit)", "WebView2 (built into Windows 10 / 11)", "Claude Code installed", "Optional: Godot, git, VS Code", "No administrator rights required"],
      },
    },
    changelog: [
      {
        version: "2.0.2",
        date: "2026-12-30",
        downloads: {
          windows: { url: RELEASES + "claude-workspace-v2.0.2/ClaudeWorkspace-Setup-2.0.2.exe", size: "13 МБ", file: "ClaudeWorkspace-Setup-2.0.2.exe" },
        },
        notes: {
          ru: ["Своё окно программы вместо окна Microsoft Edge: своя иконка и кнопка на панели задач", "Повторный запуск показывает уже открытое окно", "Перед закрытием спрашивает, если идут сессии или есть несохранённые правки"],
          en: ["The app has its own window instead of a Microsoft Edge one, with its own icon and taskbar button", "Opening it again brings up the window you already have", "Asks before closing if sessions are running or edits are unsaved"],
        },
      },
      {
        version: "2.0.1",
        date: "2026-12-30",
        downloads: {
          windows: { url: RELEASES + "claude-workspace-v2.0.1/ClaudeWorkspace-Setup-2.0.1.exe", size: "13 МБ", file: "ClaudeWorkspace-Setup-2.0.1.exe" },
        },
        notes: {
          ru: ["Новый выбор папки прямо в окне вместо старого диалога Windows", "Предложения: новые папки рядом с вашими проектами — добавляются в один клик", "Поиск, вставка пути, быстрые места и создание папки", "Всё управляется с клавиатуры"],
          en: ["A new folder picker inside the app instead of the old Windows dialog", "Suggestions: new folders next to your projects, one click to pick", "Search, path pasting, quick places and creating folders", "Full keyboard control"],
        },
      },
      {
        version: "2.0.0",
        date: "2026-12-21",
        downloads: {
          windows: { url: RELEASES + "claude-workspace-v2.0.0/ClaudeWorkspace-Setup-2.0.0.exe", size: "13 МБ", file: "ClaudeWorkspace-Setup-2.0.0.exe" },
        },
        notes: {
          ru: ["Новое имя и иконка: Claude Workspace", "Всё в одном окне: файлы, редактор, терминал и Claude Code", "Лаунчер проектов вместо постоянного списка", "Девять инструментов слева: карта проекта, поиск, git, запуск, браузер, Godot, промпты, заметки", "Godot открывается сам для Godot-проектов", "Несколько категорий у проекта, автопоиск и обрезка иконки", "11 языков, горячие клавиши, новый установщик"],
          en: ["New name and icon: Claude Workspace", "Everything in one window: files, editor, terminal and Claude Code", "A project launcher instead of a permanent list", "Nine tools on the left: project map, search, git, run, browser, Godot, prompts, notes", "Godot opens automatically for Godot projects", "Several categories per project, automatic icon search and cropping", "11 languages, keyboard shortcuts, a new installer"],
        },
      },
      {
        version: "1.0.0",
        date: "2026-11-18",
        downloads: {
          windows: { url: RELEASES + "project-manager-v1.0.0/ProjectManager-Setup-1.0.0.exe", size: "15 МБ", file: "ProjectManager-Setup-1.0.0.exe" },
        },
        notes: {
          ru: ["Первый релиз", "Запуск Claude Code в папке проекта одним кликом", "Автоопределение типа проекта и обложки", "Группировка, сортировка и поиск"],
          en: ["First release", "Launch Claude Code in a project folder with one click", "Automatic project type and cover detection", "Grouping, sorting and search"],
        },
      },
    ],
  },
  {
    id: "syfl",
    title: "SYFL",
    short: {
      ru: "Send Your Files Locally — передача файлов между ПК и телефоном без интернета.",
      en: "Send Your Files Locally — transfer files between your PC and phone without the internet.",
    },
    description: {
      ru:
        "SYFL (Send Your Files Locally) передаёт файлы, папки и текст между компьютером и телефоном напрямую — без интернета, облаков и регистрации. Достаточно, чтобы устройства были в одной сети или соединены кабелем.\n\n" +
        "Три канала связи, выбираются автоматически: Wi-Fi / точка доступа телефона, USB-модем и USB-туннель через adb (самый быстрый и стабильный). Устройства находят друг друга сами, а если нет — можно подключиться по QR-коду или ввести адрес вручную.\n\n" +
        "На Windows файлы можно просто перетащить в окно. Есть мастер настройки файрвола и типа сети, пошаговые инструкции по включению отладки по USB, а нужные инструменты adb приложение скачает само.\n\n" +
        "На Android SYFL есть в меню «Поделиться»: фото, видео, файлы, ссылки и текст отправляются на ПК из любого приложения.\n\n" +
        "Три стиля интерфейса на выбор: «Карточки», «Карта связи» и «Терминал». 11 языков: английский, русский, украинский, нидерландский, немецкий, испанский, французский, итальянский, португальский, польский и турецкий.",
      en:
        "SYFL (Send Your Files Locally) sends files, folders and text between your computer and phone directly — no internet, no cloud, no sign-up. The devices just need to be on the same network or connected with a cable.\n\n" +
        "Three connection channels, chosen automatically: Wi-Fi / phone hotspot, USB tethering and a USB tunnel via adb (the fastest and most stable). Devices find each other on their own; if not, connect with a QR code or enter the address manually.\n\n" +
        "On Windows you can simply drag files into the window. There's a firewall and network-type setup wizard, step-by-step USB debugging instructions, and the app downloads the adb tools it needs by itself.\n\n" +
        "On Android, SYFL is in the Share menu: send photos, videos, files, links and text to your PC from any app.\n\n" +
        "Three interface styles to choose from: “Cards”, “Link map” and “Terminal”. 11 languages: English, Russian, Ukrainian, Dutch, German, Spanish, French, Italian, Portuguese, Polish and Turkish.",
    },
    category: { ru: "Утилита", en: "Utility" },
    tags: { ru: ["Передача файлов", "Без интернета", "Wi-Fi", "USB"], en: ["File transfer", "Offline", "Wi-Fi", "USB"] },
    colors: ["#0a1a2e", "#0175C2"],
    icon: "assets/projects/syfl/icon.svg",
    cover: "assets/projects/syfl/cover.svg",
    screenshots: [
      { src: "assets/projects/syfl/pc-1-cards.png", caption: { ru: "Стиль «Карточки»: устройства рядом и перетаскивание файлов", en: "“Cards” style: nearby devices and drag-and-drop" } },
      { src: "assets/projects/syfl/pc-2-text.png", caption: { ru: "Текст с телефона приходит прямо в окно", en: "Text from the phone arrives right in the window" } },
      { src: "assets/projects/syfl/pc-3-radar.png", caption: { ru: "Стиль «Карта связи»", en: "“Link map” style" } },
      { src: "assets/projects/syfl/pc-4-offer.png", caption: { ru: "Телефон хочет отправить файл — принять или отклонить", en: "The phone wants to send a file — accept or decline" } },
      { src: "assets/projects/syfl/pc-5-terminal.png", caption: { ru: "Стиль «Терминал»", en: "“Terminal” style" } },
      { src: "assets/projects/syfl/phone-1-radar.jpg", caption: { ru: "Android: карта связи и отправка на ПК", en: "Android: link map and sending to the PC" }, phone: true },
      { src: "assets/projects/syfl/phone-2-actions.jpg", caption: { ru: "Android: действия с устройством и проверка соединения", en: "Android: device actions and connection check" }, phone: true },
      { src: "assets/projects/syfl/phone-3-text.jpg", caption: { ru: "Android: отправка текста на компьютер", en: "Android: sending text to the computer" }, phone: true },
      { src: "assets/projects/syfl/phone-4-terminal.jpg", caption: { ru: "Android: стиль «Терминал»", en: "Android: “Terminal” style" }, phone: true },
    ],
    featured: true,
    version: "1.1.0",
    updated: "2026-12-21",
    released: "2026-12-21T01:08",
    downloads: {
      windows: { url: RELEASES + "syfl-v1.1.0/SYFL-Setup-1.1.0.exe", size: "13 МБ", file: "SYFL-Setup-1.1.0.exe" },
      android: { url: RELEASES + "syfl-v1.1.0/SYFL-android.apk", size: "68 МБ", file: "SYFL-android.apk" },
    },
    requirements: {
      windows: {
        ru: ["Windows 10 / 11 (64-bit)", "Права администратора не нужны; брандмауэр установщик может настроить сразу", "Для USB-туннеля — включённая отладка по USB на телефоне"],
        en: ["Windows 10 / 11 (64-bit)", "No admin rights needed; the installer can set up the firewall right away", "For the USB tunnel — USB debugging enabled on the phone"],
      },
      android: {
        ru: ["Android 7.0 и выше", "Доступ ко всем файлам — для отправки папок", "Камера — для сканирования QR-кода (необязательно)"],
        en: ["Android 7.0 or newer", "All-files access — to send folders", "Camera — to scan QR codes (optional)"],
      },
    },
    changelog: [
      {
        version: "1.1.0",
        date: "2026-12-21",
        downloads: {
          windows: { url: RELEASES + "syfl-v1.1.0/SYFL-Setup-1.1.0.exe", size: "13 МБ", file: "SYFL-Setup-1.1.0.exe" },
          android: { url: RELEASES + "syfl-v1.1.0/SYFL-android.apk", size: "68 МБ", file: "SYFL-android.apk" },
        },
        notes: {
          ru: ["«Поделиться» → SYFL на Android: отправка из любого приложения", "11 языков интерфейса (Настройки → Язык)", "Новый установщик для Windows: один файл, без прав администратора"],
          en: ["Share → SYFL on Android: send from any app", "11 interface languages (Settings → Language)", "A new Windows installer: a single file, no admin rights needed"],
        },
      },
      {
        version: "1.0.0",
        date: "2026-11-18",
        downloads: {
          windows: { url: RELEASES + "syfl-v1.0.0/SYFL-Setup-1.0.0.exe", size: "12 МБ", file: "SYFL-Setup-1.0.0.exe" },
          android: { url: RELEASES + "syfl-v1.0.0/SYFL-android.apk", size: "66 МБ", file: "SYFL-android.apk" },
        },
        notes: {
          ru: ["Первый релиз", "Передача файлов, папок и текста", "Каналы: Wi-Fi / хотспот, USB-модем, USB-туннель (adb)", "Подключение по QR-коду", "Три стиля интерфейса"],
          en: ["First release", "Transfer files, folders and text", "Channels: Wi-Fi / hotspot, USB tethering, USB tunnel (adb)", "Connect with a QR code", "Three interface styles"],
        },
      },
    ],
  },
];
