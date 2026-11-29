const btnContato = document.getElementById("bt_mail");
btnContato.addEventListener("click", () => {
    const email = "henriquepicanco@gmail.com";
    const assunto = encodeURIComponent("Contrato de Serviço");
    const mensagem = encodeURIComponent("Olá, gostaria de falar sobre...");

    window.location.href = `mailto:${email}?subject=${assunto}&body=${mensagem}`;
});