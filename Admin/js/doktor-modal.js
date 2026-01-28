let doctorModalLoaded = false;

async function loadDoctorModal() {
    if (doctorModalLoaded) return;

    const container = document.createElement("div");

    const modalHTML = await fetch("/Admin/components/modal-dokter.html")
        .then(res => res.text());

    container.innerHTML = modalHTML;
    document.body.appendChild(container);

    doctorModalLoaded = true;
}

async function openDoctorModal() {
    await loadDoctorModal();
    document.querySelector("#doctor-modal").style.display = "flex";
}

function closeDoctorModal() {
    const modal = document.querySelector("#doctor-modal");
    if (modal) modal.style.display = "none";
}
