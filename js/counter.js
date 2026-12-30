document.addEventListener("DOMContentLoaded", () => {
    const counter = document.getElementById("relationshipCounter");

    if (!counter) {
        console.error("No se encontró relationshipCounter");
        return;
    }

    const fecha = counter.getAttribute("data-start-date");

    console.log("Fecha detectada:", fecha);

    const inicio = new Date(fecha + "T00:00:00");

    if (isNaN(inicio.getTime())) {
        console.error("La fecha no es válida");
        return;
    }

    const dias = counter.querySelector('[data-unit="days"]');
    const horas = counter.querySelector('[data-unit="hours"]');
    const minutos = counter.querySelector('[data-unit="minutes"]');
    const segundos = counter.querySelector('[data-unit="seconds"]');

    if (!dias || !horas || !minutos || !segundos) {
        console.error("No se encontraron todos los elementos del contador");
        return;
    }

    function actualizarContador() {
        const ahora = new Date();
        let diferencia = ahora - inicio;

        if (diferencia < 0) {
            console.error("La fecha de inicio está en el futuro");
            return;
        }

        const totalSegundos = Math.floor(diferencia / 1000);

        const d = Math.floor(totalSegundos / 86400);
        const h = Math.floor((totalSegundos % 86400) / 3600);
        const m = Math.floor((totalSegundos % 3600) / 60);
        const s = totalSegundos % 60;

        dias.textContent = String(d).padStart(3, "0");
        horas.textContent = String(h).padStart(2, "0");
        minutos.textContent = String(m).padStart(2, "0");
        segundos.textContent = String(s).padStart(2, "0");
    }

    actualizarContador();
    setInterval(actualizarContador, 1000);
});