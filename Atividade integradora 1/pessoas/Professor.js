// pessoas/Professor.js
const Pessoa = require('./Pessoa.js');

class Professor extends Pessoa {
    #disciplina;

    constructor() {
        super();
        this.#disciplina = "";
    }

    setDisciplina(disciplina) {
        this.#disciplina = disciplina;
    }

    getDisciplina() {
        return this.#disciplina;
    }

    setEmail(email) {
        // Professores só podem ter e-mail terminando em .edu.br
        if (typeof email === 'string' && email.endsWith('.edu.br')) {
            // Reutiliza validação geral da classe pai
            return super.setEmail(email);
        }
        return false;
    }

    mostrarDados() {
        const dadosPessoa = super.mostrarDados();
        return {
            ...dadosPessoa,
            disciplina: this.#disciplina
        };
    }
}

module.exports = Professor;

