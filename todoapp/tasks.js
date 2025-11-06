function gorevleriAl() {
  return JSON.parse(localStorage.getItem("tasks") || "[]");
}

function gorevIdIleGetir(id) {
  return gorevleriAl().find((t) => t.id === id.toString());
}

function gorevEkle(baslik, aciklama) {
  const gorevler = gorevleriAl();
  gorevler.unshift({
    id: Date.now().toString(),
    title: baslik,
    desc: aciklama,
    done: false,
  });
  localStorage.setItem("tasks", JSON.stringify(gorevler));
}
function gorevGuncelle(id, yeniBaslik, yeniAciklama) {
  const gorevler = gorevleriAl();
  const index = gorevler.findIndex((t) => t.id === id.toString());
  if (index > -1) {
    gorevler[index].title = yeniBaslik;
    gorevler[index].desc = yeniAciklama;
    localStorage.setItem("tasks", JSON.stringify(gorevler));
  }
}

function gorevSil(id) {
  const gorevler = gorevleriAl().filter((t) => t.id !== id.toString());
  localStorage.setItem("tasks", JSON.stringify(gorevler));
}

function gorevTamamlandiDurumuDegistir(id) {
  const gorevler = gorevleriAl().map((t) =>
    t.id === id.toString() ? { ...t, done: !t.done } : t
  );

  localStorage.setItem("tasks", JSON.stringify(gorevler));
}
