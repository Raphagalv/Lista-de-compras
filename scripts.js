const form = document.getElementById("form")
const input = document.getElementById("product")
const lista = document.getElementById("lista")

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const valor = input.value.trim();
    if (!valor) return

    // cria a estrutura do li
    const li = document.createElement("li");

    const checkbox = document.createElement("input")
    checkbox.type = "checkbox"

    const span = document.createElement("span")
    span.textContent = valor;

    const button = document.createElement("button");
    button.classList.add("delete");
    const img = document.createElement("img");
    img.src = "assets/icons/Trash.svg";
    img.alt = "Excluir";
    button.appendChild(img);

    // ação de clique pra remover o item
    button.addEventListener("click", () => {
        li.remove();
        mostrarAviso("O item foi removido da lista");
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(button);

    lista.appendChild(li);
    lista.style.display = "flex";
    lista.scrollTop = lista.scrollHeight;

    input.value = "";
    input.focus();

})

function mostrarAviso(mensagem) {
    const aviso = document.createElement("div");
    aviso.classList.add("alerta");
    aviso.textContent = mensagem;

    document.body.appendChild(aviso);

    setTimeout(() => {
        aviso.remove();
    }, 3000); // desaparece em 3s
}