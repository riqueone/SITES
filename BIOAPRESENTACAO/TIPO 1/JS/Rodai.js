const secao = document.getElementById("servicos");
const p_ener = document.getElementById("pbt_Ene");
const p_laud = document.getElementById("pbt_Lau");
const p_auto = document.getElementById("pbt_Aut");
const titulo = document.getElementById("top_serv");
const descri = document.getElementById("desc_serv");
const periodo = 5000;
var cont=1;

setInterval(() => {
  if (cont==1){
    secao.style.backgroundImage='linear-gradient(to bottom, #00000050 50%, #000000dc 90%),url("./IMAGENS/Fundo/fundo-1.jpg")';
    p_ener.style.borderBottom='3px solid var(--dourado)';
    p_laud.style.borderBottom='0px solid var(--dourado)';
    p_auto.style.borderBottom='0px solid var(--dourado)';
    titulo.textContent="ENERGIA";
    descri.textContent="Lorem ipsum, dolor sit amet consectetur adipisicing elit."
  cont++;
  } else {
    if (cont==2){
      secao.style.backgroundImage='linear-gradient(to bottom, #00000050 50%, #000000dc 90%),url("./IMAGENS/Fundo/fundo-2.jpg")';
      p_ener.style.borderBottom='0px solid var(--dourado)';
      p_laud.style.borderBottom='3px solid var(--dourado)';
      p_auto.style.borderBottom='0px solid var(--dourado)';
      titulo.textContent="LAUDOS";
      descri.textContent="Vitae sapiente id iste excepturi nemo doloremque laboriosam."
    cont++;
    } else {
      if (cont==3){
        secao.style.backgroundImage='linear-gradient(to bottom, #00000050 50%, #000000dc 90%),url("./IMAGENS/Fundo/fundo-3.jpg")';
        p_ener.style.borderBottom='0px solid var(--dourado)';
        p_laud.style.borderBottom='0px solid var(--dourado)';
        p_auto.style.borderBottom='3px solid var(--dourado)';
        titulo.textContent="AUTOMAÇÃO";
        descri.textContent="Deserunt commodi quaerat rem accusamus enim quisquam ipsa et eos."
      cont=1;
      }
    }
  }
}, periodo);