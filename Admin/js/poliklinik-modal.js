let poliModalLoaded = false;

async function loadPoliModal() {
    if (poliModalLoaded) return;

    const container = document.createElement("div");

    const html = await fetch("/Admin/components/modal-poliklinik.html")
        .then(r => r.text());

    container.innerHTML = html;
    document.body.appendChild(container);

    poliModalLoaded = true;
}

async function openPoliModal() {
    await loadPoliModal();
    document.querySelector("#modal-poliklinik").style.display = "flex";
}

function closePoliModal() {
    document.querySelector("#modal-poliklinik").style.display = "none";
}
