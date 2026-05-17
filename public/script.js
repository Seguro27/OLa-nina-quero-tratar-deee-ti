/* Navegacao entre paginas */
function mostrarPagina(pagina) {
    let paginas = document.querySelectorAll('.pagina');
    let links = document.querySelectorAll('.nav-link');
    let modais = document.querySelectorAll('.modal');

    for (let i = 0; i < modais.length; i++) {
        modais[i].style.display = 'none';
    }

    for (let i = 0; i < paginas.length; i++) {
        paginas[i].style.display = 'none';
    }

    for (let i = 0; i < links.length; i++) {
        links[i].classList.remove('active');
    }

    if (pagina === 'home') {
        document.getElementById('pagina-home').style.display = 'flex';
        links[0].classList.add('active');
    } else if (pagina === 'ucurricular') {
        document.getElementById('pagina-ucurricular').style.display = 'block';
        links[1].classList.add('active');
    } else if (pagina === 'avaliacoes') {
        document.getElementById('pagina-avaliacoes').style.display = 'block';
        links[2].classList.add('active');
    } else if (pagina === 'perfil') {
        document.getElementById('pagina-perfil').style.display = 'block';
    }
}

/* Pesquisar Unidades Curriculares */
function pesquisarUC() {
    let input = document.getElementById('pesquisa-uc');
    let filtro = input.value.toLowerCase();
    let items = document.querySelectorAll('.uc-item');

    for (let i = 0; i < items.length; i++) {
        let texto = items[i].querySelector('.uc-info').textContent.toLowerCase();
        if (texto.indexOf(filtro) !== -1) {
            items[i].style.display = 'flex';
        } else {
            items[i].style.display = 'none';
        }
    }
}

/* Pesquisar Avaliacoes */
function pesquisarAvaliacoes() {
    let input = document.getElementById('pesquisa-aval');
    let filtro = input.value.toLowerCase();
    let rows = document.querySelectorAll('.aval-row');

    for (let i = 0; i < rows.length; i++) {
        let texto = rows[i].textContent.toLowerCase();
        if (texto.indexOf(filtro) !== -1) {
            rows[i].style.display = '';
        } else {
            rows[i].style.display = 'none';
        }
    }
}

/* Filtrar Avaliacoes por tipo (tabs) */
function filtrarAvaliacoes(tipo) {
    let tabs = document.querySelectorAll('.tab-aval');
    let rows = document.querySelectorAll('.aval-row');

    for (let i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove('tab-ativa');
    }

    if (tipo === 'todas') {
        tabs[0].classList.add('tab-ativa');
    } else if (tipo === 'testes') {
        tabs[1].classList.add('tab-ativa');
    } else if (tipo === 'apresentacoes') {
        tabs[2].classList.add('tab-ativa');
    } else if (tipo === 'outro') {
        tabs[3].classList.add('tab-ativa');
    }

    for (let i = 0; i < rows.length; i++) {
        if (tipo === 'todas') {
            rows[i].style.display = '';
        } else {
            let rowTipo = rows[i].getAttribute('data-tipo');
            if (rowTipo === tipo) {
                rows[i].style.display = '';
            } else {
                rows[i].style.display = 'none';
            }
        }
    }
}

/* Mostrar detalhe de Unidade Curricular (modal) */
function mostrarDetalheUC(uc) {
    let modal = document.getElementById('modal-uc');

    if (uc === 'programacao-web-ii') {
        document.getElementById('modal-uc-titulo').textContent = 'Programa\u00e7\u00e3o WEB II';
        document.getElementById('modal-uc-docente').innerHTML = 'Ricardo Manuel da Concei\u00e7\u00e3o Rodrigues<br>Contacto: ricardor@esec.pt';
        document.getElementById('modal-uc-descricao').textContent = 'Pretende-se, nesta unidade curricular, que os alunos adquiram compet\u00eancias ao n\u00edvel do desenvolvimento de sites e aplica\u00e7\u00f5es web com interfaces e conte\u00fados din\u00e2micos.';
        document.getElementById('modal-uc-regime').textContent = 'Presencial';
        document.getElementById('modal-uc-lingua').textContent = 'Portugu\u00eas';
        document.getElementById('modal-uc-semestre').textContent = 'Segundo';
        document.getElementById('modal-uc-creditos').textContent = '6 ETC';
    } else if (uc === 'tipografia') {
        document.getElementById('modal-uc-titulo').textContent = 'Tipografia';
        document.getElementById('modal-uc-docente').innerHTML = 'Docente Indefinido<br>Contacto: -';
        document.getElementById('modal-uc-descricao').textContent = 'Informa\u00e7\u00f5es sobre a unidade curricular de Tipografia.';
        document.getElementById('modal-uc-regime').textContent = 'Presencial';
        document.getElementById('modal-uc-lingua').textContent = 'Portugu\u00eas';
        document.getElementById('modal-uc-semestre').textContent = 'Segundo';
        document.getElementById('modal-uc-creditos').textContent = '6 ETC';
    } else if (uc === 'laboratorio-som') {
        document.getElementById('modal-uc-titulo').textContent = 'Laborat\u00f3rio de Som';
        document.getElementById('modal-uc-docente').innerHTML = 'Docente Indefinido<br>Contacto: -';
        document.getElementById('modal-uc-descricao').textContent = 'Informa\u00e7\u00f5es sobre a unidade curricular de Laborat\u00f3rio de Som.';
        document.getElementById('modal-uc-regime').textContent = 'Presencial';
        document.getElementById('modal-uc-lingua').textContent = 'Portugu\u00eas';
        document.getElementById('modal-uc-semestre').textContent = 'Segundo';
        document.getElementById('modal-uc-creditos').textContent = '6 ETC';
    } else if (uc === 'dam') {
        document.getElementById('modal-uc-titulo').textContent = 'Desenvolvimento de Aplica\u00e7\u00f5es Multim\u00e9dia';
        document.getElementById('modal-uc-docente').innerHTML = 'Docente Indefinido<br>Contacto: -';
        document.getElementById('modal-uc-descricao').textContent = 'Informa\u00e7\u00f5es sobre a unidade curricular de DAM.';
        document.getElementById('modal-uc-regime').textContent = 'Presencial';
        document.getElementById('modal-uc-lingua').textContent = 'Portugu\u00eas';
        document.getElementById('modal-uc-semestre').textContent = 'Segundo';
        document.getElementById('modal-uc-creditos').textContent = '6 ETC';
    } else if (uc === 'pos-producao-video') {
        document.getElementById('modal-uc-titulo').textContent = 'P\u00f3s Produ\u00e7\u00e3o de V\u00eddeo Digital';
        document.getElementById('modal-uc-docente').innerHTML = 'Docente Indefinido<br>Contacto: -';
        document.getElementById('modal-uc-descricao').textContent = 'Informa\u00e7\u00f5es sobre a unidade curricular de P\u00f3s Produ\u00e7\u00e3o de V\u00eddeo Digital.';
        document.getElementById('modal-uc-regime').textContent = 'Presencial';
        document.getElementById('modal-uc-lingua').textContent = 'Portugu\u00eas';
        document.getElementById('modal-uc-semestre').textContent = 'Segundo';
        document.getElementById('modal-uc-creditos').textContent = '6 ETC';
    } else if (uc === 'laboratorio-multimedia') {
        document.getElementById('modal-uc-titulo').textContent = 'Laborat\u00f3rio Multim\u00e9dia';
        document.getElementById('modal-uc-docente').innerHTML = 'Docente Indefinido<br>Contacto: -';
        document.getElementById('modal-uc-descricao').textContent = 'Informa\u00e7\u00f5es sobre a unidade curricular de Laborat\u00f3rio Multim\u00e9dia.';
        document.getElementById('modal-uc-regime').textContent = 'Presencial';
        document.getElementById('modal-uc-lingua').textContent = 'Portugu\u00eas';
        document.getElementById('modal-uc-semestre').textContent = 'Segundo';
        document.getElementById('modal-uc-creditos').textContent = '6 ETC';
    }

    modal.style.display = 'flex';
}

