function eytDetaylari(calisanBilgileri = []) {
  let eytliListesi = [];
  let guncelCalisanListesi = [];
  let toplamMaasGideri = 0;
  for (let i = 0; i < calisanBilgileri.length; i++) {
    if (calisanBilgileri[i][2] <= 1999 && calisanBilgileri[i][4] >= 5000) {
      if (calisanBilgileri[i][1] === 'Kadın' && calisanBilgileri[i][3] >= 20) {
        eytliListesi.push(calisanBilgileri[i][0]);
      } else if (
        calisanBilgileri[i][1] === 'Erkek' &&
        calisanBilgileri[i][3] >= 25
      ) {
        eytliListesi.push(calisanBilgileri[i][0]);
      } else {
        guncelCalisanListesi.push(calisanBilgileri[i][0]);
        toplamMaasGideri = toplamMaasGideri + calisanBilgileri[i][5];
      }
    } else {
      guncelCalisanListesi.push(calisanBilgileri[i][0]);
      toplamMaasGideri = toplamMaasGideri + calisanBilgileri[i][5];
    }
  }
  let returnList = [eytliListesi, guncelCalisanListesi, toplamMaasGideri];
  return returnList;
}
eytDetaylari();
module.exports = eytDetaylari;
