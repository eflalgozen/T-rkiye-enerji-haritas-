// --- 1. Haritayı Başlatma ---
// Haritayı, HTML'deki 'mapid' ID'li div içine yerleştir.
var mymap = L.map('mapid').setView([39.0, 35.0], 6); // Türkiye'nin ortası, zoom seviyesi 6

// OpenStreetMap katmanını (haritanın kendisi) ekliyoruz.
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: 'Harita verisi &copy; OpenStreetMap'
}).addTo(mymap);


// --- 2. Enerji Santrali Verileri (Veri Dizisi) ---
var enerjiVerileri = [
    {
        ad: "İzmir (Alaçatı Rüzgar Santrali)",
        tur: "RÜZGAR",
        potansiyel: "Çok Yüksek",
        yatirim: "Mevcut Kapasite: 50 MW",
        koordinatlar: [38.30, 27.90] // Enlem, Boylam
    },
    {
        ad: "Konya (Karapınar Güneş Santrali)",
        tur: "GÜNEŞ",
        potansiyel: "Yüksek",
        yatirim: "Mevcut Kapasite: 1350 MW (Büyük Yatırım)",
        koordinatlar: [37.71, 33.56]
    },
    {
        ad: "Denizli (Kızıldere Jeotermal)",
        tur: "JEOTERMAL",
        potansiyel: "Maksimum",
        yatirim: "Mevcut Kapasite: 240 MW",
        koordinatlar: [37.91, 28.78]
    },
    {
        ad: "Adana (Yenilenebilir Potansiyel)",
        tur: "GÜNEŞ / RÜZGAR",
        potansiyel: "Orta",
        yatirim: "Yeni Yatırımlar Planlanıyor",
        koordinatlar: [37.00, 35.33]
    },
    {
        ad: "Şanlıurfa (Güneş Potansiyeli)",
        tur: "GÜNEŞ",
        potansiyel: "Maksimum",
        yatirim: "Bölgesel Tarım Sulama Projeleri",
        koordinatlar: [37.15, 38.80] // Güneydoğu Anadolu
    },
    {
        ad: "Artvin (Deriner Hidroelektrik)",
        tur: "HES",
        potansiyel: "Çok Yüksek",
        yatirim: "Mevcut Kapasite: 670 MW (Baraj)",
        koordinatlar: [41.20, 41.85] // Karadeniz
    },
    {
        ad: "Eskişehir (Organize Sanayi Rüzgar)",
        tur: "RÜZGAR",
        potansiyel: "Orta",
        yatirim: "Küçük Ölçekli OSB Yatırımları",
        koordinatlar: [39.77, 30.52] // İç Batı Anadolu
    },
    {
        ad: "Mersin (Akkuyu Nükleer Potansiyel)",
        tur: "NÜKLEER",
        potansiyel: "Yüksek (Stratejik)",
        yatirim: "Yapım Aşamasında (4800 MW Planlanıyor)",
        koordinatlar: [36.19, 33.56] // Akdeniz Kıyısı
    },
    {
        ad: "İstanbul (Ambarlı Termik Santrali)",
        tur: "DOĞAL GAZ",
        potansiyel: "Orta (Stratejik Konum)",
        yatirim: "Mevcut Kapasite: 1350 MW",
        koordinatlar: [40.97, 28.70] // Marmara Bölgesi
    },
    {
        ad: "Sivas (Jeotermal Potansiyel)",
        tur: "JEOTERMAL",
        potansiyel: "Orta",
        yatirim: "Kaplıca ve Isıtma Amaçlı Küçük Projeler",
        koordinatlar: [39.75, 37.01] // Doğu İç Anadolu
    },
    {
        ad: "Isparta (Uluborlu Rüzgar Santrali)",
        tur: "RÜZGAR",
        potansiyel: "Yüksek",
        yatirim: "Kurulu Güç: 60 MW (Yıllık 216 GWh Planlanıyor)",
        koordinatlar: [38.15, 30.55] // Uluborlu, Isparta civarı
    }
];


// --- 3. Verileri Haritaya Ekleme (Marker ve Pop-up) ---

enerjiVerileri.forEach(function(veri) {
    // Pop-up içeriğini HTML ile oluşturuyoruz
    var popupIcerigi = `
        <h3>${veri.ad}</h3>
        <p><strong>Enerji Türü:</strong> <span class="tur-${veri.tur.toLowerCase().split(' ')[0]}">${veri.tur}</span></p>
        <p><strong>Bölgesel Potansiyel:</strong> ${veri.potansiyel}</p>
        <p><strong>Mevcut Yatırım:</strong> ${veri.yatirim}</p>
    `;

    // İşaretçiyi oluştur ve haritaya ekle
    L.marker(veri.koordinatlar)
        .addTo(mymap)
        .bindPopup(popupIcerigi); 
});