// Recupera o tema escolhido anteriormente
let temaSalvo = "dark";

try {
    temaSalvo = localStorage.getItem("tema") === "dark"
        ? "dark"
        : "light";
} catch (erro) {
    // Mantém o tema claro se o armazenamento estiver indisponível
}

document.documentElement.dataset.tema = temaSalvo;


// Cria os controles após o carregamento da página
document.addEventListener("DOMContentLoaded", function () {

    const seletor = document.createElement("div");

    seletor.className = "seletor-tema";

    seletor.innerHTML = `
        <button id="tema-light"
                type="button"
                title="Modo claro"
                aria-label="Modo claro">
            ☀︎
        </button>

        <button id="tema-dark"
                type="button"
                title="Modo escuro"
                aria-label="Modo escuro">
            ☾
        </button>
    `;

    document.body.prepend(seletor);

    const botaoLight = document.getElementById("tema-light");
    const botaoDark = document.getElementById("tema-dark");

    function alterarTema(tema) {

        document.documentElement.dataset.tema = tema;

        try {
            localStorage.setItem("tema", tema);
        } catch (erro) {
            // Permite trocar o tema mesmo sem armazenamento
        }

        botaoLight.setAttribute("aria-pressed", tema === "light");
        botaoDark.setAttribute("aria-pressed", tema === "dark");
    }

    botaoLight.addEventListener("click", function () {
        alterarTema("light");
    });

    botaoDark.addEventListener("click", function () {
        alterarTema("dark");
    });

    alterarTema(temaSalvo);

});