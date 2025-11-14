function inserirTitulo() {
    let texto = document.getElementById("txt-titulo").value;
    let h1 = document.getElementById("titulo");

    h1.innerText = texto;
    h1.style.color = "blue";
}
