let estratti = [];

function nuovaSchedina(){
  const griglia = document.getElementById("griglia");
  griglia.innerHTML = "";
  estratti = [];

  document.getElementById("ultimo").innerHTML = "—";
  document.getElementById("contatore").innerHTML = "0";

  let numero = 1;

  for(let riga = 0; riga < 9; riga++){
    for(let col = 0; col < 10; col++){
      const div = document.createElement("div");
      div.className = "cella";
      div.id = "n" + numero;
      div.innerHTML = numero;

      if(col === 4){
        div.classList.add("cartella-destra");
      }

      if(riga === 2 || riga === 5){
        div.classList.add("cartella-sotto");
      }

      griglia.appendChild(div);
      numero++;
    }
  }
}

function estraiNumero(){
  if(estratti.length === 90){
    alert("Numeri finiti!");
    return;
  }

  let n;
  do{
    n = Math.floor(Math.random() * 90) + 1;
  }while(estratti.includes(n));

  estratti.push(n);

  document.getElementById("ultimo").innerHTML = n;
  document.getElementById("contatore").innerHTML = estratti.length;

  document.getElementById("n" + n).classList.add("estratto");
}

function reset(){
  estratti = [];
  document.getElementById("ultimo").innerHTML = "—";
  document.getElementById("contatore").innerHTML = "0";

  for(let i = 1; i <= 90; i++){
    document.getElementById("n" + i).classList.remove("estratto");
  }
}

nuovaSchedina();