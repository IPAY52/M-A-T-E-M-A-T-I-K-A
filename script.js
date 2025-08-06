function tampilkan(id) {
  const fitur = document.getElementsByClassName("fitur");
  for (let i = 0; i < fitur.length; i++) {
    fitur[i].style.display = "none";
  }
  document.getElementById(id).style.display = "block";
}

// Kuadrat
function pecahkanKuadrat() {
  const a = parseFloat(document.getElementById("a").value);
  const b = parseFloat(document.getElementById("b").value);
  const c = parseFloat(document.getElementById("c").value);
  const D = b * b - 4 * a * c;
  let hasil = "";

  if (isNaN(a) || isNaN(b) || isNaN(c)) {
    hasil = "Isi semua nilai.";
  } else if (D < 0) {
    hasil = "Tidak ada akar real.";
  } else if (D === 0) {
    const x = -b / (2 * a);
    hasil = "Akar kembar: x = " + x;
  } else {
    const x1 = (-b + Math.sqrt(D)) / (2 * a);
    const x2 = (-b - Math.sqrt(D)) / (2 * a);
    hasil = `x₁ = ${x1}, x₂ = ${x2}`;
  }

  document.getElementById("hasil-kuadrat").innerHTML = hasil;
}

// Statistika
function hitungStatistika() {
  const input = document.getElementById("data").value;
  const angka = input.split(",").map(Number);
  const total = angka.reduce((a, b) => a + b, 0);
  const rata = total / angka.length;
  document.getElementById("hasil-statistika").innerText = "Rata-rata: " + rata;
}

// Logaritma
function hitungLog() {
  const angka = parseFloat(document.getElementById("log-angka").value);
  if (angka <= 0) {
    document.getElementById("hasil-log").innerText = "Angka harus lebih dari 0.";
    return;
  }
  const log10 = Math.log10(angka);
  document.getElementById("hasil-log").innerText = "Log₁₀(" + angka + ") = " + log10.toFixed(4);
}