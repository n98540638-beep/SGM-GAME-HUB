// Optional external JSON catalog URL (leaves built-in catalog active if empty or unreachable)
const REMOTE_CATALOG_URL = "";

const i18n = {
  en: {
    htmlLang: "en",
    pageTitle: "SGM GAME HUB v7.0 ULTIMATE | Made by Purpleguy",
    versionChip: "v7.0 ULTIMATE",
    musicOn: "🔊 Music: On",
    musicOff: "🔇 Music: Off",
    fxFull: "✨ FX: Full",
    fxLow: "⚡ FX: Lite",
    volumeTitle: "Volume (0% - 100%)",
    themeTitle: "Theme",
    netOnline: "Live Hub Radar • Online (Offline Cache Ready)",
    netOffline: "Live Hub Radar • Offline Mode Active",
    lblTotal: "Total",
    lblPopular: "Popular",
    lblDownloads: "My Downloads",
    sortPopular: "🔥 Popular on Top",
    sortAz: "🔤 A → Z",
    sortZa: "🔡 Z → A",
    sortNewest: "🆕 Newest First",
    syncJsonBtn: "🔄 Sync JSON",
    backupJsonBtn: "💾 Backup / JSON",
    clearDownloads: "🗑 Clear Downloads",
    searchPlaceholder: "Search APK name or game...",
    tabAll: "All",
    tabPopular: "🔥 Popular",
    tabGames: "Games",
    tabSgm: "SGM Apps",
    tabTools: "Tools",
    tabDownloads: "📥 My Downloads",
    tabCollections: "📁 Collections",
    tabEco: "⚡ SGM Ecosystem",
    tabMods: "Mods",
    newColPlaceholder: "New collection name...",
    createColBtn: "+ Create",
    assignColBtn: "📌 Add/Remove Items",
    ecoTitle: "⚡ SGM Ecosystem & Creator Shortcuts",
    modsTitle: "Choose a mod page:",
    vaultTitle: "🔐 MULTI-VAULT // V7.0 ULTIMATE ENCRYPTED ACCESS",
    vaultSub: "Enter a vault key to unlock hidden slots",
    vaultUnlockBtn: "🔓 Unlock Vault",
    vaultHintText: "Tip: Use a valid vault key (e.g. purpleguy, sgm1987, 2670, vaultx).",
    vaultWrongToast: (fails) => `❌ Invalid vault key! Failed attempts: ${fails}`,
    vaultSuccessToast: "🔓 Vault slot unlocked!",
    ioTitle: "💾 Hub State Backup & Restore (JSON)",
    ioSub: "Export or import saved items, collections, theme, sort mode, and language.",
    exportJsonBtn: "📤 Export JSON",
    copyJsonBtn: "📋 Copy JSON",
    importJsonBtn: "📥 Import JSON",
    jsonExportedToast: "📤 JSON backup generated.",
    jsonCopiedToast: "📋 JSON copied to clipboard.",
    jsonImportedToast: "📥 JSON backup restored!",
    jsonInvalidToast: "❌ Invalid JSON format.",
    remoteSyncedToast: "🔄 Remote catalog synced.",
    remoteFallbackToast: "ℹ️ Using built-in / cached catalog.",
    popularBadge: "🔥 Popular",
    secretBadge: "🕵️ VAULT",
    oooBadge: "⚠ OUT OF ORDER",
    oooNotice: "Out of order / Copyright & fault issue",
    oooBtn: "⛔ OUT OF ORDER",
    oooToast: "Geometry Dash is OUT OF ORDER due to copyright / fault!",
    downloadedTag: "✓ Downloaded",
    downloadApk: "⬇ Download APK",
    copyLinkTitle: "Copy Download Link",
    linkCopiedToast: (title) => `🔗 Link copied: ${title}`,
    saveAdd: "Add to My Downloads",
    saveRemove: "Remove from My Downloads",
    emptyTitle: "No packages found here",
    emptyDownloadsDesc: "Click ★ on a card or download an APK to fill your list.",
    emptySearchDesc: "Try another search keyword or filter.",
    copiedToast: (name, title) => `📋 Copied: ${name} (${title})`,
    removedToast: "Removed from My Downloads.",
    addedToast: "Added to My Downloads!",
    startedToast: (title) => `🌐 Opening ${title} in default browser...`,
    sortChangedToast: "Sorting updated.",
    clearedToast: "My Downloads & saved list cleared.",
    langChangedToast: "Language saved: English",
    footerHtml: "Made by <strong>Purpleguy</strong> • SGM GAME HUB <strong>v7.0 ULTIMATE</strong> (Multi-Vault • Collections • JSON Sync • Offline Ready) • All Rights Reserved",
    catGame: "Game",
    catSgm: "SGM Special",
    catTool: "Tool",
    themes: [
      "1. Purpleguy Purple",
      "2. Cyber Blue",
      "3. Matrix Green",
      "4. Crimson Apocalypse",
      "5. Golden Amber",
      "6. Neon Pink",
      "7. Ocean Cyan",
      "8. Lava Orange",
      "9. Frost White",
      "10. Emerald Night"
    ],
    items: {
      "gta-sa": {
        title: "GTA San Andreas",
        desc: "Open-world action across Los Santos, missions, and classic story gameplay.",
        tip: "📦 APKS bundle • v2.11.311 — install easily using ZArchiver or MT Manager."
      },
      "stardew-valley": {
        title: "Stardew Valley",
        desc: "Build your farm, meet town locals, explore mines, and enjoy peaceful valley life.",
        tip: "🌱 Single APK • v1.6.15.3 — supports local Wi-Fi co-op multiplayer."
      },
      "geometry-dash": {
        title: "Geometry Dash",
        desc: "Currently out of order due to a copyright / fault issue. Temporarily disabled in the hub.",
        tip: "⛔ Temporarily locked in v7.0 Ultimate."
      },
      "mcpe": {
        title: "Minecraft Bedrock Edition",
        desc: "Latest Minecraft PE build with survival, creative mode, and add-on support.",
        tip: "🧱 APK • v1.26.51.1 — supports .mcaddon & .mcpack behavior/resource packs."
      },
      "mcpe-secret-2670": {
        title: "Minecraft Bedrock (Xbox Servers)",
        desc: "Hidden vault build (v26.70.03) with Xbox servers support.",
        tip: "🕵️ Unlocked via Multi-Vault Slot A."
      },
      "sgm-messenger": {
        title: "SGM Messenger",
        desc: "Fast, dark-themed real-time messaging app developed by Purpleguy.",
        tip: "💜 APK • v3.1 — official SGM release with friend code pairing."
      },
      "roblox": {
        title: "Roblox",
        desc: "Explore millions of experiences, play with friends, and build your own world.",
        tip: "🎮 APK • v2.747.1486 — direct APK installer."
      },
      "mt-manager": {
        title: "MT Manager",
        desc: "Advanced file manager for APK editing, file handling, JSON/XML coding, and packaging.",
        tip: "🛠️ APK • v2.26.11 — dual-pane file manager & APK signer."
      },
      "zarchiver": {
        title: "ZArchiver",
        desc: "Fast archive and file manager supporting ZIP, 7Z, RAR, TAR, APK, and add-on/mod archives.",
        tip: "🗜️ APK • v1.0.10 — essential for extracting mods and installing .apks files."
      },
      "sgm-not-defteri": {
        title: "SGM Not Defteri",
        desc: "Offline-ready, fast personal notes and code notebook app with cyber purple UI.",
        tip: "📝 APK • v3.0 — official SGM offline note tool."
      },
      "aoh2-de": {
        title: "Age Of History 2: Definitive Edition",
        desc: "Grand strategy game featuring historical scenarios, diplomacy, and large-scale conquest.",
        tip: "🗺️ APK • v2.01957652812950 — supports custom scenarios and mods."
      },
      "conquerors": {
        title: "Conquerors",
        desc: "Strategy and conquest experience prepared for mobile with an updated port build.",
        tip: "⚔️ APK • v2026.10.29-port4 — updated mobile port release."
      }
    }
  },
  tr: {
    htmlLang: "tr",
    pageTitle: "SGM GAME HUB v7.0 ULTIMATE | Made by Purpleguy",
    versionChip: "v7.0 ULTIMATE",
    musicOn: "🔊 Müzik: Açık",
    musicOff: "🔇 Müzik: Kapalı",
    fxFull: "✨ Efekt: Tam",
    fxLow: "⚡ Efekt: Hafif",
    volumeTitle: "Ses Seviyesi (%0 - %100)",
    themeTitle: "Tema Seç",
    netOnline: "Canlı Hub Radar • Çevrimiçi (Offline Önbellek Aktif)",
    netOffline: "Canlı Hub Radar • İnternetsiz / Offline Mod Aktif",
    lblTotal: "Toplam",
    lblPopular: "Popüler",
    lblDownloads: "İndirilenlerim",
    sortPopular: "🔥 Popülerler Üstte",
    sortAz: "🔤 A → Z",
    sortZa: "🔡 Z → A",
    sortNewest: "🆕 En Yeniler",
    syncJsonBtn: "🔄 JSON Eşitle",
    backupJsonBtn: "💾 Yedek / JSON",
    clearDownloads: "🗑 İndirilenleri Temizle",
    searchPlaceholder: "APK adı veya oyun ara...",
    tabAll: "Tümü",
    tabPopular: "🔥 Popüler",
    tabGames: "Oyunlar",
    tabSgm: "SGM Uygulamaları",
    tabTools: "Araçlar",
    tabDownloads: "📥 İndirilenlerim",
    tabCollections: "📁 Koleksiyonlar",
    tabEco: "⚡ SGM Ekosistemi",
    tabMods: "Modlar",
    newColPlaceholder: "Yeni koleksiyon adı...",
    createColBtn: "+ Oluştur",
    assignColBtn: "📌 Kart Ekle/Çıkar",
    ecoTitle: "⚡ SGM Ekosistemi & Hızlı Kısayollar",
    modsTitle: "Bir mod sayfası seç:",
    vaultTitle: "🔐 MULTI-VAULT // V7.0 ULTIMATE GİZLİ KASA",
    vaultSub: "Gizli bölmeleri açmak için kasa anahtarı gir",
    vaultUnlockBtn: "🔓 Kasayı Aç",
    vaultHintText: "İpucu: Geçerli bir kasa anahtarı dene (ör. purpleguy, sgm1987, 2670, vaultx).",
    vaultWrongToast: (fails) => `❌ Hatalı kasa anahtarı! Başarısız deneme: ${fails}`,
    vaultSuccessToast: "🔓 Kasa bölmesi açıldı!",
    ioTitle: "💾 Hub Durum Yedeği & Geri Yükleme (JSON)",
    ioSub: "İndirilenler, koleksiyonlar, tema, sıralama ve dil ayarını JSON olarak aktar veya geri yükle.",
    exportJsonBtn: "📤 JSON Dışa Aktar",
    copyJsonBtn: "📋 JSON Kopyala",
    importJsonBtn: "📥 JSON İçe Aktar",
    jsonExportedToast: "📤 JSON yedeği oluşturuldu.",
    jsonCopiedToast: "📋 JSON panoya kopyalandı.",
    jsonImportedToast: "📥 JSON yedeği geri yüklendi!",
    jsonInvalidToast: "❌ Geçersiz JSON formatı.",
    remoteSyncedToast: "🔄 Uzak katalog eşitlendi.",
    remoteFallbackToast: "ℹ️ Yerleşik / önbellek kataloğu kullanılıyor.",
    popularBadge: "🔥 Popüler",
    secretBadge: "🕵️ KASA",
    oooBadge: "⚠ OUT OF ORDER",
    oooNotice: "Arızalı / Telif nedeniyle devre dışı",
    oooBtn: "⛔ OUT OF ORDER",
    oooToast: "Geometry Dash telif / arıza nedeniyle OUT OF ORDER durumda!",
    downloadedTag: "✓ İndirildi",
    downloadApk: "⬇ APK İndir",
    copyLinkTitle: "İndirme Linkini Kopyala",
    linkCopiedToast: (title) => `🔗 Link kopyalandı: ${title}`,
    saveAdd: "İndirilenlerim Listesine Ekle",
    saveRemove: "Listeden Çıkar",
    emptyTitle: "Burada henüz bir paket yok",
    emptyDownloadsDesc: "Kartlardaki ★ butonuna basarak veya bir APK indirerek listeni doldurabilirsin.",
    emptySearchDesc: "Arama kelimesini veya filtreyi değiştirip tekrar deneyebilirsin.",
    copiedToast: (name, title) => `📋 Kopyalandı: ${name} (${title})`,
    removedToast: "İndirilenlerim listesinden çıkarıldı.",
    addedToast: "İndirilenlerim listesine eklendi!",
    startedToast: (title) => `🌐 ${title} varsayılan tarayıcıda açılıyor...`,
    sortChangedToast: "Sıralama güncellendi.",
    clearedToast: "İndirilenlerim ve kayıtlı liste temizlendi.",
    langChangedToast: "Dil kaydedildi: Türkçe",
    footerHtml: "Made by <strong>Purpleguy</strong> • SGM GAME HUB <strong>v7.0 ULTIMATE</strong> (Multi-Vault • Koleksiyonlar • JSON Eşitleme • Offline Ready) • Tüm Hakları Saklıdır",
    catGame: "Oyun",
    catSgm: "SGM Özel",
    catTool: "Araç",
    themes: [
      "1. Purpleguy Moru",
      "2. Siber Mavi",
      "3. Matrix Yeşili",
      "4. Kızıl Kıyamet",
      "5. Altın Kehribar",
      "6. Neon Pembe",
      "7. Okyanus Turkuazı",
      "8. Lav Turuncusu",
      "9. Buzul Beyazı",
      "10. Zümrüt Gecesi"
    ],
    items: {
      "gta-sa": {
        title: "GTA San Andreas",
        desc: "Los Santos sokaklarında açık dünya aksiyonu, görevler ve efsane hikaye deneyimi.",
        tip: "📦 APKS paketi • v2.11.311 — ZArchiver veya MT Manager ile kolayca kurabilirsin."
      },
      "stardew-valley": {
        title: "Stardew Valley",
        desc: "Kendi çiftliğini kur, kasaba halkıyla tanış, madenleri keşfet ve huzurlu köy hayatını yaşa.",
        tip: "🌱 Tek APK • v1.6.15.3 — yerel Wi-Fi üzerinden çok oyunculu desteği vardır."
      },
      "geometry-dash": {
        title: "Geometry Dash",
        desc: "Telif / arıza nedeniyle şu an out of order (devre dışı). Hub içinde geçici olarak kapalı.",
        tip: "⛔ v7.0 Ultimate içinde geçici olarak kilitli."
      },
      "mcpe": {
        title: "Minecraft Bedrock Edition",
        desc: "Hayatta kalma, yaratıcı mod ve eklenti desteğiyle en güncel Minecraft PE sürümü.",
        tip: "🧱 APK • v1.26.51.1 — .mcaddon ve .mcpack eklenti paketlerini destekler."
      },
      "mcpe-secret-2670": {
        title: "Minecraft Bedrock (Xbox Servers)",
        desc: "Gizli kasa sürümü (v26.70.03), Xbox sunucular desteğiyle eklendi.",
        tip: "🕵️ Multi-Vault Slot A üzerinden açıldı."
      },
      "sgm-messenger": {
        title: "SGM Messenger",
        desc: "Purpleguy tarafından geliştirilen hızlı, karanlık temalı gerçek zamanlı mesajlaşma uygulaması.",
        tip: "💜 APK • v3.1 — arkadaş kodu eşleşmeli resmi SGM uygulaması."
      },
      "roblox": {
        title: "Roblox",
        desc: "Milyonlarca deneyimi keşfet, arkadaşlarınla oyna ve kendi dünyanı oluştur.",
        tip: "🎮 APK • v2.747.1486 — doğrudan APK kurulum dosyası."
      },
      "mt-manager": {
        title: "MT Manager",
        desc: "APK düzenleme, dosya yönetimi, JSON/XML kodlama ve paketleme için gelişmiş dosya yöneticisi.",
        tip: "🛠️ APK • v2.26.11 — çift panelli dosya yöneticisi ve APK imzalayıcı."
      },
      "zarchiver": {
        title: "ZArchiver",
        desc: "ZIP, 7Z, RAR, TAR, APK ve eklenti/mod arşivlerini yönetmek için hızlı arşiv ve dosya yöneticisi.",
        tip: "🗜️ APK • v1.0.10 — mod çıkarma ve .apks kurulumu için temel araç."
      },
      "sgm-not-defteri": {
        title: "SGM Not Defteri",
        desc: "Çevrimdışı çalışan, hızlı ve siber mor arayüzlü kişisel not ve kod defteri uygulaması.",
        tip: "📝 APK • v3.0 — resmi SGM çevrimdışı not aracı."
      },
      "aoh2-de": {
        title: "Age Of History 2: Definitive Edition",
        desc: "Tarihsel senaryolar, diplomasi ve büyük çaplı fetih mekanikleri sunan kapsamlı strateji oyunu.",
        tip: "🗺️ APK • v2.01957652812950 — özel senaryo ve mod kurulumunu destekler."
      },
      "conquerors": {
        title: "Conquerors",
        desc: "Güncel port sürümüyle mobil için hazırlanan strateji ve fetih deneyimi.",
        tip: "⚔️ APK • v2026.10.29-port4 — güncel mobil port sürümü."
      }
    }
  }
};