/* Fechar modal UC */
function fecharModalUC() {
    let modal = document.getElementById('modal-uc');
    modal.style.display = 'none';
}

/* Mostrar detalhe de Avaliacao (modal) */
function mostrarDetalheAval(aval) {
    let modal = document.getElementById('modal-aval');

    if (aval === 'projeto-final') {
        document.getElementById('modal-aval-titulo').textContent = 'Projeto Final';
        document.getElementById('modal-aval-cadeira').textContent = 'Programa\u00e7\u00e3o Web II';
        document.getElementById('modal-aval-descricao').textContent = 'Implementa\u00e7\u00e3o de uma plataforma online de gest\u00e3o de elementos de avalia\u00e7\u00e3o.';
        document.getElementById('modal-aval-estado').textContent = 'Por Entregar';
        document.getElementById('modal-aval-entregas').textContent = '9/06/2026';
        document.getElementById('modal-aval-tipo').textContent = 'Outros';
        document.getElementById('modal-aval-peso').textContent = '10';
    } else if (aval === 'apresentacao-projeto2') {
        document.getElementById('modal-aval-titulo').textContent = 'Apresenta\u00e7\u00e3o - Projeto 2';
        document.getElementById('modal-aval-cadeira').textContent = 'Desenvolvimento de Aplica\u00e7\u00f5es Multim\u00e9dia';
        document.getElementById('modal-aval-descricao').textContent = 'Apresenta\u00e7\u00e3o do projeto 2 da unidade curricular de DAM.';
        document.getElementById('modal-aval-estado').textContent = 'Por Entregar';
        document.getElementById('modal-aval-entregas').textContent = '3/06/2026';
        document.getElementById('modal-aval-tipo').textContent = 'Apresenta\u00e7\u00e3o';
        document.getElementById('modal-aval-peso').textContent = '5';
    } else if (aval === 'trabalho-final') {
        document.getElementById('modal-aval-titulo').textContent = 'Trabalho Final';
        document.getElementById('modal-aval-cadeira').textContent = 'Tipografia';
        document.getElementById('modal-aval-descricao').textContent = 'Apresenta\u00e7\u00e3o individual do trabalho final.';
        document.getElementById('modal-aval-estado').textContent = 'Conclu\u00eddo';
        document.getElementById('modal-aval-entregas').textContent = '22/06/2026';
        document.getElementById('modal-aval-tipo').textContent = 'Apresenta\u00e7\u00e3o';
        document.getElementById('modal-aval-peso').textContent = '15';
    }

    modal.style.display = 'flex';
}

/* Fechar modal Avaliacao */
function fecharModalAval() {
    let modal = document.getElementById('modal-aval');
    modal.style.display = 'none';
}

/* Horario - semana anterior */
function semanaAnterior() {
    console.log('Semana anterior');
}

/* Horario - semana seguinte */
function semanaSeguinte() {
    console.log('Semana seguinte');
}

/* Log Out */
function fazerLogout() {
    if (confirm('Tem a certeza que deseja sair?')) {
        console.log('Logout efetuado');
        mostrarPagina('home');
    }
}

/* Editar endereco */
function editarEndereco() {
    console.log('Editar endereco');
}

/* Editar contacto */
function editarContacto() {
    console.log('Editar contacto');
}
