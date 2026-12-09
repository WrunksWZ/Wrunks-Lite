const DOWNLOAD_URL = "https://download948.mediafire.com/oln4jektlzmgHCu6ytpqpeo4s4p7utK5ct_c2vlCxhD0qwm9ubAnXIof7-b0937433-B1AuCYIYj0SpLiJc6VRd_qCWJ37bW4OPoQKGFZzP-EdFGvevxun8RAh3uLA3ua3G1fS1sum6janbs9meikOmK_UlRXx2SCpLtVvM5qA/87kdzesp9acgio1/WRUNKS_LITE.zip";
const FALLBACK_PAGE_URL = "https://www.mediafire.com/file/87kdzesp9acgio1/WRUNKS_LITE.zip/file";

document.querySelectorAll("[data-download]").forEach((link) => {
  link.href = DOWNLOAD_URL;
  link.setAttribute("download", "WRUNKS_LITE.zip");
  link.addEventListener("click", () => {
    const toast = document.getElementById("downloadToast");
    if (toast) {
      toast.classList.add("show");
      window.setTimeout(() => toast.classList.remove("show"), 2800);
    }
  });
});

const toggle = document.getElementById("mobileToggle");
const nav = document.getElementById("mainNav");
if (toggle && nav) {
  toggle.addEventListener("click", () => nav.classList.toggle("active"));
  nav.querySelectorAll("a").forEach((item) => {
    item.addEventListener("click", () => nav.classList.remove("active"));
  });
}

// Fallback disponible si MediaFire renueva el enlace directo.
// Para actualizarlo, reemplaza DOWNLOAD_URL arriba por el nuevo enlace directo.