const defaultApkList = [
  {
    id: "gta-sa",
    order: 1,
    fileName: "GTA__SA_2.11.311.apks",
    version: "v2.11.311",
    category: "game",
    popular: true,
    outOfOrder: false,
    secret: false,
    url: "https://www.mediafire.com/file/e0uawkttp4p19b9/GTA__SA_2.11.311.apks/file"
  },
  {
    id: "stardew-valley",
    order: 2,
    fileName: "Stardew_Valley_1.6.15.3.apk",
    version: "v1.6.15.3",
    category: "game",
    popular: true,
    outOfOrder: false,
    secret: false,
    url: "https://www.mediafire.com/file/7ehz9unwf4yvqrb/Stardew_Valley_1.6.15.3_1782564634_latestmodapks.com.apk/file"
  },
  {
    id: "geometry-dash",
    order: 3,
    fileName: "geometry-dash-latest.apk",
    version: "OUT OF ORDER",
    category: "game",
    popular: false,
    outOfOrder: true,
    secret: false,
    url: "https://www.mediafire.com/file/tgd2zogm51iop92/geometry-dash-latest.apk/file"
  },
  {
    id: "mcpe",
    order: 4,
    fileName: "mcpe.apk",
    version: "v1.26.51.1",
    category: "game",
    popular: false,
    outOfOrder: false,
    secret: false,
    url: "https://www.mediafire.com/file/gfy1or42dcelkn4/Minecraft_1.26.51.1.apk/file"
  },
  {
    id: "mcpe-secret-2670",
    order: 12,
    fileName: "minecraft-26-70-03-xbox-servers.apk",
    version: "v26.70.03",
    category: "game",
    popular: false,
    outOfOrder: false,
    secret: true,
    vaultSlot: "alpha",
    secretKeys: ["mcpe2670", "secret2670", "xbox", "26.70.03", "26-70-03"],
    url: "https://www.mediafire.com/file/stcyqb80rh9vval/minecraft-26-70-03-xbox-servers.apk/file?action=check"
  },
  {
    id: "sgm-messenger",
    order: 5,
    fileName: "SGM_Messenger.apk",
    version: "v3.1",
    category: "sgm",
    popular: false,
    outOfOrder: false,
    secret: false,
    url: "https://www.mediafire.com/file/4ngzyv3csplyk0y/SGM_Messenger_v3.1_3.1.apk/file"
  },
  {
    id: "roblox",
    order: 6,
    fileName: "roblox.apk",
    version: "v2.747.1486",
    category: "game",
    popular: false,
    outOfOrder: false,
    secret: false,
    url: "https://www.mediafire.com/file/tw8ms9yae6c66kj/Roblox_2.747.1486.apk/file"
  },
  {
    id: "mt-manager",
    order: 7,
    fileName: "Mt_Manager.apk",
    version: "v2.26.11",
    category: "tool",
    popular: false,
    outOfOrder: false,
    secret: false,
    url: "https://www.mediafire.com/file/9gfqp2xc2nrq0zw/MT_Manager_2.26.11.apk/file"
  },
  {
    id: "zarchiver",
    order: 11,
    fileName: "ZArchiver_1.0.10.apk",
    version: "v1.0.10",
    category: "tool",
    popular: false,
    outOfOrder: false,
    secret: false,
    url: "https://www.mediafire.com/file/a2wal2cclcxpvrd/ZArchiver_1.0.10.apk/file"
  },
  {
    id: "sgm-not-defteri",
    order: 8,
    fileName: "SGM_Not_Defteri.apk",
    version: "v3.0",
    category: "sgm",
    popular: false,
    outOfOrder: false,
    secret: false,
    url: "https://www.mediafire.com/file/culfos0diw8cvnk/SGM_Not_Defteri_v3.0_3.0.apk/file"
  },
  {
    id: "aoh2-de",
    order: 9,
    fileName: "Aoh2D.E.apk",
    version: "v2.01957652812950",
    category: "game",
    popular: false,
    outOfOrder: false,
    secret: false,
    url: "https://www.mediafire.com/file/678h1v97hqr8bju/Age_of_History_2__Definitive_Edition_2.01957652812950.apk/file"
  },
  {
    id: "conquerors",
    order: 10,
    fileName: "ConquerorsV3.0.apk",
    version: "v2026.10.29-port4",
    category: "game",
    popular: false,
    outOfOrder: false,
    secret: false,
    url: "https://www.mediafire.com/file/zr6bgg09y8msomm/Conquerors_2026.10.29-port4.apk/file"
  }
];

