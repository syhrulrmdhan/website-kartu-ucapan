const messages = [
    "Selamat ulang tahun dan kepala duwaaa pacal aku yang cantikkk bangettt iniii! 🌸 Maaf aku baru bisa bikin ucapan kaya gini dulu ya sayang hehehe.",
    "Semoga kamu panjang umur, sehat terus, berkah selalu, dipermudah segala urusannya, dijauhin dari hal-hal buruk, selalu didampingin hal-hal baik... aamiinnn 💜",
    "Kamu tu hebat sayang, kamu keren, kamu kuat udah bisa jalanin hidup sampe sejauh ini. Gaperlu bandingin diri kamu sama orang lain ya sayang.",
    "Semangat terus sayang akuuu, kurang-kurangin overthinking-nya yaaa, pola makan sama bobo nya dijaga!!!. aku selalu ada di samping kamu sayanggg 🎈",
    "Terakhir, selamat jalani dan menikmati hari spesial ini. Kamu berhak dapet semua kebahagiaan di dunia sayanggg! 🎂✨"
];

let index = 0;
const msgElement = document.getElementById("message");
const btn = document.getElementById("nextBtn");

btn.addEventListener("click", () => {
    // Menambahkan efek fade sederhana agar pergantian teks lebih halus di HP
    msgElement.style.opacity = 0;
    
    setTimeout(() => {
        if (index < messages.length) {
            msgElement.innerText = messages[index];
            index++;
            confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
        } else {
            msgElement.innerText = "Sekali lagi, Happy Birthday Bunga Ayu Triana! Love you! 💖";
            btn.style.display = "none";
        }
        msgElement.style.opacity = 1;
    }, 200); // Waktu jeda 0.2 detik agar pergantian teks terlihat elegan
});