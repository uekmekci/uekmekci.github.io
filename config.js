/* =========================================================
   SİTE İÇERİĞİ — Sadece bu dosyayı düzenlemen yeterli.
   Boş bırakılan ("") linkler sitede "Yakında" olarak görünür.
   ========================================================= */
window.SITE = {
  name: "Uğur Ekmekçi",
  title: "Mobil oyun ve uygulama geliştiricisi",
  headline: "Telefonda keyifle oynanan oyunlar ve işe yarayan uygulamalar yapıyorum.",
  bio: "Android için oyunlar ve uygulamalar geliştiriyorum. Google Play'e yüklediğim üç uygulama kapalı testte, yakında herkese açık.",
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

  // Google Play'e yüklediğim, henüz herkese açık olmayan uygulamalar
  apps: [
    {
      name: "Kahve Masası",
      subtitle: "101 Okey & Kart Oyunları",
      status: "Kapalı test",
      description: "101 Okey, Batak, King ve Pişti tek masada. Akıllı botlarla internetsiz oyna ya da canlı masaya otur.",
      icon: "assets/kahve-ikon.webp",
      image: "assets/kahve-ekran.webp",
      short: "HrDy6F-vh1o",       // YouTube Short ID (boşsa gösterilmez)
      tags: ["Android", "Unity", "Çevrimiçi"],
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.okeyuniverse.okey101" },
        { label: "Teste katıl", url: "https://play.google.com/apps/testing/com.okeyuniverse.okey101" }
      ]
    },
    {
      name: "İz Pusula",
      subtitle: "Mobil veri ve kota takibi",
      status: "Kapalı test",
      description: "Mobil verin nereye gidiyor? Kotanı izle, veri yiyen uygulamayı bul, tek dokunuşla engelle. Hesap gerekmez.",
      icon: "assets/izpusula-ikon.webp",
      image: "assets/izpusula-ekran.webp",
      short: "ZNMVD-byJ_s",
      tags: ["Android", "Kotlin", "Gizlilik"],
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.izpusula.app" },
        { label: "Teste katıl", url: "https://play.google.com/apps/testing/com.izpusula.app" },
        { label: "Gizlilik", url: "https://uekmekci.github.io/izpusula/" }
      ]
    },
    {
      name: "Huddle: Dilek Adaları",
      subtitle: "5–13 yaş yapı oyunu",
      status: "Kapalı test",
      description: "Mıknatıslı parçalarla kur, fizikle dene. Aynı yapı her karakterde başka davranır. Reklamsız, veri toplamaz.",
      icon: "assets/huddle-ikon.webp",
      image: "assets/huddle-ekran.webp",
      short: "",                  // Huddle için henüz Short yok
      tags: ["Android", "Three.js", "Çocuk"],
      links: [
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.huddle.dilek" },
        { label: "Teste katıl", url: "https://play.google.com/apps/testing/com.huddle.dilek" }
      ]
    }
  ],

  // Sosyal medya — url'yi doldurman yeterli. Tipler:
  // instagram, youtube, tiktok, x, linkedin, github, facebook, telegram, email, web
  socials: [
    { type: "instagram", url: "" },   // örn: "https://instagram.com/kullaniciadi"
    { type: "youtube",   url: "https://www.youtube.com/channel/UCX2BWOb_jQo1RX1HVcXdi0A" },
    { type: "tiktok",    url: "" },
    { type: "x",         url: "" },
    { type: "linkedin",  url: "" },
    { type: "github",    url: "https://github.com/uekmekci" },
    { type: "email",     url: "" }    // örn: "ad@ornek.com"
  ]
};
