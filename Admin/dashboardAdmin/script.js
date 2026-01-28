document.addEventListener("DOMContentLoaded", () => {
  // Sidebar active state
  const links = document.querySelectorAll(".menu a");
  links.forEach(link => {
    link.addEventListener("click", () => {
      links.forEach(l => l.parentElement.classList.remove("active"));
      link.parentElement.classList.add("active");
    });
  });

  // Popup welcome
  const popup = document.createElement("div");
  popup.className = "popup";
  const date = new Date();
  const time = date.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  popup.innerHTML = `<p>Selamat datang kembali, <strong>Admin</strong>!<br>Login pada: ${time}</p>`;
  document.body.appendChild(popup);

  setTimeout(() => popup.classList.add("hide"), 3000);
  setTimeout(() => popup.remove(), 4000);
});
