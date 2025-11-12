// Menü kontrolü
const menuBtn = document.getElementById("menuBtn");
const sideMenu = document.getElementById("sideMenu");
const closeMenu = document.getElementById("closeMenu");
const mainContent = document.getElementById("mainContent");

menuBtn.onclick = () => sideMenu.classList.add("open");
closeMenu.onclick = () => sideMenu.classList.remove("open");

// Menü tıklama işlemleri
const menuItems = document.querySelectorAll(".menu-item");
menuItems.forEach(item => {
  item.addEventListener("click", () => {
    const page = item.getAttribute("data-page");
    showPage(page);
    sideMenu.classList.remove("open");
  });
});

function showPage(page) {
  if (page === "anasayfa") {
    mainContent.innerHTML = `
      <h2>Duygu Analiz Aracı</h2>
      <textarea id="text-area" placeholder="Bir cümle yazınız..."></textarea>
      <button id="analyze-btn">Analiz Et</button>
      <div class="card">
        <p id="sentiment"></p>
        <p id="suggestions"></p>
      </div>
    `;
    addAnalysisLogic(); // Analiz sistemi yeniden etkinleştir
  } else if (page === "proje") {
    mainContent.innerHTML = `
      <h2>Proje Hakkında</h2>
      <p>Merhaba! Biz <b>Ülker Yörükoğlu Bilim ve Sanat Merkezi</b> öğrencileriyiz. 
      Bu yıl <b>TÜBİTAK 2204-A</b> yarışmasına katıldık. 
      Amacımız, aileler ve 12-17 yaş arası ergenler arasındaki iletişim sorunlarını azaltmak; 
      karşılıklı anlayışı ve duygusal farkındalığı güçlendirmektir. 💬</p>
    `;
  } else if (page === "yaygin") {
    mainContent.innerHTML = `
      <h2>Yaygınlaştırma Nedir?</h2>
      <p>Biliyorsunuz ki kavga ederken, sinirliyken ya da üzgünken çoğu zaman 
      <b>genelleyici</b> ifadeler kullanırız. 
      Bu durum iletişimi zorlaştırır. 
      Örneğin, “Sen beni hiç sevmedin.” demekle 
      “Bazen beni sevdiğini hissedemiyorum.” demek arasında büyük bir fark vardır.  
      Bizim amacımız, olumsuz ve kırıcı ifadeler yerine 
      aynı anlamı taşıyan ama daha <b>pozitif ve yapıcı</b> cümleler kurmayı 
      ve bu dili çevremizde <b>yaygınlaştırmayı</b> sağlamaktır. 🌱</p>
    `;
  } else if (page === "ulas") {
    mainContent.innerHTML = `
      <h2>Bize Ulaşın</h2>
      <p>Bu kısım yakında aktif hale gelecektir. 💌</p>
    `;
  }
}

// Duygu analizi sistemi
function addAnalysisLogic() {
  const textArea = document.getElementById("text-area");
  const analyzeBtn = document.getElementById("analyze-btn");
  const sentimentText = document.getElementById("sentiment");
  const suggestionText = document.getElementById("suggestions");

  const negativeWords = ["nefret", "sevmiyorum", "hiç", "asla", "berbat", "kötü", "yetersiz", "sinir", "kızgın"];
  const positiveWords = ["seviyorum", "mutlu", "iyi", "harika", "güzel", "başarılı", "teşekkür", "memnun", "pozitif"];

  analyzeBtn.addEventListener("click", () => {
    const sentence = textArea.value.toLowerCase();
    document.body.className = "";

    let sentiment = "Nötr 🙂";
    let suggestion = "";

    if (negativeWords.some(w => sentence.includes(w))) {
      document.body.classList.add("negative");
      sentiment = "Negatif 😔";
      suggestion = "Bu cümle biraz sert olmuş. Daha yumuşak bir şekilde ifade etmeyi deneyebilirsin 💬\n\nÖrneğin:\n“Sen beni hiç sevmedin.” yerine “Bazen beni sevdiğini hissedemiyorum.” diyebilirsin.";
    } else if (positiveWords.some(w => sentence.includes(w))) {
      document.body.classList.add("positive");
      sentiment = "Pozitif 😊";
      suggestion = "Harika! Cümlen oldukça pozitif görünüyor 🌸";
    } else {
      document.body.classList.add("neutral");
      sentiment = "Nötr 🙂";
      suggestion = "Cümlen nötr bir ifade taşıyor. Duyguyu biraz daha belirginleştirebilirsin 💡";
    }

    sentimentText.textContent = sentiment;
    suggestionText.textContent = suggestion;
  });
}

// Sayfa yüklendiğinde analiz sistemi aktif
addAnalysisLogic();
