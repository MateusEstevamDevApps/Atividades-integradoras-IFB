// pessoas/Pessoa.js
const util = require('../biblioteca/util.js');

class Pessoa {
    #nome;
    #email;

    constructor() {
        this.#nome = "";
        this.#email = "";
    }

    setNome(nome) {
        this.#nome = nome;
    }

    getNome() {
        return this.#nome;
    }

    setEmail(email) {
        if (util.validarEmail(email)) {
            this.#email = email;
            return true;
        }
        return false;
    }

    getEmail() {
        return this.#email;
    }

    mostrarDados() {
        return {
            nome: this.#nome,
            email: this.#email
        };
    }
}

module.exports = Pessoa;

