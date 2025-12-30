const tabs = document.querySelectorAll('.tab');
const contentWrappers = document.querySelectorAll('.content-wrapper');
const sidebar = document.getElementById('mainSidebar');
const sideActions = document.getElementById('sideActions');

// 1. Delegação de Eventos: Resolve o botão que "morre" ao trocar abas
document.addEventListener('click', function(e) {
    const btnNovo = e.target.closest('.btn-side');
    if (btnNovo && btnNovo.innerText.includes('Novo Servidor')) {
        const lista = document.getElementById('lista-servidores');
        if (lista) {
            const card = document.createElement('div');
            card.className = 'server-item';
            card.innerHTML = `
                <div class="server-header">
                    <strong>Novo Servidor</strong>
                    <div>
                        <button class="mini-btn"><i class="fas fa-edit"></i></button>
                        <button class="mini-btn" onclick="this.closest('.server-item').remove()"><i class="fas fa-trash"></i></button>
                    </div>
                </div>
                <p><small>Hostname: aguardando...</small></p>
            `;
            lista.appendChild(card);
        }
    }
});

// 2. Gerenciador de Abas
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        contentWrappers.forEach(c => c.classList.remove('active'));

        tab.classList.add('active');
        const targetId = tab.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');

        // Alternância de Tema e Botões na Sidebar
        if (targetId === 'section-servidores') {
            sidebar.classList.add('blue-theme');
            sideActions.innerHTML = `
                <button class="btn-side"><i class="fas fa-plus"></i> Novo Servidor</button>
                <button class="btn-side"><i class="fas fa-server"></i> Gerenciar Servidor</button>
                <button class="btn-side"><i class="fas fa-database"></i> Backup Dados</button>
            `;
        } else {
            sidebar.classList.remove('blue-theme');
            sideActions.innerHTML = `
                <button class="btn-side"><i class="fas fa-plus"></i> Novo</button>
                <button class="btn-side"><i class="fas fa-edit"></i> Editar</button>
            `;
        }
    });
});