let apkList = JSON.parse(localStorage.getItem("sgm_hub_cached_catalog") || "null") || [...defaultApkList];

const themes = {
  purple:    { bg1: "#0d0116", bg2: "#170426", card: "#220738", acc: "#9D4EDD", glow: "#b026ff", txt: "#f5ebff", mut: "#c7a8e6", brd: "rgba(157,78,221,0.35)" },
  cyberblue: { bg1: "#040d1a", bg2: "#09182e", card: "#0f2544", acc: "#0096ff", glow: "#38b6ff", txt: "#eaf6ff", mut: "#9bc4e2", brd: "rgba(0,150,255,0.35)" },
  matrix:    { bg1: "#031207", bg2: "#071f0e", card: "#0c3017", acc: "#00c853", glow: "#00e676", txt: "#e8fff0", mut: "#95d5a7", brd: "rgba(0,200,83,0.35)" },
  crimson:   { bg1: "#170306", bg2: "#29060b", card: "#3d0a12", acc: "#e53935", glow: "#ff1744", txt: "#ffebee", mut: "#e59a9c", brd: "rgba(229,57,53,0.35)" },
  gold:      { bg1: "#140f02", bg2: "#241b04", card: "#362907", acc: "#ffb300", glow: "#ffd54f", txt: "#fffbe6", mut: "#dfd09f", brd: "rgba(255,179,0,0.35)" },
  pink:      { bg1: "#170311", bg2: "#29061f", card: "#3d0a2e", acc: "#f50057", glow: "#ff4081", txt: "#ffeaf2", mut: "#e69db9", brd: "rgba(245,0,87,0.35)" },
  cyan:      { bg1: "#021317", bg2: "#052229", card: "#08343e", acc: "#00bcd4", glow: "#18ffff", txt: "#e0f7fa", mut: "#92cdd4", brd: "rgba(0,188,212,0.35)" },
  orange:    { bg1: "#170902", bg2: "#291104", card: "#3d1a07", acc: "#ff6d00", glow: "#ff9100", txt: "#fff3e0", mut: "#e6b892", brd: "rgba(255,109,0,0.35)" },
  ice:       { bg1: "#0d1117", bg2: "#161b22", card: "#21262d", acc: "#58a6ff", glow: "#79c0ff", txt: "#f0f6fc", mut: "#8b949e", brd: "rgba(88,166,255,0.35)" },
  emerald:   { bg1: "#02140e", bg2: "#04241a", card: "#073627", acc: "#10b981", glow: "#34d399", txt: "#ecfdf5", mut: "#96d6be", brd: "rgba(16,185,129,0.35)" }
};

