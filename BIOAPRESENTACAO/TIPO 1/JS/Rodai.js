const btnContato = document.getElementById("bt_mail");
btnContato.addEventListener("click", () => {
    const email = "henriquepicanco42@gmail.com";
    const assunto = encodeURIComponent("Prestação de Serviço");
    const mensagem = encodeURIComponent("Prezado.");

    window.location.href = `mailto:${email}?subject=${assunto}&body=${mensagem}`;
});