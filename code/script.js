let numeriUsciti = [];
let punti = 0;
let numeroCartella = [];
let numeroRiga = [];
let numeriInRiga = [];
let rigaUsata = [];
let numeriInCartella = [];
let ambo = 0;
let terna = 0;
let quaterna = 0;
let cinquina = 0;
let tombola = 0;

function nuovaSchedina(){
  let griglia = document.getElementById("griglia");
  griglia.innerHTML = "";

  numeriUsciti = [];
  punti = 0;

  document.getElementById("ultimo").innerHTML = "—";
  document.getElementById("contatore").innerHTML = "0";
  document.getElementById("punti").innerHTML = "0";

  ambo = 0;
  terna = 0;
  quaterna = 0;
  cinquina = 0;
  tombola = 0;

  for(let i = 0; i < 18; i++){
    numeriInRiga[i] = 0;
    rigaUsata[i] = 0;
  }

  for(let i = 0; i < 6; i++){
    numeriInCartella[i] = 0;
  }

  let numero = 1;


  for(let riga = 0; riga < 9; riga++){
    for(let colonna = 0; colonna < 10; colonna++){
      let cella = document.createElement("div");
      cella.className = "cella";
      cella.id = "n" + numero;
      cella.innerHTML = numero;

    if(colonna === 4) cella.classList.add("cartella-destra");
    if(riga === 2 || riga === 5) cella.classList.add("cartella-sotto");
  
      let cartella = Math.floor(riga / 3) * 2 + Math.floor(colonna / 5);

      let rigaTotale = cartella * 3 + (riga % 3);

      numeroCartella[numero] = cartella;
      numeroRiga[numero] = rigaTotale;

      griglia.appendChild(cella);
      numero++;
    }
  }
}

function estraiNumero(){
  if(numeriUsciti.length === 90){
    alert("Numeri finiti!");
    return;
  }

  let numero;
  do{
    numero = Math.floor(Math.random() * 90) + 1;
  }
  while(numeriUsciti.includes(numero));

  numeriUsciti.push(numero);

  document.getElementById("ultimo").innerHTML = numero;
  document.getElementById("contatore").innerHTML = numeriUsciti.length;

  document.getElementById("n" + numero).classList.add("estratto");

  let cartella = parseInt(numeroCartella[numero]);
  let riga = parseInt(numeroRiga[numero]);

  numeriInRiga[riga]++;
  numeriInCartella[cartella]++;


  if(rigaUsata[riga] === 0){
    if(numeriInRiga[riga] === 2 && ambo === 0){
      ambo = 1;
      rigaUsata[riga] = 1;
      punti++;
      alert("AMBO!");
    }
    else if(numeriInRiga[riga] === 3 && terna === 0){
      terna = 1;
      rigaUsata[riga] = 1;
      punti++;
      alert("TERNA!");
    }
    else if(numeriInRiga[riga] === 4 && quaterna === 0){
      quaterna = 1;
      rigaUsata[riga] = 1;
      punti++;
      alert("QUATERNA!");
    }
    else if(numeriInRiga[riga] === 5 && cinquina === 0){
      cinquina = 1;
      rigaUsata[riga] = 1;
      punti++;
      alert("CINQUINA!");
    }
  }

  if(numeriInCartella[cartella] === 15 && tombola === 0){
    tombola = 1;
    punti++;
    alert("TOMBOLA DI CARTELLA!");
  }

  document.getElementById("punti").innerHTML = punti;
}

function reset(){
  numeriUsciti = [];
  punti = 0;

  document.getElementById("ultimo").innerHTML = "—";
  document.getElementById("contatore").innerHTML = "0";
  document.getElementById("punti").innerHTML = "0";

  for(let i = 1; i <= 90; i++){
    document.getElementById("n" + i).classList.remove("estratto");
  }

  for(let i = 0; i < 18; i++){
    numeriInRiga[i] = 0;
    rigaUsata[i] = 0;
  }

  for(let i = 0; i < 6; i++){
    numeriInCartella[i] = 0;
  }

  ambo = 0;
  terna = 0;
  quaterna = 0;
  cinquina = 0;
  tombola = 0;
}

nuovaSchedina();