const storedLang = localStorage.getItem("sgm_hub_lang");
let currentLang = (storedLang === "tr" || storedLang === "en") ? storedLang : "en";

let currentCategory = "all";
let activePanel = null; // 'mods' | 'eco' | 'io' | null
let unlockedSlots = { alpha: false, omega: false };
let failedVaultAttempts = 0;
let badgeTapCount = 0;
let badgeTapTimer = null;
let lowFxMode = localStorage.getItem("sgm_hub_low_fx") === "1";

let sortMode = localStorage.getItem("sgm_hub_sort_mode") || "popular";
let savedIds = JSON.parse(localStorage.getItem("sgm_hub_saved_ids") || "[]").filter(id => id !== "geometry-dash");
let downloadedIds = JSON.parse(localStorage.getItem("sgm_hub_downloaded_ids") || "[]").filter(id => id !== "geometry-dash");

let collections = JSON.parse(localStorage.getItem("sgm_hub_collections") || '{"Favorites":[]}');
let activeCollection = Object.keys(collections)[0] || "Favorites";
let assignMode = false;

const audio = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicToggle");
const fxToggleBtn = document.getElementById("fxToggleBtn");
const volumeSlider = document.getElementById("volumeSlider");
const volumeLabel = document.getElementById("volumeLabel");
const modsPanel = document.getElementById("modsPanel");
const ecoPanel = document.getElementById("ecoPanel");
const ioPanel = document.getElementById("ioPanel");
const vaultPanel = document.getElementById("vaultPanel");
const collectionBar = document.getElementById("collectionBar");
const sortSelect = document.getElementById("sortSelect");
const clearDownloadsBtn = document.getElementById("clearDownloadsBtn");
const langSelect = document.getElementById("langSelect");
const themeSelect = document.getElementById("themeSelect");

let currentVolume = 25;
let lastNonZeroVolume = 25;
let isMuted = false;
let musicStarted = false;
let pausedByBackground = false;
let toastTimer = null;

function t() {
  return i18n[currentLang] || i18n.en;
}

