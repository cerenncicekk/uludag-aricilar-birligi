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
function sigmoid(z) {
  if (z > 35) return 1;
  if (z < -35) return 0;
  return 1 / (1 + Math.exp(-z));
}

function ozellikleriOlcekle(veriListesi, istatistikler = null) {
  const n = veriListesi.length;
  const ozellikAnahtarlari = ["agirlik_kg", "ic_c", "nem"];

  let stats = istatistikler;
  if (!stats) {
    stats = {};
    ozellikAnahtarlari.forEach((anahtar) => {
      const toplam = veriListesi.reduce((acc, d) => acc + d[anahtar], 0);
      const ortalama = toplam / n;
      const varyans =
        veriListesi.reduce((acc, d) => acc + Math.pow(d[anahtar] - ortalama, 2), 0) / n;
      const stdSapma = Math.sqrt(varyans) || 1;
      stats[anahtar] = { ortalama, stdSapma };
    });
  }

  const olcekliX = veriListesi.map((d) => [
    (d.agirlik_kg - stats.agirlik_kg.ortalama) / stats.agirlik_kg.stdSapma,
    (d.ic_c - stats.ic_c.ortalama) / stats.ic_c.stdSapma,
    (d.nem - stats.nem.ortalama) / stats.nem.stdSapma,
  ]);

  return { olcekliX, stats };
}

function modelEgitVeTahminEt(veriListesi, egitimVerisi = null) {
  if (!veriListesi || veriListesi.length === 0) return [];

  const kaynakVeri = (egitimVerisi || veriListesi).filter(
    (d) => d.hasta === 0 || d.hasta === 1
  );

  if (kaynakVeri.length === 0) {
    return veriListesi.map((kayit) => ({
      ...kayit,
      olasilik: 0,
      riskYuzdesi: 0,
      tahmin: 0,
    }));
  }

  const pozitifSayisi = kaynakVeri.filter((d) => d.hasta === 1).length;
  const negatifSayisi = kaynakVeri.filter((d) => d.hasta === 0).length;
  const pozitifAgirlik =
    pozitifSayisi > 0 && negatifSayisi > 0 ? negatifSayisi / pozitifSayisi : 29;

  const { olcekliX: xTrain, stats } = ozellikleriOlcekle(kaynakVeri);
  const yTrain = kaynakVeri.map((d) => d.hasta);

  let agirliklar = [0, 0, 0];
  let bias = 0;

  const ogrenmeOrani = 0.05;
  const iterasyonSayisi = 800;
  const l2Regularizasyon = 0.01;
  const m = xTrain.length;

  for (let iter = 0; iter < iterasyonSayisi; iter++) {
    let gradW = [0, 0, 0];
    let gradB = 0;

    for (let i = 0; i < m; i++) {
      const z =
        agirliklar[0] * xTrain[i][0] +
        agirliklar[1] * xTrain[i][1] +
        agirliklar[2] * xTrain[i][2] +
        bias;

      const tahminOlasilik = sigmoid(z);
      const gercek = yTrain[i];
      const ornekAgirligi = gercek === 1 ? pozitifAgirlik : 1;
      const hata = (tahminOlasilik - gercek) * ornekAgirligi;

      gradW[0] += hata * xTrain[i][0];
      gradW[1] += hata * xTrain[i][1];
      gradW[2] += hata * xTrain[i][2];
      gradB += hata;
    }

    agirliklar[0] -= ogrenmeOrani * (gradW[0] / m + l2Regularizasyon * agirliklar[0]);
    agirliklar[1] -= ogrenmeOrani * (gradW[1] / m + l2Regularizasyon * agirliklar[1]);
    agirliklar[2] -= ogrenmeOrani * (gradW[2] / m + l2Regularizasyon * agirliklar[2]);
    bias -= ogrenmeOrani * (gradB / m);
  }

  const { olcekliX: xPred } = ozellikleriOlcekle(veriListesi, stats);

  return veriListesi.map((kayit, idx) => {
    const z =
      agirliklar[0] * xPred[idx][0] +
      agirliklar[1] * xPred[idx][1] +
      agirliklar[2] * xPred[idx][2] +
      bias;

    const olasilik = sigmoid(z);
    const riskYuzdesi = Math.min(100, Math.max(0, Math.round(olasilik * 100)));
    const tahmin = riskYuzdesi >= 50 ? 1 : 0;

    return {
      ...kayit,
      olasilik,
      riskYuzdesi,
      tahmin,
    };
  });
}
