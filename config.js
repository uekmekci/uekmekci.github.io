/* =========================================================
   SİTE İÇERİĞİ — Sadece bu dosyayı düzenlemen yeterli.
   ========================================================= */
window.SITE = {
  name: "Uğur EKMEKÇİ",
  title: "Mobil & Web Uygulama Geliştirici",
  bio: "Kullanıcıların hayatını kolaylaştıran uygulamalar geliştiriyorum. Aşağıda projelerime, tanıtım videoma ve sosyal medya hesaplarıma ulaşabilirsin.",
  avatar: "assets/profil.svg", // örn: "assets/profil.jpg" (boş bırakırsan baş harfler gösterilir)

  // Tanıtım videosu: YouTube video ID'si VEYA mp4 dosyası
  video: {
    youtubeId: "",          // örn: "dQw4w9WgXcQ"
    file: "",               // örn: "assets/tanitim.mp4"
    poster: ""              // mp4 için kapak görseli (isteğe bağlı)
  },

  // Uygulamalar
  apps: [
    {
      name: "Uygulama 1",
      description: "Bu uygulamanın ne işe yaradığını anlatan kısa bir açıklama.",
      icon: "📱",            // emoji VEYA görsel yolu: "assets/app1.png"
      tags: ["Android", "Kotlin"],
      links: [
        { label: "Google Play", url: "#" },
        { label: "GitHub", url: "#" }
      ]
    },
    {
      name: "Uygulama 2",
      description: "İkinci projenin kısa tanıtımı. Öne çıkan özelliklerini yaz.",
      icon: "🌐",
      tags: ["Web", "JavaScript"],
      links: [{ label: "Siteyi Aç", url: "#" }]
    },
    {
      name: "Uygulama 3",
      description: "Üçüncü proje. İstediğin kadar uygulama ekleyebilirsin.",
      icon: "🎬",
      tags: ["iOS", "Swift"],
      links: [{ label: "App Store", url: "#" }]
    }
  ],

  // Sosyal medya — desteklenen tipler:
  // github, instagram, x, youtube, linkedin, tiktok, facebook, telegram, email, web
  socials: [
    { type: "github",    url: "https://github.com/" },
    { type: "instagram", url: "https://instagram.com/" },
    { type: "youtube",   url: "https://youtube.com/" },
    { type: "x",         url: "https://x.com/" },
    { type: "linkedin",  url: "https://linkedin.com/" }
  ]
};