function getCategoryLabel(cat) {
  const dict = t();
  if (cat === "sgm") return dict.catSgm;
  if (cat === "tool") return dict.catTool;
  return dict.catGame;
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function applyFxMode() {
  document.body.classList.toggle("low-fx", lowFxMode);
  fxToggleBtn.textContent = lowFxMode ? t().fxLow : t().fxFull;
  localStorage.setItem("sgm_hub_low_fx", lowFxMode ? "1" : "0");
}

function toggleFxMode() {
  lowFxMode = !lowFxMode;
  applyFxMode();
}

function syncVaultSlotsUI() {
  const anyUnlocked = unlockedSlots.alpha || unlockedSlots.omega;
  document.getElementById("vaultUnlockedArea").classList.toggle("visible", anyUnlocked);
  document.getElementById("vaultSlotAlpha").style.display = unlockedSlots.alpha ? "flex" : "none";
  document.getElementById("vaultSlotOmega").style.display = unlockedSlots.omega ? "flex" : "none";

  const unlockedList = [];
  if (unlockedSlots.alpha) unlockedList.push("Slot A");
  if (unlockedSlots.omega) unlockedList.push("Slot B");
  document.getElementById("vaultAttemptStatus").textContent =
    unlockedList.length > 0
      ? `Vault unlocked: ${unlockedList.join(", ")}`
      : `Vault locked • Fails: ${failedVaultAttempts}`;
}

function openVaultPanel() {
  vaultPanel.classList.add("open");
  syncVaultSlotsUI();
  setTimeout(() => document.getElementById("vaultCodeInput").focus(), 80);
}

function closeVaultPanel() {
  vaultPanel.classList.remove("open");
}

function unlockVault() {
  const code = document.getElementById("vaultCodeInput").value.trim().toLowerCase();
  const alphaKeys = ["purpleguy", "sgm1987", "2670", "sgm", "secret"];
  const omegaKeys = ["vaultx", "omega", "creator", "mods7"];

  let matched = false;
  if (alphaKeys.includes(code)) {
    unlockedSlots.alpha = true;
    matched = true;
  }
  if (omegaKeys.includes(code)) {
    unlockedSlots.omega = true;
    matched = true;
  }

  if (matched) {
    syncVaultSlotsUI();
    renderCards();
    showToast(t().vaultSuccessToast);
  } else {
    failedVaultAttempts += 1;
    syncVaultSlotsUI();
    showToast(t().vaultWrongToast(failedVaultAttempts));
  }
}

function handleSecretBadgeTap() {
  badgeTapCount += 1;
  clearTimeout(badgeTapTimer);
  badgeTapTimer = setTimeout(() => { badgeTapCount = 0; }, 1400);

  if (badgeTapCount >= 5) {
    badgeTapCount = 0;
    openVaultPanel();
  }
}

function renderCollectionsBar() {
  const chipsWrap = document.getElementById("collectionChips");
  chipsWrap.innerHTML = "";
  Object.keys(collections).forEach(name => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "collection-chip" + (name === activeCollection ? " active" : "");
    const count = (collections[name] || []).length;
    btn.textContent = `${name} (${count})`;
    btn.onclick = () => {
      activeCollection = name;
      renderCollectionsBar();
      renderCards();
    };
    chipsWrap.appendChild(btn);
  });

  const assignBtn = document.getElementById("assignActiveColBtn");
  assignBtn.classList.toggle("active", assignMode);
}

function createCollection() {
  const input = document.getElementById("newCollectionInput");
  const name = input.value.trim();
  if (!name) return;
  if (!collections[name]) {
    collections[name] = [];
    localStorage.setItem("sgm_hub_collections", JSON.stringify(collections));
  }
  activeCollection = name;
  input.value = "";
  renderCollectionsBar();
  renderCards();
}

function toggleAssignMode() {
  assignMode = !assignMode;
  renderCollectionsBar();
  renderCards();
}

function toggleItemInActiveCollection(id) {
  if (!collections[activeCollection]) collections[activeCollection] = [];
  const arr = collections[activeCollection];
  if (arr.includes(id)) {
    collections[activeCollection] = arr.filter(x => x !== id);
  } else {
    collections[activeCollection].push(id);
  }
  localStorage.setItem("sgm_hub_collections", JSON.stringify(collections));
  renderCollectionsBar();
  renderCards();
}

function buildHubBackupPayload() {
  return {
    version: "7.0-ultimate",
    lang: currentLang,
    theme: themeSelect.value,
    sortMode,
    lowFxMode,
    savedIds,
    downloadedIds,
    collections
  };
}

function exportHubJson() {
  const box = document.getElementById("jsonStateBox");
  box.value = JSON.stringify(buildHubBackupPayload(), null, 2);
  showToast(t().jsonExportedToast);
}

function copyHubJson() {
  const box = document.getElementById("jsonStateBox");
  if (!box.value.trim()) {
    box.value = JSON.stringify(buildHubBackupPayload(), null, 2);
  }
  copyTextToClipboard(box.value, t().jsonCopiedToast);
}

function importHubJson() {
  const box = document.getElementById("jsonStateBox");
  try {
    const parsed = JSON.parse(box.value);
    if (!parsed || typeof parsed !== "object") throw new Error("Invalid");
    if (parsed.lang === "tr" || parsed.lang === "en") {
      currentLang = parsed.lang;
      localStorage.setItem("sgm_hub_lang", currentLang);
    }
    if (parsed.theme && themes[parsed.theme]) {
      themeSelect.value = parsed.theme;
      changeTheme(parsed.theme);
    }
    if (parsed.sortMode) {
      sortMode = parsed.sortMode;
      localStorage.setItem("sgm_hub_sort_mode", sortMode);
    }
    if (typeof parsed.lowFxMode === "boolean") {
      lowFxMode = parsed.lowFxMode;
      applyFxMode();
    }
    if (Array.isArray(parsed.savedIds)) {
      savedIds = parsed.savedIds.filter(id => id !== "geometry-dash");
      localStorage.setItem("sgm_hub_saved_ids", JSON.stringify(savedIds));
    }
    if (Array.isArray(parsed.downloadedIds)) {
      downloadedIds = parsed.downloadedIds.filter(id => id !== "geometry-dash");
      localStorage.setItem("sgm_hub_downloaded_ids", JSON.stringify(downloadedIds));
    }
    if (parsed.collections && typeof parsed.collections === "object") {
      collections = parsed.collections;
      activeCollection = Object.keys(collections)[0] || "Favorites";
      localStorage.setItem("sgm_hub_collections", JSON.stringify(collections));
    }
    applyLanguageUI();
    renderCollectionsBar();
    updateRadarStats();
    showToast(t().jsonImportedToast);
  } catch (err) {
    showToast(t().jsonInvalidToast);
  }
}

