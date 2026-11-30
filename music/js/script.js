/* ================================================================
   اليوم التراثي السوداني — مشغل قوائم التشغيل الثمانية (script.js)
   ================================================================ */

const welcomeGreetings = [
  "حبابكم عشرة", "يا مرحب بيكم", "نورتونا", "مرحبتين حبابكم",
  "أهلين وسهلين", "الدار داركم", "شرفتونا", "انستنا", "حبابك مليون",
  "انست و شرفت", "شوب شوب", "ديهاني اتا", "لوتانينا", "كندي", "نابياوديا", "ماسكا فيونا"
];

const playlistsData = [
  {
    id: "01-mahmoud-abdel-aziz",
    number: "01",
    title: "محمود عبد العزيز - الأغنية الحديثة",
    shortTitle: "محمود عبد العزيز",
    folder: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/01-mahmoud-abdel-aziz/",
    songs: [
      { title: "الفات زمان", artist: "محمود عبد العزيز", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/01-mahmoud-abdel-aziz/al-fat-zaman.mp3" },
      { title: "زينوبة", artist: "محمود عبد العزيز", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/01-mahmoud-abdel-aziz/zanouba.mp3" },
      { title: "خوف الوجع", artist: "محمود عبد العزيز", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/01-mahmoud-abdel-aziz/khawf-al-wajaa.mp3" }
    ]
  },
  {
    id: "02-kordofan-darfur-tradition",
    number: "02",
    title: "تراث كردفان ودارفور وغرب السودان",
    shortTitle: "كردفان ودارفور",
    folder: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/02-kordofan-darfur-tradition/",
    songs: [
      { title: "ليمون بارا", artist: "عبد القادر سالم", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/02-kordofan-darfur-tradition/abdel-gadir-salim-lemoun-bara.mp3" },
      { title: "حلية يا بسامة", artist: "عبد القادر سالم", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/02-kordofan-darfur-tradition/abdel-gadir-salim-hiliya-ya-bassama.mp3" },
      { title: "زولي هووووي", artist: "عمر إحساس", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/02-kordofan-darfur-tradition/omar-ehsas-zooli-hoy.mp3" },
      { title: "تراث دارفوري (حمره)", artist: "عمر إحساس", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/02-kordofan-darfur-tradition/omar-ehsas-darfur-hamra.mp3" },
      { title: "ست الفريق", artist: "عبد الرحمن عبد الله", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/02-kordofan-darfur-tradition/abdel-rahman-abdallah-sit-al-fereeg.mp3" },
      { title: "شقيش", artist: "عبد الرحمن عبد الله", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/02-kordofan-darfur-tradition/abdel-rahman-abdallah-shageesh.mp3" },
      { title: "جبل مرة", artist: "خليل إسماعيل", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/02-kordofan-darfur-tradition/khalil-ismail-jabal-marra.mp3" },
      { title: "بسحروك يا حلوة", artist: "خليل إسماعيل", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/02-kordofan-darfur-tradition/khalil-ismail-bisahrook-ya-helwa.mp3" }
    ]
  },
  {
    id: "03-traditional-hamasa",
    number: "03",
    title: "أغاني الحماسة والتراث الشعبي",
    shortTitle: "الحماسة والتراث",
    folder: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/03-traditional-hamasa/",
    songs: [
      { title: "أنا ليهم بقول كلام", artist: "خلف الله حمد", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/03-traditional-hamasa/khalafalla-hamad-ana-lehom-bagool.mp3" },
      { title: "سنن البرامكة", artist: "خلف الله حمد", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/03-traditional-hamasa/khalafalla-hamad-sonan-al-baramka.mp3" },
      { title: "الكنداكة", artist: "خلف الله حمد", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/03-traditional-hamasa/khalafalla-hamad-al-kandaka.mp3" },
      { title: "عجبوني الليلة جو", artist: "حمد الريح والمجموعة", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/03-traditional-hamasa/hamad-alrayah-ajaboni-al-laila-jo.mp3" },
      { title: "باصات شندي قامن شايلات الشباب", artist: "البشرى جاد السيد", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/03-traditional-hamasa/al-bushra-gad-al-sayed-basaat-shendi.mp3" },
      { title: "ليه يا وزة ما بتعومي", artist: "البشرى جاد السيد", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/03-traditional-hamasa/al-bushra-gad-al-sayed-leeh-ya-wazza.mp3" }
    ]
  },
  {
    id: "04-national-patriotic",
    number: "04",
    title: "الأغاني الوطنية",
    shortTitle: "الأغاني الوطنية",
    folder: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/04-national-patriotic/",
    songs: [
      { title: "أنا سوداني", artist: "العطبراوي", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/04-national-patriotic/al-atbarawi-ana-soudani.mp3" },
      { title: "لن أحيد (نحن الشعوب الكادحون)", artist: "العطبراوي", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/04-national-patriotic/al-atbarawi-lan-aheed.mp3" },
      { title: "كانت أيام يا وطني", artist: "سيد خليفة", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/04-national-patriotic/sayed-khalifa-kanat-ayam-ya-watani.mp3" },
      { title: "مرحبتين بلدنا حبابا", artist: "سيد خليفة", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/04-national-patriotic/sayed-khalifa-marhabtain-baladna.mp3" },
      { title: "الفارس الجحجاح", artist: "سيد خليفة", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/04-national-patriotic/sayed-khalifa-al-faris-al-jahjah.mp3" },
      { title: "أرض الحبيب", artist: "الطيب عبد الله", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/04-national-patriotic/al-tayeb-abdallah-ard-al-habib.mp3" }
    ]
  },
  {
    id: "05-classic-golden-era",
    number: "05",
    title: "رواد العصر الذهبي",
    shortTitle: "رواد العصر الذهبي",
    folder: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/05-classic-golden-era/",
    songs: [
      { title: "إيكايجلي كمشكا (بالنوبية)", artist: "محمد وردي", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/05-classic-golden-era/mohammed-wardi-ikajili-kamashka.mp3" },
      { title: "شجن", artist: "عثمان حسين", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/05-classic-golden-era/osman-hussein-shajan.mp3" },
      { title: "من أجل حبي", artist: "عثمان حسين", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/05-classic-golden-era/osman-hussein-min-ajl-hubbi.mp3" },
      { title: "ود مدني", artist: "محمد الأمين", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/05-classic-golden-era/mohammed-al-amin-wad-madani.mp3" },
      { title: "قمر دورين", artist: "عبد الكريم الكابلي", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/05-classic-golden-era/abdel-karim-al-kabli-gamar-dowerain.mp3" },
      { title: "أي صوت زار بالأمس خيالي", artist: "عبد الكريم الكابلي", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/05-classic-golden-era/abdel-karim-al-kabli-ay-sawten-zar.mp3" },
      { title: "سال من شعرها الذهب", artist: "صلاح بن البادية", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/05-classic-golden-era/salah-ibn-al-badiya-sal-min-shaariha.mp3" },
      { title: "الليلة سار يا عشايا", artist: "صلاح بن البادية", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/05-classic-golden-era/salah-ibn-al-badiya-al-laila-sar.mp3" },
      { title: "من طرف الحبيب", artist: "أحمد الجابري", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/05-classic-golden-era/ahmed-al-jabri-min-taraf-al-habib.mp3" },
      { title: "سهرنا الليل", artist: "أبو عركي البخيت", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/05-classic-golden-era/abu-araki-al-bakheit-saharna-al-lail.mp3" },
      { title: "الوصية", artist: "حمد الريح", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/05-classic-golden-era/hamad-alrayah-al-wasiya.mp3" },
      { title: "عافي منك", artist: "عبد الرحيم أرقي", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/05-classic-golden-era/abdel-rahim-arqi-afi-minnak.mp3" },
      { title: "نربندي", artist: "سيدي دوشكا", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/05-classic-golden-era/sidi-doushka-narbandi.mp3" }
    ]
  },
  {
    id: "06-female-pioneers",
    number: "06",
    title: "أصوات نسائية",
    shortTitle: "أصوات نسائية",
    folder: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/06-female-pioneers/",
    songs: [
      { title: "يجو عايدين", artist: "عائشة الفلاتية", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/06-female-pioneers/aisha-al-falatiya-yigoo-aaydeen.mp3" },
      { title: "الدار الما داري", artist: "عائشة الفلاتية", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/06-female-pioneers/aisha-al-falatiya-al-dar-ma-dari.mp3" },
      { title: "ألحان الربيع", artist: "عائشة الفلاتية", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/06-female-pioneers/aisha-al-falatiya-alhan-al-rabee.mp3" },
      { title: "في الطيف أو في الصحيان", artist: "البلابل", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/06-female-pioneers/al-balabil-fe-al-teef-aw-fe-al-sahyan.mp3" },
      { title: "المرسال", artist: "حنان النيل", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/06-female-pioneers/hanan-al-nile-al-mirsal.mp3" }
    ]
  },
  {
    id: "07-jazz-and-modern",
    number: "07",
    title: "الجاز والتجديد",
    shortTitle: "الجاز والتجديد",
    folder: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/07-jazz-and-modern/",
    songs: [
      { title: "لو تعرف الشوق", artist: "شرحبيل أحمد", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/07-jazz-and-modern/sharhabil-ahmed-law-taaraf-al-shawg.mp3" },
      { title: "البهجة في عينيك", artist: "شرحبيل أحمد", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/07-jazz-and-modern/sharhabil-ahmed-al-bahja-fe-ainaik.mp3" },
      { title: "المامبو السوداني", artist: "سيد خليفة", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/07-jazz-and-modern/sayed-khalifa-al-mambo-al-soudani.mp3" },
      { title: "أعلى الجمال تغار منا", artist: "سيد خليفة", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/07-jazz-and-modern/sayed-khalifa-aala-al-gamal-taghar.mp3" },
      { title: "أودع كيف", artist: "سيد خليفة", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/07-jazz-and-modern/sayed-khalifa-awadaa-keef.mp3" },
      { title: "كان بدري عليك", artist: "عبد العزيز العميري", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/07-jazz-and-modern/abdel-aziz-el-omeiri-kan-badri-alaik.mp3" },
      { title: "لو أعيش زول ليهو قيمة", artist: "عبد العزيز العميري", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/07-jazz-and-modern/abdel-aziz-el-omeiri-law-aeesh-zool.mp3" }
    ]
  },
  {
    id: "08-mdeeh-nabawei",
    number: "08",
    title: "المدائح النبوية",
    shortTitle: "المدائح النبوية",
    folder: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/08-mdeeh-nabawei/",
    songs: [
      { title: "مرحبا بالمصطفى", artist: "خالد الصحافة", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/08-mdeeh-nabawei/khalid-al-sahafa-marhaban-bil-mustafa.mp3" },
      { title: "سمح الوصوف", artist: "خالد الصحافة", audio: "https://mohanedkhalidfawazsalim.github.io/SSA-Traditional-Day-Songs/assets/audios/songs/08-mdeeh-nabawei/khalid-al-sahafa-samh-al-wusoof.mp3" }
    ]
  }
];

const playlistsMap = new Map(playlistsData.map((pl) => [pl.id, pl]));

const appState = {
  currentScreen: "screen-music-hub",
  currentPlaylistId: playlistsData[0].id,
  currentTrackIndex: 0,
  isPlaying: false,
  isShuffle: false,
  repeatMode: "all",
  isSeeking: false
};

const getEl = (id) => document.getElementById(id);

const dom = {
  screens: document.querySelectorAll(".screen"),
  welcomeScreen: getEl("screen-welcome"),
  floatingGreetings: getEl("floating-greetings"),
  bubbleHub: getEl("bubble-hub"),
  bubbleCenter: getEl("bubble-center"),
  bubbleBranches: document.querySelectorAll(".bubble-branch"),
  hubConnectorsSvg: getEl("hub-connectors"),
  playlistSwitcher: getEl("playlist-switcher"),
  playerDisc: getEl("player-disc"),
  playerDiscNum: getEl("player-disc-num"),
  playerPlaylistTag: getEl("player-playlist-tag"),
  playerSongTitle: getEl("player-song-title"),
  playerSongArtist: getEl("player-song-artist"),
  playerCurrentTime: getEl("player-current-time"),
  playerDuration: getEl("player-duration"),
  playerSeek: getEl("player-seek"),
  btnShuffle: getEl("btn-shuffle"),
  btnPrevTrack: getEl("btn-prev-track"),
  btnPlayPause: getEl("btn-play-pause"),
  btnNextTrack: getEl("btn-next-track"),
  btnRepeat: getEl("btn-repeat"),
  repeatOneBadge: getEl("repeat-one-badge"),
  iconPlay: getEl("icon-play"),
  iconPause: getEl("icon-pause"),
  btnMute: getEl("btn-mute"),
  iconVolOn: getEl("icon-vol-on"),
  iconVolOff: getEl("icon-vol-off"),
  playerVolume: getEl("player-volume"),
  playerAudioStatus: getEl("player-audio-status"),
  audioEl: getEl("audio-element"),
  playlistHeading: getEl("playlist-heading"),
  playlistSubmeta: getEl("playlist-submeta"),
  btnPlayAll: getEl("btn-play-all"),
  playlistTracklist: getEl("playlist-tracklist")
};

function formatSongCount(count) {
  if (count === 1) return "أغنية واحدة";
  if (count === 2) return "أغنيتان";
  if (count >= 3 && count <= 10) return `${count} أغنيات`;
  return `${count} أغنية`;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function getCurrentPlaylist() {
  return playlistsMap.get(appState.currentPlaylistId) || playlistsData[0];
}

function stopAudioPlayback() {
  if (!dom.audioEl) return;
  dom.audioEl.pause();
  dom.audioEl.currentTime = 0;
  setPlayingUI(false);
}

function setPlayingUI(playing) {
  appState.isPlaying = playing;
  if (dom.iconPlay) dom.iconPlay.hidden = playing;
  if (dom.iconPause) dom.iconPause.hidden = !playing;
  if (dom.btnPlayPause) dom.btnPlayPause.setAttribute("aria-label", playing ? "إيقاف مؤقت" : "تشغيل");
  if (dom.playerDisc) dom.playerDisc.classList.toggle("is-playing", playing);
  updateActiveTrackRowUI();
}

function setStatusMessage(message) {
  if (!dom.playerAudioStatus) return;
  dom.playerAudioStatus.textContent = message || "";
  dom.playerAudioStatus.hidden = !message;
}

function navigateToScreen(targetId) {
  const targetScreen = getEl(targetId);
  if (!targetScreen || targetId === appState.currentScreen) return;
  if (appState.currentScreen === "screen-player" && targetId !== "screen-player") stopAudioPlayback();

  dom.screens.forEach((screen) => {
    const isTarget = screen.id === targetId;
    screen.classList.toggle("screen--active", isTarget);
    screen.setAttribute("aria-hidden", String(!isTarget));
  });

  appState.currentScreen = targetId;
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (targetId === "screen-music-hub") requestAnimationFrame(() => setTimeout(drawHubConnectors, 100));
}

function createFloatingGreetings() {
  if (!dom.floatingGreetings) return;
  dom.floatingGreetings.replaceChildren();
  const lanes = [6, 17, 29, 41, 54, 67, 79, 89, 23];
  const colorModifiers = ["", "floating-word--gold", "floating-word--terracotta"];

  welcomeGreetings.forEach((phrase, index) => {
    const wordEl = document.createElement("span");
    wordEl.className = `floating-word ${colorModifiers[index % colorModifiers.length]}`.trim();
    wordEl.textContent = phrase;
    wordEl.style.left = `${lanes[index % lanes.length]}%`;
    wordEl.style.fontSize = `clamp(1rem, ${1.15 + (index % 4) * 0.28}vw + .5rem, 2.2rem)`;
    wordEl.style.animationDuration = `${15 + (index % 5) * 3.2}s`;
    wordEl.style.animationDelay = `${-(index * 2.1)}s`;
    wordEl.style.setProperty("--word-opacity", (0.35 + (index % 3) * 0.16).toFixed(2));
    wordEl.style.setProperty("--drift-x", `${(index % 2 === 0 ? 1 : -1) * (10 + (index % 3) * 8)}px`);
    dom.floatingGreetings.appendChild(wordEl);
  });
}

function initWelcomeScreen() {
  createFloatingGreetings();
  const enterHub = () => {
    if (appState.currentScreen === "screen-welcome") navigateToScreen("screen-music-hub");
  };
  dom.welcomeScreen.addEventListener("click", enterHub);
  dom.welcomeScreen.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      enterHub();
    }
  });
}

function initNavigationButtons() {
  document.querySelectorAll("[data-target]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetId = trigger.getAttribute("data-target");
      if (targetId) navigateToScreen(targetId);
    });
  });
}

function drawHubConnectors() {
  const svg = dom.hubConnectorsSvg;
  const hub = dom.bubbleHub;
  const center = dom.bubbleCenter;
  if (!svg || !hub || !center) return;

  const hubRect = hub.getBoundingClientRect();
  if (!hubRect.width || !hubRect.height) return;
  const centerRect = center.getBoundingClientRect();
  const cx = centerRect.left - hubRect.left + centerRect.width / 2;
  const cy = centerRect.top - hubRect.top + centerRect.height / 2;
  const svgNS = "http://www.w3.org/2000/svg";

  svg.setAttribute("viewBox", `0 0 ${hubRect.width} ${hubRect.height}`);
  svg.replaceChildren();

  dom.bubbleBranches.forEach((branch) => {
    const rect = branch.getBoundingClientRect();
    const bx = rect.left - hubRect.left + rect.width / 2;
    const by = rect.top - hubRect.top + rect.height / 2;
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute("d", `M ${cx} ${cy} Q ${cx} ${(cy + by) / 2}, ${bx} ${by}`);
    path.setAttribute("class", "hub-line");
    svg.appendChild(path);

    const dot = document.createElementNS(svgNS, "circle");
    dot.setAttribute("cx", String(bx));
    dot.setAttribute("cy", String(by));
    dot.setAttribute("r", "4");
    dot.setAttribute("class", "hub-line-node");
    svg.appendChild(dot);
  });
}

function initCategoriesHub() {
  dom.bubbleBranches.forEach((branch) => {
    const playlistId = branch.getAttribute("data-playlist");
    const playlist = playlistsMap.get(playlistId);
    if (!playlist) return;

    const metaEl = branch.querySelector(".bubble-branch-meta");
    if (metaEl) metaEl.textContent = formatSongCount(playlist.songs.length);
    branch.addEventListener("click", () => openPlaylist(playlist.id, false));
  });
}

function buildPlaylistSwitcher() {
  if (!dom.playlistSwitcher) return;
  dom.playlistSwitcher.replaceChildren();

  playlistsData.forEach((pl) => {
    const tab = document.createElement("button");
    tab.type = "button";
    tab.className = "playlist-tab";
    tab.dataset.playlistId = pl.id;
    tab.innerHTML = `<span class="playlist-tab-num">${pl.number}</span><span>${pl.shortTitle}</span>`;
    tab.addEventListener("click", () => {
      if (pl.id !== appState.currentPlaylistId) openPlaylist(pl.id, false);
    });
    dom.playlistSwitcher.appendChild(tab);
  });
}

function updatePlaylistSwitcherUI() {
  if (!dom.playlistSwitcher) return;
  dom.playlistSwitcher.querySelectorAll(".playlist-tab").forEach((tab) => {
    const el = /** @type {HTMLElement} */ (tab);
    const active = el.dataset.playlistId === appState.currentPlaylistId;
    el.classList.toggle("is-active", active);
    el.setAttribute("aria-current", active ? "true" : "false");
  });
}

function openPlaylist(playlistId, autoPlay = false) {
  const playlist = playlistsMap.get(playlistId);
  if (!playlist) return;

  appState.currentPlaylistId = playlist.id;
  appState.currentTrackIndex = 0;

  dom.playlistHeading.textContent = playlist.title;
  dom.playlistSubmeta.textContent = `${formatSongCount(playlist.songs.length)} · قائمة تشغيل ${playlist.number}`;
  dom.playerDiscNum.textContent = playlist.number;
  dom.playerPlaylistTag.textContent = `قائمة ${playlist.number} · ${playlist.title}`;

  updatePlaylistSwitcherUI();
  renderTracklist(playlist);
  loadTrack(0, autoPlay);

  if (appState.currentScreen !== "screen-player") navigateToScreen("screen-player");
}

function renderTracklist(playlist) {
  if (!dom.playlistTracklist) return;
  dom.playlistTracklist.replaceChildren();

  playlist.songs.forEach((song, index) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "track-row";
    btn.dataset.index = String(index);
    btn.innerHTML = `
      <span class="track-row-right">
        <span class="track-index-box">${String(index + 1).padStart(2, "0")}</span>
        <span class="track-info">
          <span class="track-title"></span>
          <span class="track-artist"></span>
        </span>
      </span>
      <span class="track-action-label">تشغيل</span>
    `;
    const titleEl = btn.querySelector(".track-title");
    const artistEl = btn.querySelector(".track-artist");
    if (titleEl) titleEl.textContent = song.title;
    if (artistEl) artistEl.textContent = song.artist;

    btn.addEventListener("click", () => {
      if (index === appState.currentTrackIndex && dom.audioEl.src) togglePlayPause();
      else loadTrack(index, true);
    });

    li.appendChild(btn);
    dom.playlistTracklist.appendChild(li);
  });

  updateActiveTrackRowUI();
}

function updateActiveTrackRowUI() {
  if (!dom.playlistTracklist) return;
  dom.playlistTracklist.querySelectorAll(".track-row").forEach((row) => {
    const el = /** @type {HTMLElement} */ (row);
    const idx = Number(el.dataset.index);
    const isCurrent = idx === appState.currentTrackIndex;
    el.classList.toggle("is-active", isCurrent);

    const indexBox = el.querySelector(".track-index-box");
    const actionLabel = el.querySelector(".track-action-label");
    if (!indexBox || !actionLabel) return;

    if (isCurrent && appState.isPlaying) {
      indexBox.innerHTML = `<span class="eq-bars" aria-hidden="true"><span></span><span></span><span></span></span>`;
      actionLabel.textContent = "يُشغَّل الآن";
    } else {
      indexBox.textContent = String(idx + 1).padStart(2, "0");
      actionLabel.textContent = isCurrent ? "متوقف" : "تشغيل";
    }
  });
}

function loadTrack(index, autoPlay = false) {
  const playlist = getCurrentPlaylist();
  const song = playlist.songs[index];
  if (!song) return;

  appState.currentTrackIndex = index;
  dom.playerSongTitle.textContent = song.title;
  dom.playerSongArtist.textContent = song.artist;
  dom.playerCurrentTime.textContent = "0:00";
  dom.playerDuration.textContent = "0:00";
  dom.playerSeek.value = "0";
  dom.playerSeek.max = "100";
  setStatusMessage("");

  dom.audioEl.pause();
  dom.audioEl.src = song.audio;
  dom.audioEl.load();

  if (autoPlay) playCurrentAudio();
  else setPlayingUI(false);
}

function playCurrentAudio() {
  if (!dom.audioEl) return;
  setStatusMessage("");
  const playPromise = dom.audioEl.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise
      .then(() => setPlayingUI(true))
      .catch(() => {
        setPlayingUI(false);
        const song = getCurrentPlaylist().songs[appState.currentTrackIndex];
        setStatusMessage(`تأكد من وجود الملف الصوتي في المسار: ${song.audio}`);
      });
  }
}

function togglePlayPause() {
  if (!dom.audioEl) return;
  if (appState.isPlaying) {
    dom.audioEl.pause();
    setPlayingUI(false);
  } else if (!dom.audioEl.getAttribute("src")) {
    loadTrack(appState.currentTrackIndex, true);
  } else {
    playCurrentAudio();
  }
}

function playNextTrack() {
  const total = getCurrentPlaylist().songs.length;
  if (total === 0) return;
  let nextIndex;
  if (appState.isShuffle && total > 1) {
    do {
      nextIndex = Math.floor(Math.random() * total);
    } while (nextIndex === appState.currentTrackIndex);
  } else {
    nextIndex = (appState.currentTrackIndex + 1) % total;
  }
  loadTrack(nextIndex, true);
}

function playPrevTrack() {
  const total = getCurrentPlaylist().songs.length;
  if (total === 0) return;
  if (dom.audioEl.currentTime > 3) {
    dom.audioEl.currentTime = 0;
    return;
  }
  loadTrack((appState.currentTrackIndex - 1 + total) % total, true);
}

function initMusicPlayer() {
  buildPlaylistSwitcher();

  dom.btnPlayPause.addEventListener("click", togglePlayPause);
  dom.btnNextTrack.addEventListener("click", playNextTrack);
  dom.btnPrevTrack.addEventListener("click", playPrevTrack);
  dom.btnPlayAll.addEventListener("click", () => loadTrack(0, true));

  dom.btnShuffle.addEventListener("click", () => {
    appState.isShuffle = !appState.isShuffle;
    dom.btnShuffle.classList.toggle("is-active", appState.isShuffle);
    dom.btnShuffle.setAttribute("aria-pressed", String(appState.isShuffle));
  });

  dom.btnRepeat.addEventListener("click", () => {
    if (appState.repeatMode === "off") appState.repeatMode = "all";
    else if (appState.repeatMode === "all") appState.repeatMode = "one";
    else appState.repeatMode = "off";

    const isActive = appState.repeatMode !== "off";
    dom.btnRepeat.classList.toggle("is-active", isActive);
    dom.btnRepeat.setAttribute("aria-pressed", String(isActive));
    dom.repeatOneBadge.hidden = appState.repeatMode !== "one";
  });

  dom.btnRepeat.classList.add("is-active");
  dom.btnRepeat.setAttribute("aria-pressed", "true");

  dom.playerSeek.addEventListener("input", () => {
    appState.isSeeking = true;
    dom.playerCurrentTime.textContent = formatTime(Number(dom.playerSeek.value));
  });
  dom.playerSeek.addEventListener("change", () => {
    if (Number.isFinite(dom.audioEl.duration)) dom.audioEl.currentTime = Number(dom.playerSeek.value);
    appState.isSeeking = false;
  });

  dom.audioEl.volume = Number(dom.playerVolume.value);
  dom.playerVolume.addEventListener("input", () => {
    const vol = Number(dom.playerVolume.value);
    dom.audioEl.volume = vol;
    dom.audioEl.muted = vol === 0;
    updateVolumeIcons();
  });
  dom.btnMute.addEventListener("click", () => {
    dom.audioEl.muted = !dom.audioEl.muted;
    updateVolumeIcons();
  });

  dom.audioEl.addEventListener("loadedmetadata", () => {
    if (Number.isFinite(dom.audioEl.duration)) {
      dom.playerDuration.textContent = formatTime(dom.audioEl.duration);
      dom.playerSeek.max = String(dom.audioEl.duration);
    }
  });

  dom.audioEl.addEventListener("timeupdate", () => {
    if (appState.isSeeking) return;
    dom.playerCurrentTime.textContent = formatTime(dom.audioEl.currentTime);
    if (Number.isFinite(dom.audioEl.duration) && dom.audioEl.duration > 0) {
      dom.playerDuration.textContent = formatTime(dom.audioEl.duration);
      dom.playerSeek.max = String(dom.audioEl.duration);
      dom.playerSeek.value = String(dom.audioEl.currentTime);
    }
  });

  dom.audioEl.addEventListener("ended", () => {
    const playlist = getCurrentPlaylist();
    if (appState.repeatMode === "one") {
      dom.audioEl.currentTime = 0;
      playCurrentAudio();
      return;
    }
    const isLast = appState.currentTrackIndex >= playlist.songs.length - 1;
    if (!isLast || appState.repeatMode === "all" || appState.isShuffle) playNextTrack();
    else setPlayingUI(false);
  });

  dom.audioEl.addEventListener("error", () => {
    setPlayingUI(false);
    const song = getCurrentPlaylist().songs[appState.currentTrackIndex];
    if (song) setStatusMessage(`لم يتم العثور على الملف الصوتي: ${song.audio}`);
  });
}

function updateVolumeIcons() {
  const muted = dom.audioEl.muted || dom.audioEl.volume === 0;
  dom.iconVolOn.hidden = muted;
  dom.iconVolOff.hidden = !muted;
}

function initKeyboardAndResize() {
  document.addEventListener("keydown", (event) => {
    if (appState.currentScreen === "screen-player") {
      if (event.key === "ArrowLeft") playNextTrack();
      else if (event.key === "ArrowRight") playPrevTrack();
      else if (event.key === " " && document.activeElement && document.activeElement.tagName !== "BUTTON") {
        event.preventDefault();
        togglePlayPause();
      } else if (event.key === "Escape") navigateToScreen("screen-music-hub");
    } else if (event.key === "Escape" && appState.currentScreen === "screen-music-hub") {
      requestParentHome();
    }
  });

  let resizeTimer;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      if (appState.currentScreen === "screen-music-hub") drawHubConnectors();
    }, 120);
  });
}

function initThemeToggle() {
  const toggle = getEl("theme-toggle");
  const label = getEl("theme-toggle-label");
  const icon = getEl("theme-toggle-icon");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (!toggle || !label || !icon) return;

  function applyTheme(theme, savePreference = true) {
    const useSudanMode = theme === "sudan";
    document.documentElement.dataset.theme = useSudanMode ? "sudan" : "light";
    toggle.setAttribute("aria-pressed", String(useSudanMode));
    toggle.setAttribute("aria-label", useSudanMode ? "العودة إلى الوضع الافتراضي" : "تفعيل وضع السودان");
    toggle.setAttribute("title", useSudanMode ? "العودة إلى الوضع الافتراضي" : "تفعيل وضع السودان");
    label.textContent = useSudanMode ? "الوضع الافتراضي" : "وضع السودان";
    icon.textContent = useSudanMode ? "☀" : "☾";
    if (themeColorMeta) themeColorMeta.setAttribute("content", useSudanMode ? "#F4F8F5" : "#FAF5ED");
    if (savePreference) {
      try {
        window.localStorage.setItem("sudanese-heritage-theme-v4", useSudanMode ? "sudan" : "default");
      } catch {
        // Ignore storage errors
      }
    }
  }

  let savedTheme = "default";
  try {
    savedTheme = window.localStorage.getItem("sudanese-heritage-theme-v4") || "default";
  } catch {
    // Ignore storage errors
  }
  applyTheme(savedTheme === "sudan" ? "sudan" : "default", false);

  window.addEventListener("storage", (event) => {
    if (event.key === "sudanese-heritage-theme-v4") {
      applyTheme(event.newValue === "sudan" ? "sudan" : "default", false);
    }
  });

  toggle.addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "sudan" ? "light" : "sudan");
  });
}

function requestParentHome() {
  if (appState.currentScreen === "screen-player") stopAudioPlayback();
  if (window.parent && window.parent !== window) {
    window.parent.postMessage({ type: "sudanese-heritage:return-home" }, window.location.origin);
  } else {
    window.location.href = "../index.html";
  }
}

function initParentNavigation() {
  document.querySelectorAll("[data-return-home]").forEach((button) => {
    button.addEventListener("click", requestParentHome);
  });
}

function initApp() {
  initThemeToggle();
  initParentNavigation();
  initNavigationButtons();
  initCategoriesHub();
  initMusicPlayer();
  initKeyboardAndResize();
}

initApp();
