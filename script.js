// Lógica dos botões de curtir
const botoesCurtir = document.querySelectorAll(".btn-curtir");

botoesCurtir.forEach(botao => {
    let curtiu = false;

    botao.addEventListener("click", () => {
        let texto = botao.querySelector("span");
        if (curtiu === false) {
            texto.textContent++;
            curtiu = true;
        } else {
            texto.textContent--;
            curtiu = false;
        }
    });
});

// Lógica do botão de Modo Escuro
const botaoTema = document.getElementById("btn-tema");

botaoTema.addEventListener("click", () => {
    document.body.classList.toggle("modo-escuro");

    if (document.body.classList.contains("modo-escuro")) {
        botaoTema.textContent = "Alternar Modo Claro ☀️";
    } else {
        botaoTema.textContent = "Alternar Modo Escuro 🌙";
    }
});