async function syncRemoteCatalog() {
  if (!REMOTE_CATALOG_URL) {
    showToast(t().remoteFallbackToast);
    return;
  }
  try {
    const res = await fetch(REMOTE_CATALOG_URL, { cache: "no-store" });
    if (!res.ok) throw new Error("Network error");
    const data = await res.json();
    if (Array.isArray(data) && data.length > 0) {
      apkList = data;
      localStorage.setItem("sgm_hub_cached_catalog", JSON.stringify(apkList));
      updateRadarStats();
      renderCards();
      showToast(t().remoteSyncedToast);
    } else {
      showToast(t().remoteFallbackToast);
    }
  } catch (err) {
    showToast(t().remoteFallbackToast);
  }
}

function applyLanguageUI() {
  const dict = t();
  document.documentElement.lang = dict.htmlLang;
  document.title = dict.pageTitle;
  langSelect.value = currentLang;

  document.getElementById("versionChip").textContent = dict.versionChip;
  document.getElementById("volumeBox").title = dict.volumeTitle;
  themeSelect.title = dict.themeTitle;
  fxToggleBtn.textContent = lowFxMode ? dict.fxLow : dict.fxFull;

  Array.from(themeSelect.options).forEach((opt, idx) => {
    if (dict.themes[idx]) opt.textContent = dict.themes[idx];
  });

  document.getElementById("lblTotal").textContent = dict.lblTotal;
  document.getElementById("lblPopular").textContent = dict.lblPopular;
  document.getElementById("lblDownloads").textContent = dict.lblDownloads;

  sortSelect.options[0].textContent = dict.sortPopular;
  sortSelect.options[1].textContent = dict.sortAz;
  sortSelect.options[2].textContent = dict.sortZa;
  sortSelect.options[3].textContent = dict.sortNewest;
  sortSelect.value = sortMode;

  document.getElementById("syncRemoteBtn").textContent = dict.syncJsonBtn;
  document.getElementById("ioPanelBtn").textContent = dict.backupJsonBtn;
  clearDownloadsBtn.textContent = dict.clearDownloads;

  document.getElementById("searchInput").placeholder = dict.searchPlaceholder;
  document.querySelector('.tab-btn[data-cat="all"]').textContent = dict.tabAll;
  document.querySelector('.tab-btn[data-cat="popular"]').textContent = dict.tabPopular;
  document.querySelector('.tab-btn[data-cat="game"]').textContent = dict.tabGames;
  document.querySelector('.tab-btn[data-cat="sgm"]').textContent = dict.tabSgm;
  document.querySelector('.tab-btn[data-cat="tool"]').textContent = dict.tabTools;
  document.querySelector('.tab-btn[data-cat="downloads"]').textContent = dict.tabDownloads;
  document.querySelector('.tab-btn[data-cat="collections"]').textContent = dict.tabCollections;
  document.getElementById("ecoTabBtn").textContent = dict.tabEco;
  document.getElementById("modsTabBtn").textContent = dict.tabMods;

  document.getElementById("newCollectionInput").placeholder = dict.newColPlaceholder;
  document.getElementById("createCollectionBtn").textContent = dict.createColBtn;
  document.getElementById("assignActiveColBtn").textContent = dict.assignColBtn;

  document.getElementById("ecoTitle").textContent = dict.ecoTitle;
  document.getElementById("modsTitle").textContent = dict.modsTitle;
  document.getElementById("vaultTitle").textContent = dict.vaultTitle;
  document.getElementById("vaultSub").textContent = dict.vaultSub;
  document.getElementById("vaultUnlockBtn").textContent = dict.vaultUnlockBtn;
  document.getElementById("vaultHintText").textContent = dict.vaultHintText;
  document.getElementById("ioTitle").textContent = dict.ioTitle;
  document.getElementById("ioSub").textContent = dict.ioSub;
  document.getElementById("exportJsonBtn").textContent = dict.exportJsonBtn;
  document.getElementById("copyJsonBtn").textContent = dict.copyJsonBtn;
  document.getElementById("importJsonBtn").textContent = dict.importJsonBtn;
  document.getElementById("footerText").innerHTML = dict.footerHtml;

  updateNetworkBadge();
  updateVolumeUI();
  syncVaultSlotsUI();
  renderCollectionsBar();
  updateRadarStats();
  renderCards();
}

function changeLanguage(lang) {
  if (lang !== "tr" && lang !== "en") return;
  currentLang = lang;
  localStorage.setItem("sgm_hub_lang", currentLang);
  applyLanguageUI();
  showToast(t().langChangedToast);
}

function updateNetworkBadge() {
  const dict = t();
  const dot = document.getElementById("radarDot");
  const text = document.getElementById("radarNetText");
  if (navigator.onLine) {
    dot.classList.remove("offline");
    text.textContent = dict.netOnline;
  } else {
    dot.classList.add("offline");
    text.textContent = dict.netOffline;
  }
}

window.addEventListener("online", updateNetworkBadge);
window.addEventListener("offline", updateNetworkBadge);

function updateRadarStats() {
  const activeItems = apkList.filter(i => !i.outOfOrder && !i.secret);
  const combinedSet = new Set([...savedIds, ...downloadedIds]);
  document.getElementById("totalCount").textContent = activeItems.length;
  document.getElementById("popularCount").textContent = activeItems.filter(i => i.popular).length;
  document.getElementById("myDownloadsCount").textContent = combinedSet.size;
}

function changeSortMode(mode) {
  sortMode = mode;
  localStorage.setItem("sgm_hub_sort_mode", sortMode);
  renderCards();
  showToast(t().sortChangedToast);
}

function clearDownloadsList() {
  savedIds = [];
  downloadedIds = [];
  localStorage.setItem("sgm_hub_saved_ids", "[]");
  localStorage.setItem("sgm_hub_downloaded_ids", "[]");
  updateRadarStats();
  renderCards();
  showToast(t().clearedToast);
}

function updateVolumeUI() {
  const dict = t();
  const effectiveVol = isMuted ? 0 : currentVolume;
  audio.volume = effectiveVol / 100;
  volumeSlider.value = effectiveVol;
  volumeLabel.textContent = `${effectiveVol}%`;

  const pct = effectiveVol;
  volumeSlider.style.background = `linear-gradient(to right, var(--accent) 0%, var(--accent) ${pct}%, rgba(255,255,255,0.16) ${pct}%, rgba(255,255,255,0.16) 100%)`;

  if (isMuted || effectiveVol === 0) {
    musicBtn.textContent = dict.musicOff;
  } else {
    musicBtn.textContent = dict.musicOn;
  }
}

