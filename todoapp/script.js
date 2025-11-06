$(function () {
  const $gorevListesi = $("#taskList");
  const sablon = document.getElementById("taskTemplate");
  const $modalForm = $("#modalTaskForm");

  function gorevKartiOlustur(gorev) {
    const dugum = sablon.content.firstElementChild.cloneNode(true);
    const $kart = $(dugum);

    $kart
      .find(".card-title")
      .text(gorev.title)
      .toggleClass("text-decoration-line-through", gorev.done);

    $kart.find(".card-text").text(gorev.desc);

    $kart
      .find(".form-check-input")
      .attr("data-id", gorev.id)
      .prop("checked", gorev.done);

    $kart.find(".edit-btn").attr("data-id", gorev.id);
    $kart.find(".delete-btn").attr("data-id", gorev.id);

    return $kart;
  }

  function gorevleriYukle() {
    const gorevler = gorevleriAl();
    $gorevListesi.empty();

    const sirali = [
      ...gorevler.filter((t) => !t.done),
      ...gorevler.filter((t) => t.done),
    ];
    sirali.forEach((t) => $gorevListesi.append(gorevKartiOlustur(t)));
  }

  $gorevListesi
    .on("click", ".delete-btn", function () {
      gorevSil($(this).data("id"));
      gorevleriYukle();
    })
    .on("change", ".form-check-input", function () {
      gorevTamamlandiDurumuDegistir($(this).data("id"));
      gorevleriYukle();
    })
    .on("click", ".edit-btn", function () {
      const id = $(this).data("id");
      const gorev = gorevIdIleGetir(id);
      if (!gorev) return;

      $("#taskModal .modal-title").text("Görevi Düzenle");

      $modalForm.attr("data-mode", "edit");
      $modalForm.attr("data-edit-id", id);

      $("#modalTaskTitle").val(gorev.title);
      $("#modalTaskDesc").val(gorev.desc);

      const modalEl = document.getElementById("taskModal");
      const modalInstance = bootstrap.Modal.getOrCreateInstance(modalEl);
      modalInstance.show();
    });

  $("#addNewTaskBtn").on("click", () => {
    $("#taskModal .modal-title").text("Yeni Görev");
    $modalForm[0].reset();

    $modalForm.attr({ "data-mode": "add", "data-edit-id": "" });
  });

  $modalForm.on("submit", function (e) {
    e.preventDefault();

    const baslik = $("#modalTaskTitle").val().trim();
    const aciklama = $("#modalTaskDesc").val().trim();
    const mod = $(this).attr("data-mode");
    const duzenlemeId = $(this).attr("data-edit-id");

    if (!baslik) return;

    if (mod === "edit" && duzenlemeId && duzenlemeId !== "") {
      gorevGuncelle(duzenlemeId, baslik, aciklama);
    } else {
      gorevEkle(baslik, aciklama);
    }

    const modalEl = document.getElementById("taskModal");
    const modalInstance = bootstrap.Modal.getInstance(modalEl);
    modalInstance.hide();

    gorevleriYukle();
  });

  gorevleriYukle();
});
