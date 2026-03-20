let estudantes = [];

while (true) {
  let nome = prompt("Digite o nome do estudante (ou PARE para encerrar):");

  if (nome.toUpperCase() === "PARE") {
    break;
  }

  estudantes.push(nome);
}

// Monta a lista como texto
let lista = "";

for (let i = 0; i < estudantes.length; i++) {
  lista += (i + 1) + " - " + estudantes[i] + "\n";
}

// Mostra tudo no alert
alert(
  "Quantidade de estudantes: " + estudantes.length + "\n\n" +
  "Lista de estudantes:\n" + lista
);

let listaPlanetas = ["terra", "marte", "plutão", "vênus", "júpiter", "saturno"];

let entradaUsuario = prompt("Digite o nome de um planeta:").toLowerCase();

if (listaPlanetas.includes(entradaUsuario)) {
  alert("O planeta está na lista!");
} else {
  alert("O planeta NÃO está na lista!");
}

let frutasMercado = ["Maçã", "Banana", "Uva", "Laranja", "Manga"];

while (frutasMercado.length > 0) {
  let textoLista = "Lista de compras:\n";

  for (let i = 0; i < frutasMercado.length; i++) {
    textoLista += "- " + frutasMercado[i] + "\n";
  }

  let escolha = prompt(textoLista + "\nDigite uma fruta para remover:");

  let posicao = frutasMercado.indexOf(escolha);

  if (posicao !== -1) {
    frutasMercado.splice(posicao, 1);
    alert("Fruta foi retirada da lista 🛒");
  } else {
    alert("Fruta indisponível no nosso mercado ❌");
  }
}

alert("Lista de compras finalizada 🧾");