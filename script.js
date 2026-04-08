// Banco de Dados Local
let medicos = JSON.parse(localStorage.getItem('h_medicos')) || [];
let pacientes = JSON.parse(localStorage.getItem('h_pacientes')) || [];
let agenda = JSON.parse(localStorage.getItem('h_agenda')) || {}; 
let meuGrafico = null;
const VAGAS_LIMITE = 10;

// Navegação e Menu
function toggleMenu() {
    document.getElementById('sidebar').classList.toggle('active');
    document.getElementById('overlay').classList.toggle('active');
}

function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + id).classList.add('active');
    
    if(id === 'home') {
        renderDash();
        atualizarGrafico();
    }
    if(id === 'agendar') renderVagas();
    if(id === 'lista-agendados') renderAgendaCompleta();

    if(document.getElementById('sidebar').classList.contains('active')) toggleMenu();
    window.scrollTo(0,0);
}

// Lógica do Gráfico e Stats
function atualizarGrafico() {
    const ctx = document.getElementById('graficoAtendimentos').getContext('2d');
    const totalHoje = Object.values(agenda).reduce((acc, lista) => acc + lista.length, 0);
    
    // Atualiza números nos cards
    document.getElementById('count-hoje').innerText = totalHoje;
    document.getElementById('count-semana').innerText = totalHoje + 5; // Simulação
    document.getElementById('count-mes').innerText = totalHoje + 20;   // Simulação

    if (meuGrafico) meuGrafico.destroy();

    meuGrafico = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Hoje', 'Semana', 'Mês'],
            datasets: [{
                label: 'Atendimentos',
                data: [totalHoje, totalHoje + 5, totalHoje + 20],
                backgroundColor: ['#1a73e8', '#2ecc71', '#f1c40f'],
                borderRadius: 5
            }]
        },
        options: { responsive: true, plugins: { legend: { display: false } } }
    });
}

// Dashboard: Médicos Disponíveis
function renderDash() {
    const container = document.getElementById('dashboard-medicos-status');
    container.innerHTML = '<div class="section-title"><i class="fa-solid fa-user-check"></i> Médicos de Plantão</div>';
    
    if(!medicos.length) {
        container.innerHTML += '<p style="color:#888; text-align:center;">Nenhum médico cadastrado.</p>';
        return;
    }

    medicos.forEach(m => {
        container.innerHTML += `
            <div class="list-item">
                <div><strong>${m.nome}</strong><br><small>${m.cargo}</small></div>
                <div class="status-dot"></div>
            </div>`;
    });
}

// Vagas e Agendamento
function renderVagas() {
    const container = document.getElementById('lista-vagas');
    container.innerHTML = '';
    medicos.forEach(m => {
        const ocupadas = agenda[m.crm] ? agenda[m.crm].length : 0;
        const livres = VAGAS_LIMITE - ocupadas;
        container.innerHTML += `
            <div class="card">
                <div style="display:flex; justify-content:space-between;">
                    <div><strong>${m.nome}</strong><br><small>${m.cargo}</small></div>
                    <b style="color:${livres > 0 ? 'green' : 'red'}">${livres} vagas</b>
                </div>
                <button class="btn-save" style="margin-top:10px; padding:10px" 
                    onclick="marcar('${m.crm}')" ${livres === 0 ? 'disabled' : ''}>AGENDAR</button>
            </div>`;
    });
}

async function marcar(crm) {
    if(!pacientes.length) return Swal.fire('Aviso', 'Cadastre pacientes primeiro!', 'warning');
    const options = pacientes.reduce((acc, p) => ({...acc, [p.nome]: p.nome}), {});
    const { value: pNome } = await Swal.fire({ title: 'Paciente', input: 'select', inputOptions: options, showCancelButton: true });

    if(pNome) {
        if(!agenda[crm]) agenda[crm] = [];
        agenda[crm].push(pNome);
        localStorage.setItem('h_agenda', JSON.stringify(agenda));
        Swal.fire('Agendado!', '', 'success');
        renderVagas();
    }
}

// Agenda Completa
function renderAgendaCompleta() {
    const container = document.getElementById('agenda-dia');
    container.innerHTML = '';
    medicos.forEach(m => {
        const fila = agenda[m.crm] || [];
        if(fila.length > 0) {
            let pacientesHtml = fila.map(p => `<div style="padding:8px; border-bottom:1px solid #eee;">• ${p}</div>`).join('');
            container.innerHTML += `<div class="card"><strong>${m.nome}</strong><div style="margin-top:10px">${pacientesHtml}</div></div>`;
        }
    });
}

// Formulários
document.getElementById('formM').addEventListener('submit', (e) => {
    e.preventDefault();
    const m = {
        nome: document.getElementById('m-nome').value,
        crm: document.getElementById('m-crm').value,
        cargo: document.getElementById('m-cargo').value
    };
    medicos.push(m);
    localStorage.setItem('h_medicos', JSON.stringify(medicos));
    Swal.fire('Médico Registrado!', '', 'success');
    e.target.reset();
    showPage('home');
});

document.getElementById('formP').addEventListener('submit', (e) => {
    e.preventDefault();
    const p = {
        nome: document.getElementById('p-nome').value,
        cpf: document.getElementById('p-cpf').value
    };
    pacientes.push(p);
    localStorage.setItem('h_pacientes', JSON.stringify(pacientes));
    Swal.fire('Paciente Salvo!', '', 'success');
    e.target.reset();
    showPage('home');
});

// Início
window.onload = () => {
    renderDash();
    atualizarGrafico();
};
