const botonVerMas = document.getElementById('btn-mas');
const vinilos = document.querySelectorAll('.vinyl');

let limiteVisible = 12; 

function actualizarVista() {
    // Filtros activos
    const generosMarcados = Array.from(document.querySelectorAll('input[name="genero"]:checked')).map(cb => cb.value);
    const calidadesMarcadas = Array.from(document.querySelectorAll('input[name="calidad"]:checked')).map(cb => cb.value);

    // Vinilos validos
    const vinilosValidos = Array.from(vinilos).filter(vinil => {
        const generoVinil = vinil.getAttribute('data-genero');
        const calidadVinil = vinil.getAttribute('data-calidad');

        const pasaFiltroGenero = generosMarcados.length === 0 || generosMarcados.includes(generoVinil);
        const pasaFiltroCalidad = calidadesMarcadas.length === 0 || calidadesMarcadas.includes(calidadVinil);

        return pasaFiltroGenero && pasaFiltroCalidad;
    });

    vinilos.forEach(vinil => vinil.classList.add('oculto'));

    // Mostrar vinilos validos hasta el limite
    vinilosValidos.forEach((vinil, index) => {
        if (index < limiteVisible) {
            vinil.classList.remove('oculto');
        }
    });

    // Mostrar Ver mas
    if (vinilosValidos.length > limiteVisible) {
        botonVerMas.style.display = 'inline-block';
    } else {
        botonVerMas.style.display = 'none';
    }
}

// Ver mas
botonVerMas.addEventListener('click', function () {
    // Aumentar limite
    limiteVisible += 12; 
    actualizarVista();
});


document.querySelectorAll('.categoria-filtro input[type="checkbox"], .filtros-contenedor input[type="checkbox"]').forEach(checkbox => {
    checkbox.addEventListener('change', () => {
        limiteVisible = 12; 
        actualizarVista();
    });
});

actualizarVista();