function tryPlayMusic() {
  if (isMuted || currentVolume === 0) return;
  audio.muted = false;
  audio.volume = currentVolume / 100;
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.then === "function") {
    playPromise.then(() => {
      musicStarted = true;
      pausedByBackground = false;
      updateVolumeUI();
    }).catch(() => {});
  } else if (!audio.paused) {
    musicStarted = true;
    pausedByBackground = false;
  }
}

function pauseForBackground() {
  if (!audio.paused) {
    pausedByBackground = true;
    audio.pause();
  }
}

function resumeFromBackground() {
  if (pausedByBackground && !isMuted && currentVolume > 0) {
    pausedByBackground = false;
    tryPlayMusic();
  }
}

function bindAutoplayUnlock() {
  const unlock = () => {
    tryPlayMusic();
    if (musicStarted) {
      document.removeEventListener("pointerdown", unlock);
      document.removeEventListener("touchstart", unlock);
      document.removeEventListener("keydown", unlock);
    }
  };
  document.addEventListener("pointerdown", unlock, { passive: true });
  document.addEventListener("touchstart", unlock, { passive: true });
  document.addEventListener("keydown", unlock, { passive: true });
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    pauseForBackground();
  } else {
    resumeFromBackground();
  }
});

window.addEventListener("pagehide", pauseForBackground);
window.addEventListener("freeze", pauseForBackground);
window.addEventListener("blur", () => {
  setTimeout(() => {
    if (document.hidden || !document.hasFocus()) {
      pauseForBackground();
    }
  }, 150);
});
window.addEventListener("focus", resumeFromBackground);

function setVolume(val) {
  const parsed = Math.max(0, Math.min(100, Number(val)));
  currentVolume = parsed;
  if (parsed > 0) {
    lastNonZeroVolume = parsed;
    isMuted = false;
    pausedByBackground = false;
    if (!document.hidden) {
      tryPlayMusic();
    }
  } else {
    isMuted = true;
    pausedByBackground = false;
    audio.pause();
  }
  updateVolumeUI();
}

function toggleMusic() {
  if (audio.paused || isMuted || currentVolume === 0) {
    isMuted = false;
    pausedByBackground = false;
    currentVolume = lastNonZeroVolume > 0 ? lastNonZeroVolume : 25;
    audio.muted = false;
    updateVolumeUI();
    tryPlayMusic();
  } else {
    lastNonZeroVolume = currentVolume > 0 ? currentVolume : 25;
    isMuted = true;
    pausedByBackground = false;
    audio.pause();
    updateVolumeUI();
  }
}

function changeTheme(themeKey) {
  const tTheme = themes[themeKey] || themes.purple;
  const root = document.documentElement.style;
  root.setProperty("--bg-primary", tTheme.bg1);
  root.setProperty("--bg-secondary", tTheme.bg2);
  root.setProperty("--bg-card", tTheme.card);
  root.setProperty("--accent", tTheme.acc);
  root.setProperty("--accent-glow", tTheme.glow);
  root.setProperty("--text-main", tTheme.txt);
  root.setProperty("--text-muted", tTheme.mut);
  root.setProperty("--border-color", tTheme.brd);
  localStorage.setItem("sgm_game_hub_theme", themeKey);
  updateVolumeUI();
}

function closeDropdownPanels() {
  activePanel = null;
  modsPanel.classList.remove("open");
  ecoPanel.classList.remove("open");
  ioPanel.classList.remove("open");
}

function setCategory(cat, btn) {
  closeDropdownPanels();
  currentCategory = cat;
  collectionBar.classList.toggle("visible", cat === "collections");
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderCards();
}

function jumpToCategory(cat) {
  const tabBtn = document.querySelector(`.tab-btn[data-cat="${cat}"]`);
  if (tabBtn) setCategory(cat, tabBtn);
}

function togglePanel(panelName, btn) {
  const isSame = activePanel === panelName;
  closeDropdownPanels();
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));

  if (!isSame) {
    activePanel = panelName;
    if (btn && btn.classList && btn.classList.contains("tab-btn")) {
      btn.classList.add("active");
    }
    if (panelName === "mods") modsPanel.classList.add("open");
    if (panelName === "eco") ecoPanel.classList.add("open");
    if (panelName === "io") {
      ioPanel.classList.add("open");
      document.getElementById("jsonStateBox").value = JSON.stringify(buildHubBackupPayload(), null, 2);
    }
  } else {
    const activeTab = document.querySelector(`.tab-btn[data-cat="${currentCategory}"]`) || document.querySelector(".tab-btn");
    if (activeTab) activeTab.classList.add("active");
    renderCards();
  }
}

function handleSearch() {
  const q = document.getElementById("searchInput").value.trim().toLowerCase();
  if (q === "vault" || q === "secret" || q === "kasa") {
    openVaultPanel();
  }
  if (activePanel) {
    closeDropdownPanels();
    document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
    const activeTab = document.querySelector(`.tab-btn[data-cat="${currentCategory}"]`);
    if (activeTab) activeTab.classList.add("active");
  }
  renderCards();
}

function copyTextToClipboard(text, message) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  } else {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }
  showToast(message);
}

function copyFileName(name, title) {
  copyTextToClipboard(name, t().copiedToast(name, title));
}

function copyDownloadLink(url, title) {
  copyTextToClipboard(url, t().linkCopiedToast(title));
}

function toggleSaveItem(id) {
  const target = apkList.find(i => i.id === id);
  if (!target || target.outOfOrder) {
    showToast(t().oooToast);
    return;
  }

  if (savedIds.includes(id)) {
    savedIds = savedIds.filter(item => item !== id);
    showToast(t().removedToast);
  } else {
    savedIds.push(id);
    showToast(t().addedToast);
  }
  localStorage.setItem("sgm_hub_saved_ids", JSON.stringify(savedIds));
  updateRadarStats();
  renderCards();
}

function launchExternalUrl(event, url) {
  if (event) event.preventDefault();
  const ua = navigator.userAgent || "";
  const isAndroid = /Android/i.test(ua);
  const isStandalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;

  if (isAndroid && isStandalone) {
    try {
      const parsed = new URL(url);
      const intentUrl = `intent://${parsed.host}${parsed.pathname}${parsed.search}#Intent;scheme=${parsed.protocol.replace(":", "")};action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;end`;
      window.location.href = intentUrl;
      return;
    } catch (e) {}
  }

  const win = window.open(url, "_blank", "noopener,noreferrer");
  if (!win) {
    window.location.assign(url);
  }
}

function openInDefaultBrowser(event, id, title, url, isOutOfOrder) {
  if (event) event.preventDefault();
  if (isOutOfOrder) {
    showToast(t().oooToast);
    return;
  }
  if (!downloadedIds.includes(id)) {
    downloadedIds.push(id);
    localStorage.setItem("sgm_hub_downloaded_ids", JSON.stringify(downloadedIds));
  }
  updateRadarStats();
  showToast(t().startedToast(title));
  launchExternalUrl(null, url);
  setTimeout(() => renderCards(), 180);
}

