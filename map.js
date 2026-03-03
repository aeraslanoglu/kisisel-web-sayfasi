// Haritayı Ankara merkezli başlat
var map = L.map('map').setView([39.93, 32.85], 5);

// OpenStreetMap taban haritası
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; OpenStreetMap katkıcıları'
}).addTo(map);

// Önemli şehirler + fotoğraf linkleri
// İstersen fotoğraf adreslerini kendi seçtiğin görsellerle değiştirebilirsin.
var locations = [
  {
    name: "Ankara",
    coords: [39.93, 32.85],
    text: "Çalışma hayatımın merkezinde yer alan şehir.",
    image: "https://share.google/EdrqZLqVuqIenfJp8"
  },
  {
    name: "İstanbul",
    coords: [41.01, 28.97],
    text: "Tarihi ve kültürel çeşitliliğiyle ilham veren şehir.",
    image: "https://share.google/SeBeAo40KZXjtlSsn"
  },
  {
    name: "Konya",
    coords: [37.87, 32.48],
    text: "Lisans eğitimimi tamamladığım şehir.",
    image: "https://share.google/3upI8RZ0UXbWRdoWk"
  },
  {
    name: "Gölbaşı",
    coords: [39.79, 32.81],
    text: "Doğa yürüyüşleri ve göl manzarasıyla dinlendiğim yer.",
    image: "https://share.google/PfVjTSXGUnqhValyX"
  },
  {
    name: "Stuttgart",
    coords: [48.78, 9.18],
    text: "Eşimle tanıştığım şehir.",
    image: "https://share.google/i6ZL3GKG8m7rw8lUg"
  }
];

locations.forEach(function (loc) {
  var popupContent =
    '<div style="text-align:center;">' +
    '<strong>' + loc.name + '</strong><br />' +
    '<span>' + loc.text + '</span><br />' +
    '<img src="' + loc.image + '" alt="' + loc.name +
    '" style="margin-top:8px;width:160px;height:100px;object-fit:cover;border-radius:8px;border:1px solid #e5e7eb;" />' +
    '</div>';

  L.marker(loc.coords)
    .addTo(map)
    .bindPopup(popupContent);
});