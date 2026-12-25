/* =========================================================
   SİTE İÇERİĞİ — Sadece bu dosyayı düzenlemen yeterli.
   Boş bırakılan ("") linkler sitede "Yakında" olarak görünür.
   İki dilli metinler { tr: "...", en: "..." } biçimindedir; düz metin iki dilde de aynen gösterilir.
   ========================================================= */
window.SITE = {
  name: "Uğur Ekmekçi",
  title: { tr: "Mobil Oyun ve Program Geliştiricisi", en: "Mobile Game and Software Developer" },
  headline: { tr: "Uğur Ekmekçi: Google Play uygulamaları", en: "Uğur Ekmekçi: apps and games" },   // yalnızca ekran okuyucu ve arama motoru için
  bio: { tr: "Uygulama çalışmalarım aşağıda, göz atmayı unutma.", en: "My apps are below. Take a look." },
  about: { tr: "Android için oyunlar ve uygulamalar, Windows için küçük araçlar geliştiriyorum. Fikirden mağazaya kadar her aşamasını kendim yapıyorum.", en: "I build games and apps for Android and small tools for Windows, and I do every step myself, from the idea to the store." },
  avatar: "assets/profil.svg",

  // "Teste katıl" formundan gelen e-postalar bu adrese gider (davet.html de bunu kullanır)
  testerEmail: "wxqervv@gmail.com",

  // Google Play geliştirici sayfası
  play: {
    developer: "uekm",
    url: "https://play.google.com/store/apps/developer?id=uekm"
  },

  // Tanıtım videosu: YouTube video ID'si VEYA mp4 dosyası
  video: {
    youtubeId: "S9PZqFCZPd4",
    file: "",               // örn: "assets/tanitim.mp4"
    poster: ""
  },

  // Taşkın: fizik simülasyonu videoları. file: uzantısız yol (yanında .mp4 ve .webp durur). url'si boş hesap "Yakında" görünür.
  clips: {
    name: "Taşkın",
    subtitle: { tr: "Fizik simülasyonu videoları", en: "Physics simulation videos" },
    description: { tr: "Toplar, çarklar, yıkılan kuleler. Görüntüyü de sesi de kendi yazdığım fizik motoru üretiyor. Sesini açmak için bir videoya dokun.", en: "Balls, wheels and collapsing towers. My own physics engine makes both the picture and the sound. Tap a video to hear it." },
    icon: "assets/taskin-ikon.webp",
    color: "#3b3f8f",
    feature: {
      file: "assets/taskin-tanitim",
      title: { tr: "On iki dünya, tek video", en: "Twelve worlds, one video" },
      text: { tr: "Bir kabın içinden öbür dünyaya geçiyor, sahneler üst üste biniyor. Yeni videolar Instagram'da, @crash.notes hesabında.", en: "One world opens inside another and the scenes stack up. New videos go up on Instagram at @crash.notes." },
      cta: { tr: "Instagram'da izle", en: "Watch on Instagram" },
      url: "https://www.instagram.com/crash.notes/"
    },
    items: [
      { file: "assets/taskin-yikim",   title: { tr: "Sarkaç", en: "Wrecking ball" } },
      { file: "assets/taskin-ezme",    title: { tr: "Pistonlar", en: "Pistons" } },
      { file: "assets/taskin-raflar",  title: { tr: "Raflar", en: "Shelves" } },
      { file: "assets/taskin-carklar", title: { tr: "Çarklar", en: "Wheels" } },
      { file: "assets/taskin-katlar",  title: { tr: "Katlar", en: "Floors" } }
    ],
    links: [
      { type: "youtube",   url: "https://www.youtube.com/@taskinfizik" },
      { type: "instagram", url: "https://www.instagram.com/crash.notes/" }
    ]
  },

  // Uygulamalarım ("Teste katıl" linki olanlar kapalı testte)
  // phones: telefon çerçevesinde gösterilen dikey ekran görüntüleri (ortadaki ilk sırada). color: kutunun rengi. featured: öne çıkan uygulama.
  // short: dikey YouTube Short (yanında ayrı kutu). video: yatay YouTube videosu, görselin yerinde oynar.
  apps: [
    {
      name: "Kahve Masası",
      subtitle: { tr: "101 Okey & Kart Oyunları", en: "101 Okey & card games" },
      status: { tr: "Yayında", en: "Live" },
      description: { tr: "101 Okey, Batak, King ve Pişti tek masada. Akıllı botlarla internetsiz oyna ya da canlı masaya otur.", en: "101 Okey, Batak, King and Pişti at one table. Play offline against smart bots or sit down at a live table." },
      icon: "assets/kahve-ikon.webp",
      image: { tr: "assets/kahve-ekran.webp", en: "assets/kahve-ekran-en.webp" },
      phones: ["assets/kahve-tel-1.webp", "assets/kahve-tel-2.webp", "assets/kahve-tel-3.webp"],
      color: "#1d5a44",
      featured: true,
      short: { tr: "HrDy6F-vh1o", en: "r_U_su9fnjo" },       // YouTube Short ID (boşsa gösterilmez)
      tags: ["Android", "Unity", "Çevrimiçi"],
      links: [
        { label: { tr: "Google Play'den indir", en: "Get it on Google Play" }, url: "https://play.google.com/store/apps/details?id=com.okeyuniverse.okey101" }
      ]
    },
    {
      name: { tr: "İz Pusula", en: "Data Compass" },
      subtitle: { tr: "Mobil veri ve kota takibi", en: "Mobile data and quota tracker" },
      status: { tr: "Yayında", en: "Live" },
      description: { tr: "Mobil verin nereye gidiyor? Kotanı izle, veri yiyen uygulamayı bul, tek dokunuşla engelle. Hesap gerekmez.", en: "Where does your mobile data go? Track your quota, find the app that eats your data and block it with one tap. No account needed." },
      icon: "assets/izpusula-ikon.webp",
      image: { tr: "assets/izpusula-ekran.webp", en: "assets/izpusula-ekran-en.webp" },
      phones: { tr: ["assets/izpusula-tel-1.webp", "assets/izpusula-tel-2.webp", "assets/izpusula-tel-3.webp"], en: ["assets/izpusula-tel-1-en.webp", "assets/izpusula-tel-2-en.webp", "assets/izpusula-tel-3-en.webp"] },
      color: "#12313b",
      short: { tr: "ZNMVD-byJ_s", en: "" },   // İngilizce Short yok: yerine yatay tanıtım görsel alanında oynar
      video: { tr: "", en: "JnMW72y73TY" },
      tags: ["Android", "Kotlin", "Gizlilik"],
      links: [
        { label: { tr: "Google Play'den indir", en: "Get it on Google Play" }, url: "https://play.google.com/store/apps/details?id=com.izpusula.app" },
        { label: { tr: "Gizlilik", en: "Privacy" }, url: "https://uekmekci.github.io/izpusula/" }
      ]
    },
    {
      name: { tr: "Huddle: Dilek Adaları", en: "Huddle: Wish Islands" },
      subtitle: { tr: "5–13 yaş yapı oyunu", en: "Building game for ages 5–13" },
      status: { tr: "Kapalı test", en: "Closed test" },
      description: { tr: "Mıknatıslı parçalarla kur, fizikle dene. Aynı yapı her karakterde başka davranır. Reklamsız, veri toplamaz.", en: "Build with magnetic pieces and test with physics. The same build behaves differently with each character. No ads, no data collection." },
      icon: "assets/huddle-ikon.webp",
      image: { tr: "assets/huddle-ekran.webp", en: "assets/huddle-ekran-en.webp" },
      color: "#6fb8e6",
      short: "",                  // Huddle için henüz Short yok
      video: { tr: "egw_gQ59e1A", en: "kzkGS4nRQjM" },
      tags: ["Android", "Three.js", "Çocuk"],
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.huddle.dilek" },
        { label: { tr: "Teste katıl", en: "Join the test" }, url: "https://play.google.com/apps/testing/com.huddle.dilek" }
      ]
    },
    {
      name: "Touch Edge",
      subtitle: { tr: "Windows için touchpad kısayolları", en: "Touchpad shortcuts for Windows" },
      status: { tr: "Yayında", en: "Live" },
      description: { tr: "Dizüstünün touchpad'inde kenarı kaydır: ses, parlaklık, şarkı, pencere. Köşeye çift dokun: istediğin program açılsın. Ücretsiz ve açık kaynak.", en: "Slide along the edge of your laptop's touchpad: volume, brightness, track, windows. Double-tap a corner to open any app. Free and open source." },
      icon: "assets/touchedge-ikon.webp",
      image: { tr: "assets/touchedge-ekran.webp", en: "assets/touchedge-ekran-en.webp" },
      color: "#3d4d48",
      short: "",
      tags: ["Windows", "C#", "Açık kaynak"],
      links: [
        { label: { tr: "Windows için indir", en: "Download for Windows" }, url: "https://github.com/uekmekci/touch-edge/releases/latest/download/TouchEdge.exe" },
        { label: "GitHub", url: "https://github.com/uekmekci/touch-edge" }
      ]
    },
    {
      name: "Win Bar Desktop",
      subtitle: { tr: "Windows için masaüstü kabuğu", en: "Desktop shell for Windows" },
      status: { tr: "Yayında", en: "Live" },
      description: { tr: "Görev çubuğu yerine üstünden güneşin geçtiği bir bar; başlatıcı, denetim merkezi, saat ve hava, dosya yöneticisi, hesap makinesi, ekran görüntüsü aracı. Rust ile yazıldı, ücretsiz ve açık kaynak.", en: "A bar the sun travels along instead of the taskbar, plus a launcher, control center, clock and weather, file manager, calculator and screenshot tool. Written in Rust, free and open source." },
      icon: "assets/winbar-ikon.webp",
      image: "assets/winbar-ekran.webp",
      color: "#4a3550",
      short: "",
      tags: ["Windows", "Rust", "Açık kaynak"],
      links: [
        { label: { tr: "Windows için indir", en: "Download for Windows" }, url: "https://github.com/uekmekci/win-bar-desktop/releases/latest/download/WinBarDesktop.exe" },
        { label: "GitHub", url: "https://github.com/uekmekci/win-bar-desktop" }
      ]
    }
  ],

  // Sosyal medya — url'yi doldurman yeterli. Tipler:
  // instagram, youtube, tiktok, x, linkedin, github, facebook, telegram, email, web
  socials: [
    { type: "instagram", label: "crash.notes", url: "https://www.instagram.com/crash.notes/" },
    { type: "instagram", label: "Kahve Masası", url: "https://www.instagram.com/kahvemasasi.oyun/" },
    { type: "youtube",   url: "https://www.youtube.com/channel/UCX2BWOb_jQo1RX1HVcXdi0A" },
    { type: "tiktok",    url: "" },
    { type: "x",         url: "" },
    { type: "github",    url: "https://github.com/uekmekci" },
    { type: "email",     url: "" }    // örn: "ad@ornek.com"
  ]
};
