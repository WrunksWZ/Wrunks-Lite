function descargarApp() {
    const btn = document.getElementById('btnDescarga');
    const status = document.getElementById('estadoDescarga');
    
    // ⚠️ ENLACE DIRECTO DE MEDIAFIRE (El que me pasaste)
    const url = "https://www.mediafire.com/file/87kdzesp9acgio1/WRUNKS_LITE.zip/file";
    
    status.innerHTML = "Conectando con el servidor seguro... El archivo pesa 477 MB.";
    btn.innerHTML = "⏳ DESCARGANDO...";
    btn.style.backgroundColor = "#8A0A18";
    btn.style.boxShadow = "none";
    btn.disabled = true;

    // Redirigir al enlace de descarga
    // Como MediaFire tiene página intermedia, abrimos en nueva pestaña
    window.open(url, '_blank');

    // Restaurar el botón después de 8 segundos
    setTimeout(() => {
        status.innerHTML = "¡Descarga iniciada! Si no se abrió, permite las ventanas emergentes.";
        btn.innerHTML = "⬇ DESCARGAR WRUNKS LITE (477MB)";
        btn.style.backgroundColor = "var(--accent)";
        btn.style.boxShadow = "0 0 25px var(--accent-glow)";
        btn.disabled = false;
    }, 8000);
}
