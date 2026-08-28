// main.js
const Pessoa = require('./pessoas/Pessoa.js');
const Aluno = require('./pessoas/Aluno.js');
const Professor = require('./pessoas/Professor.js');

const pessoasCadastradas = [];

console.log("=== Iniciando Cadastros ===");

// 1. Cadastro de Pessoas
console.log("\n[Cadastrando Pessoas]");
const pessoa1 = new Pessoa();
pessoa1.setNome("João Silva");
if (pessoa1.setEmail("joao@gmail.com")) {
    pessoasCadastradas.push(pessoa1);
} else {
    console.log(`Erro ao cadastrar e-mail para ${pessoa1.getNome()}`);
}

const pessoa2 = new Pessoa();
pessoa2.setNome("Maria Invalida");
// Dado inválido: falta .com ou .edu.br
if (pessoa2.setEmail("maria@invalido.org")) {
    pessoasCadastradas.push(pessoa2);
} else {
    console.log(`Erro ao cadastrar e-mail para ${pessoa2.getNome()}: E-mail fora do padrão.`);
}

// 2. Cadastro de Alunos
console.log("\n[Cadastrando Alunos]");
const aluno1 = new Aluno();
aluno1.setNome("Carlos Aluno");
aluno1.setEmail("carlos@escola.edu.br");
if (aluno1.setMatricula("123456")) {
    pessoasCadastradas.push(aluno1);
} else {
    console.log(`Erro ao cadastrar matrícula para ${aluno1.getNome()}`);
}

const aluno2 = new Aluno();
aluno2.setNome("Ana Invalida");
aluno2.setEmail("ana@escola.com");
// Dado inválido: matrícula com 5 dígitos ao invés de 6
if (aluno2.setMatricula("12345")) {
    pessoasCadastradas.push(aluno2);
} else {
    console.log(`Erro ao cadastrar matrícula para ${aluno2.getNome()}: Matrícula fora do padrão.`);
}

// 3. Cadastro de Professores
console.log("\n[Cadastrando Professores]");
const prof1 = new Professor();
prof1.setNome("Prof. Ricardo");
prof1.setDisciplina("Matemática");
if (prof1.setEmail("ricardo@universidade.edu.br")) {
    pessoasCadastradas.push(prof1);
} else {
    console.log(`Erro ao cadastrar e-mail para ${prof1.getNome()}`);
}

const prof2 = new Professor();
prof2.setNome("Prof. Invalido");
prof2.setDisciplina("História");
// Dado inválido para professor: e-mail .com não é permitido
if (prof2.setEmail("invalido@gmail.com")) {
    pessoasCadastradas.push(prof2);
} else {
    console.log(`Erro ao cadastrar e-mail para ${prof2.getNome()}: Professores devem ter e-mail .edu.br.`);
}

console.log("\n=== Relatório Final ===");
pessoasCadastradas.forEach((p, index) => {
    console.log(`Cadastro ${index + 1}:`, p.mostrarDados());
});

