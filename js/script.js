// Função simples de exemplo para pesquisa
function pesquisar() {
    const termo = document.getElementById('searchInput').value.toLowerCase();

    if (termo.trim() === "") {
        alert("Digite algo para pesquisar!");
        return;
    }

    alert("Você pesquisou por: " + termo + "\n(Essa função será integrada com o filtro de locais futuramente)");
}

// Simulação simples de login (sem banco de dados ainda)
function login() {
    const user = document.getElementById('user').value;
    const pass = document.getElementById('password').value;

    if (user === "admin" && pass === "123") {
        alert("Login realizado com sucesso!");
        window.location.href = "index.html"; // Redireciona para tela admin
    } else {
        alert("Usuário ou senha incorretos!");
    }
}

// Função apenas para navegação simulada ao visualizar um local
function verLocal(nome) {
    alert("Você abriu o local: " + nome + "\nAqui aparecerá a tela detalhada do ponto turístico.");
}
// Função de login para usuários e administradores
function login() {
    const user = document.getElementById('user').value;
    const pass = document.getElementById('password').value;

    if (user.trim() === "" || pass.trim() === "") {
        alert("Preencha todos os campos!");
        return;
    }

    // Login de administrador (simples, só para testes)
    if (user === "admin" && pass === "123") {
        alert("Bem-vindo, administrador!");
        window.location.href = "index.html";
        return;
    }

    // Login de usuário comum (sem banco de dados, apenas exemplo)
    alert("Login realizado como usuário comum!");
    window.location.href = "index.html";
}
