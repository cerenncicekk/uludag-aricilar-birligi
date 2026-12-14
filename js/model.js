function csvParcala(csvMetni) {
  const satirlar = csvMetni
    .trim()
    .split(/\r?\n/)
    .map((satir) => satir.trim())
    .filter((satir) => satir.length > 0);

  if (satirlar.length < 2) return [];

  const basliklar = satirlar[0]
    .replace(/^\uFEFF/, "")
    .split(",")
    .map((b) => b.trim());

  const veriListesi = [];

  for (let i = 1; i < satirlar.length; i++) {
    const hucreler = satirlar[i].split(",").map((h) => h.trim());
    if (hucreler.length !== basliklar.length) continue;

    const kayit = {};
    basliklar.forEach((baslik, indeks) => {
      kayit[baslik] = hucreler[indeks];
    });

    const agirlik = parseFloat(kayit.agirlik_kg);
    const icSicaklik = parseFloat(kayit.ic_c);
    const nem = parseFloat(kayit.nem);
    const hasta =
      kayit.hasta !== undefined && kayit.hasta !== ""
        ? parseInt(kayit.hasta, 10)
        : null;

    if (Number.isNaN(agirlik) || Number.isNaN(icSicaklik) || Number.isNaN(nem)) {
      continue;
    }

    veriListesi.push({
      kovan: kayit.kovan || `K-${i}`,
      tarih: kayit.tarih || "-",
      agirlik_kg: agirlik,
      ic_c: icSicaklik,
      nem: nem,
      hasta: hasta,
    });
  }

  return veriListesi;
}