function isSecretVisible(item, query, isInDownloads) {
  if (!item.secret) return true;
  if (isInDownloads) return true;
  if (item.vaultSlot && unlockedSlots[item.vaultSlot]) return true;
  if (!query) return false;
  const keys = item.secretKeys || [];
  return keys.some(k => query.includes(k.toLowerCase()));
}

function renderCards() {
  const dict = t();
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const grid = document.getElementById("apkGrid");
  grid.innerHTML = "";

  const activeColItems = collections[activeCollection] || [];

  const filtered = apkList
    .filter(item => {
      const isInDownloads = !item.outOfOrder && (savedIds.includes(item.id) || downloadedIds.includes(item.id));
      if (!isSecretVisible(item, query, isInDownloads)) return false;

      const loc = dict.items[item.id] || { title: item.id, desc: "", tip: "" };
      let matchesCat = true;
      if (currentCategory === "popular") {
        matchesCat = item.popular === true && !item.outOfOrder;
      } else if (currentCategory === "downloads") {
        matchesCat = isInDownloads;
      } else if (currentCategory === "collections") {
        matchesCat = assignMode ? !item.outOfOrder : activeColItems.includes(item.id);
      } else if (currentCategory !== "all") {
        matchesCat = item.category === currentCategory;
      }

      const matchesQuery =
        !query ||
        query === "vault" ||
        query === "secret" ||
        query === "kasa" ||
        item.fileName.toLowerCase().includes(query) ||
        loc.title.toLowerCase().includes(query) ||
        item.version.toLowerCase().includes(query) ||
        loc.desc.toLowerCase().includes(query) ||
        (item.secret && (
          (item.secretKeys || []).some(k => query.includes(k.toLowerCase()))
        )) ||
        "out of order".includes(query) ||
        "arizali".includes(query);

      return matchesCat && matchesQuery;
    })
    .sort((a, b) => {
      if (a.outOfOrder !== b.outOfOrder) return a.outOfOrder ? 1 : -1;
      const titleA = (dict.items[a.id]?.title || a.id).toLowerCase();
      const titleB = (dict.items[b.id]?.title || b.id).toLowerCase();

      if (sortMode === "az") return titleA.localeCompare(titleB);
      if (sortMode === "za") return titleB.localeCompare(titleA);
      if (sortMode === "newest") return (b.order || 0) - (a.order || 0);
      return Number(b.popular) - Number(a.popular);
    });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>${dict.emptyTitle}</h3>
        <p>${currentCategory === "downloads" ? dict.emptyDownloadsDesc : dict.emptySearchDesc}</p>
      </div>
    `;
    return;
  }

  filtered.forEach((item, index) => {
    const loc = dict.items[item.id] || { title: item.id, desc: "", tip: "" };
    const safeTitle = loc.title.replace(/'/g, "\\'");
    const isSaved = !item.outOfOrder && savedIds.includes(item.id);
    const isDownloaded = !item.outOfOrder && downloadedIds.includes(item.id);
    const inActiveCol = activeColItems.includes(item.id);
    const card = document.createElement("div");

    let cardClasses = "card";
    if (item.outOfOrder) {
      cardClasses += " out-of-order";
    } else if (item.secret) {
      cardClasses += " secret-card";
    } else if (item.popular) {
      cardClasses += " popular-card";
    }

    card.className = cardClasses;
    card.style.animationDelay = `${index * 0.04}s`;

    const rightBadges = item.outOfOrder
      ? `<span class="ooo-badge">${dict.oooBadge}</span>`
      : `
        ${item.secret ? `<span class="secret-badge">${dict.secretBadge}</span>` : ""}
        ${item.popular ? `<span class="popular-badge">${dict.popularBadge}</span>` : ""}
        <span class="category-pill">${getCategoryLabel(item.category)} • ${item.version}</span>
      `;

    const statusRow = item.outOfOrder
      ? `
        <div class="status-row"><span class="ooo-notice">${dict.oooNotice}</span></div>
        <div class="ooo-glitch-code">[0xERR_GHOST//GD_RUST] :: SECTOR_UNMAPPED // DUMP_FAIL</div>
      `
      : (isDownloaded ? `<div class="status-row"><span class="downloaded-tag">${dict.downloadedTag}</span></div>` : "");

    const btnClass = item.outOfOrder ? "download-btn disabled-btn" : "download-btn";
    const btnText = item.outOfOrder ? dict.oooBtn : `${dict.downloadApk} (${item.version})`;
    const btnHref = item.outOfOrder ? "javascript:void(0)" : item.url;
    const btnTarget = item.outOfOrder ? "" : 'target="_blank" rel="external noopener noreferrer"';

    const colButtonHtml = (currentCategory === "collections" || assignMode) && !item.outOfOrder
      ? `<button type="button" class="icon-btn${inActiveCol ? " saved" : ""}" onclick="toggleItemInActiveCollection('${item.id}')" title="${activeCollection}">${inActiveCol ? "✓" : "+"}</button>`
      : "";

    card.innerHTML = `
      <div>
        <div class="card-top">
          <span class="apk-tag" onclick="copyFileName('${item.fileName}', '${safeTitle}')" title="${item.fileName}">${item.fileName}</span>
          <div class="badges-right">${rightBadges}</div>
        </div>
        <h2>${loc.title}</h2>
        <p>${loc.desc}</p>
        ${loc.tip ? `<div class="tip-box">${loc.tip}</div>` : ""}
        ${statusRow}
      </div>
      <div class="card-actions">
        <a
          href="${btnHref}"
          ${btnTarget}
          class="${btnClass}"
          onclick="openInDefaultBrowser(event, '${item.id}', '${safeTitle}', '${item.url}', ${item.outOfOrder})"
        >
          ${btnText}
        </a>
        <button
          type="button"
          class="icon-btn"
          ${item.outOfOrder ? "disabled" : ""}
          onclick="copyDownloadLink('${item.url}', '${safeTitle}')"
          title="${dict.copyLinkTitle}"
        >
          🔗
        </button>
        ${colButtonHtml}
        <button
          type="button"
          class="icon-btn${isSaved ? " saved" : ""}"
          ${item.outOfOrder ? "disabled" : ""}
          onclick="toggleSaveItem('${item.id}')"
          title="${isSaved ? dict.saveRemove : dict.saveAdd}"
        >
          ${isSaved ? "★" : "☆"}
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

const savedTheme = localStorage.getItem("sgm_game_hub_theme") || "purple";
themeSelect.value = savedTheme;
changeTheme(savedTheme);
applyFxMode();
applyLanguageUI();
bindAutoplayUnlock();
tryPlayMusic();
