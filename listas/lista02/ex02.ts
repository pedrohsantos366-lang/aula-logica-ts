<<<<<<< HEAD
// Lista 02 — Exercício 02
// Enunciado: Leia a nota (0 a 10) e diga se o aluno foi aprovado (≥ 6) ou reprovado.
//7 → "Aprovado" · 4 → "Reprovado".

const digNota:string = prompt("Digite a nota: ") ?? "0";
const nota:number = Number(digNota);

if(nota >= 6) {
    alert(`${nota} -> Aprovado`)
} else {
    alert(`${nota} -> Reprovado`)
}
=======
let nome = prompt("Nome:");
let sob = prompt("Sobrenome:");
 
alert(`Olá, ${nome} ${sob}!`);
>>>>>>> 6b94ed6deb70c703d6be64b8f917f4cdbf473beb
