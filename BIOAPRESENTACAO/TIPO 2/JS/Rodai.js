const btContato = document.getElementById("bt_mail");
const btServicos = document.getElementById("bt_serv");
const rollServicos = document.getElementById("rollServicos");

//ACIONA O LINK DIRETO PARA O EMAIL
btContato.addEventListener("click", () => {
    const email = "henriquepicanco42@gmail.com";
    const assunto = encodeURIComponent("Prestação de Serviço");
    const mensagem = encodeURIComponent("Prezado.");

    window.location.href = `mailto:${email}?subject=${assunto}&body=${mensagem}`;
});

btServicos.addEventListener("click", () => {
  const atual = getComputedStyle(rollServicos).display;
  rollServicos.style.display = atual === "none" ? "flex" : "none";
});