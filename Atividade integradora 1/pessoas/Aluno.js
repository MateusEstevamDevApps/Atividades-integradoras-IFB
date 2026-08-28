// pessoas/Aluno.js
const Pessoa = require('./Pessoa.js');
const util = require('../biblioteca/util.js');

class Aluno extends Pessoa {
    #matricula;

    constructor() {
        super();
        this.#matricula = "";
    }

    setMatricula(matricula) {
        if (util.validarMatricula(matricula)) {
            this.#matricula = matricula;
            return true;
        }
        return false;
    }

    getMatricula() {
        return this.#matricula;
    }

    mostrarDados() {
        const dadosPessoa = super.mostrarDados();
        return {
            ...dadosPessoa,
            matricula: this.#matricula
        };
    }
}

module.exports = Aluno;

