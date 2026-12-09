function descargarApp() {
    const btn = document.getElementById('btnDescarga');
    const status = document.getElementById('estadoDescarga');
    
    // ⚠️ PEGA AQUÍ EL ENLACE DE TU GITHUB RELEASES ⚠️
    // Ejemplo: "https://github.com/WrunksWZ/Wrunks-Lite/releases/download/v1.0/WRUNKS_LITE.zip"
    const url = "https://www.mediafire.com/file/87kdzesp9acgio1/WRUNKS_LITE.zip/file";
    
    status.innerHTML = "Iniciando descarga... El archivo pesa 500 MB.";
    btn.innerHTML = "⏳ DESCARGANDO...";
    btn.disabled = true;

    // Crear un enlace invisible para forzar la descarga
    const link = document.createElement('a');
    link.href = url;
    link.download = "WRUNKS_LITE.zip"; 
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Restaurar el botón después de 8 segundos (por el peso)
    setTimeout(() => {
        status.innerHTML = "¡Descarga iniciada! Si no empezó, revisa tu navegador.";
        btn.innerHTML = "⬇ DESCARGAR WRUNKS LITE (ZIP)";
        btn.disabled = false;
    }, 8000);
}
