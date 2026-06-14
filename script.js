const map = L.map('map').setView([-2.5, 118], 5);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
    attribution:'© OpenStreetMap'
}).addTo(map);

const provinsi = [

{
nama:"Aceh",
ibukota:"Banda Aceh",
lat:5.55,
lng:95.32,
pahlawan:"Teuku Umar",
lahir:"1854",
wafat:"1899",
asal:"Aceh",
gambar:"images/teuku-umar.jpg"
},

{
nama:"Sumatera Utara",
ibukota:"Medan",
lat:3.59,
lng:98.67,
pahlawan:"Sisingamangaraja XII",
lahir:"1845",
wafat:"1907",
asal:"Tapanuli",
gambar:"images/Sisingamangaraja XII.jpg"
},

{
nama:"Sumatera Barat",
ibukota:"Padang",
lat:-0.95,
lng:100.35,
pahlawan:"Mohammad Hatta",
lahir:"12 Agustus 1902",
wafat:"14 Maret 1980",
asal:"Bukittinggi",
gambar:"images/mohammad-hatta.jpg"
},

{
nama:"Riau",
ibukota:"Pekanbaru",
lat:0.51,
lng:101.44,
pahlawan:"Tuanku Tambusai",
lahir:"1784",
wafat:"1882",
asal:"Rokan Hulu",
gambar:"images/tuanku tambusai.jpg"
},

{
nama:"Kepulauan Riau",
ibukota:"Tanjung Pinang",
lat:0.92,
lng:104.45,
pahlawan:"Raja Haji Fisabilillah",
lahir:"1727",
wafat:"1784",
asal:"Kepulauan Riau",
gambar:"images/Raja Haji Fisabilillah.jpg"
},

{
nama:"Jambi",
ibukota:"Jambi",
lat:-1.60,
lng:103.61,
pahlawan:"Sultan Thaha Syaifuddin",
lahir:"1816",
wafat:"1904",
asal:"Jambi",
gambar:"images/Sultan Thaha Syaifuddin.jpg"
},

{
nama:"Sumatera Selatan",
ibukota:"Palembang",
lat:-2.98,
lng:104.75,
pahlawan:"Sultan Mahmud Badaruddin II",
lahir:"1767",
wafat:"1852",
asal:"Palembang",
gambar:"images/Sultan Mahmud Badaruddin II.jpg"
},

{
nama:"Bengkulu",
ibukota:"Bengkulu",
lat:-3.80,
lng:102.27,
pahlawan:"Fatmawati",
lahir:"5 Februari 1923",
wafat:"14 Mei 1980",
asal:"Bengkulu"
},

{
nama:"Lampung",
ibukota:"Bandar Lampung",
lat:-5.42,
lng:105.26,
pahlawan:"Radin Inten II",
lahir:"1834",
wafat:"1856",
asal:"Lampung"
},

{
nama:"Bangka Belitung",
ibukota:"Pangkal Pinang",
lat:-2.13,
lng:106.12,
pahlawan:"Depati Amir",
lahir:"1805",
wafat:"1869",
asal:"Bangka"
},

{
nama:"DKI Jakarta",
ibukota:"Jakarta",
lat:-6.20,
lng:106.84,
pahlawan:"Mohammad Husni Thamrin",
lahir:"16 Februari 1894",
wafat:"11 Januari 1941",
asal:"Jakarta"
},

{
nama:"Banten",
ibukota:"Serang",
lat:-6.12,
lng:106.15,
pahlawan:"Sultan Ageng Tirtayasa",
lahir:"1631",
wafat:"1692",
asal:"Banten"
},

{
nama:"Jawa Barat",
ibukota:"Bandung",
lat:-6.91,
lng:107.61,
pahlawan:"Dewi Sartika",
lahir:"4 Desember 1884",
wafat:"11 September 1947",
asal:"Bandung"
},

{
nama:"Jawa Tengah",
ibukota:"Semarang",
lat:-6.99,
lng:110.42,
pahlawan:"Jenderal Soedirman",
lahir:"24 Januari 1916",
wafat:"29 Januari 1950",
asal:"Purbalingga"
},

{
nama:"DI Yogyakarta",
ibukota:"Yogyakarta",
lat:-7.80,
lng:110.36,
pahlawan:"Ki Hadjar Dewantara",
lahir:"2 Mei 1889",
wafat:"26 April 1959",
asal:"Yogyakarta"
},

{
nama:"Jawa Timur",
ibukota:"Surabaya",
lat:-7.25,
lng:112.75,
pahlawan:"Dr. Soetomo",
lahir:"30 Juli 1888",
wafat:"30 Mei 1938",
asal:"Nganjuk"
},

{
nama:"Bali",
ibukota:"Denpasar",
lat:-8.65,
lng:115.22,
pahlawan:"I Gusti Ngurah Rai",
lahir:"30 Januari 1917",
wafat:"20 November 1946",
asal:"Bali"
},

{
nama:"NTB",
ibukota:"Mataram",
lat:-8.58,
lng:116.10,
pahlawan:"Muhammad Zainuddin Abdul Madjid",
lahir:"1898",
wafat:"1997",
asal:"Lombok"
},

{
nama:"NTT",
ibukota:"Kupang",
lat:-10.17,
lng:123.60,
pahlawan:"Frans Seda",
lahir:"4 Oktober 1926",
wafat:"31 Desember 2009",
asal:"NTT"
},

{
nama:"Kalimantan Barat",
ibukota:"Pontianak",
lat:-0.02,
lng:109.34,
pahlawan:"Sultan Syarif Abdurrahman",
lahir:"1738",
wafat:"1808",
asal:"Pontianak"
},

{
nama:"Kalimantan Tengah",
ibukota:"Palangka Raya",
lat:-2.20,
lng:113.92,
pahlawan:"Tjilik Riwut",
lahir:"1918",
wafat:"1987",
asal:"Kalteng"
},

{
nama:"Kalimantan Selatan",
ibukota:"Banjarbaru",
lat:-3.44,
lng:114.83,
pahlawan:"Pangeran Antasari",
lahir:"1797",
wafat:"1862",
asal:"Banjar"
},

{
nama:"Kalimantan Timur",
ibukota:"Samarinda",
lat:-0.50,
lng:117.15,
pahlawan:"Sultan Aji Muhammad Idris",
lahir:"1697",
wafat:"1732",
asal:"Kutai"
},

{
nama:"Kalimantan Utara",
ibukota:"Tanjung Selor",
lat:2.84,
lng:117.37,
pahlawan:"Irianto Lambrie",
lahir:"1958",
wafat:"-",
asal:"Kalimantan Utara"
},

{
nama:"Sulawesi Utara",
ibukota:"Manado",
lat:1.49,
lng:124.84,
pahlawan:"Sam Ratulangi",
lahir:"5 November 1890",
wafat:"30 Juni 1949",
asal:"Minahasa"
},

{
nama:"Gorontalo",
ibukota:"Gorontalo",
lat:0.54,
lng:123.06,
pahlawan:"Nani Wartabone",
lahir:"1907",
wafat:"1986",
asal:"Gorontalo"
},

{
nama:"Sulawesi Tengah",
ibukota:"Palu",
lat:-0.89,
lng:119.87,
pahlawan:"Tombolotutu",
lahir:"1856",
wafat:"1907",
asal:"Parigi"
},

{
nama:"Sulawesi Barat",
ibukota:"Mamuju",
lat:-2.67,
lng:118.89,
pahlawan:"Andi Depu",
lahir:"1907",
wafat:"1985",
asal:"Mandar"
},

{
nama:"Sulawesi Selatan",
ibukota:"Makassar",
lat:-5.14,
lng:119.41,
pahlawan:"Sultan Hasanuddin",
lahir:"1631",
wafat:"1670",
asal:"Gowa"
},

{
nama:"Sulawesi Tenggara",
ibukota:"Kendari",
lat:-3.99,
lng:122.52,
pahlawan:"Halu Oleo",
lahir:"1500",
wafat:"1580",
asal:"Konawe"
},

{
nama:"Maluku",
ibukota:"Ambon",
lat:-3.69,
lng:128.18,
pahlawan:"Pattimura",
lahir:"1783",
wafat:"1817",
asal:"Maluku",
gambar:"https://share.google/6KBrpvqAsoHb4CwhD"
},

{
nama:"Maluku Utara",
ibukota:"Sofifi",
lat:0.73,
lng:127.57,
pahlawan:"Sultan Nuku",
lahir:"1738",
wafat:"1805",
asal:"Tidore"
},

{
nama:"Papua",
ibukota:"Jayapura",
lat:-2.54,
lng:140.71,
pahlawan:"Frans Kaisiepo",
lahir:"1921",
wafat:"1979",
asal:"Biak"
},

{
nama:"Papua Barat",
ibukota:"Manokwari",
lat:-0.86,
lng:134.08,
pahlawan:"Silas Papare",
lahir:"1918",
wafat:"1979",
asal:"Serui"
},

{
nama:"Papua Barat Daya",
ibukota:"Sorong",
lat:-0.87,
lng:131.25,
pahlawan:"Silas Papare",
lahir:"1918",
wafat:"1979",
asal:"Papua"
},

{
nama:"Papua Selatan",
ibukota:"Merauke",
lat:-8.49,
lng:140.40,
pahlawan:"Johannes Abraham Dimara",
lahir:"1916",
wafat:"2000",
asal:"Papua Selatan"
},

{
nama:"Papua Tengah",
ibukota:"Nabire",
lat:-3.36,
lng:135.50,
pahlawan:"Frans Kaisiepo",
lahir:"1921",
wafat:"1979",
asal:"Biak"
},

{
nama:"Papua Pegunungan",
ibukota:"Wamena",
lat:-4.08,
lng:138.95,
pahlawan:"Theys Eluay",
lahir:"1937",
wafat:"2001",
asal:"Papua Pegunungan"
}
];

provinsi.forEach(data => {

const marker = L.marker([data.lat,data.lng]).addTo(map);

marker.bindPopup(`
<div class="popup-content">
    <h3>${data.nama}</h3>
    <p><b>Ibukota:</b> ${data.ibukota}</p>
    <p><b>Pahlawan:</b> ${data.pahlawan}</p>
    <p><b>Lahir:</b> ${data.lahir}</p>
    <p><b>Wafat:</b> ${data.wafat}</p>
    <p><b>Asal Daerah:</b> ${data.asal}</p>
    <img src="${data.gambar}" alt="${data.pahlawan}">
</div>
`);

const li = document.createElement("li");
li.textContent = data.nama;

li.onclick = () => {
    map.setView([data.lat,data.lng],8);
    marker.openPopup();
};

document.getElementById("provinsi-list").appendChild(li);

});