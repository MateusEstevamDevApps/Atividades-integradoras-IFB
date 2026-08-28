/**
 * Classe base: Pessoa
 * 
 * Decisões de Design:
 * - Encapsulamento: Utilizamos campos privados com o prefixo '#' (recurso nativo do ECMAScript / ES2022).
 *   Dessa forma, '#nome' e '#email' não podem ser acessados ou alterados diretamente de fora da classe,
 *   garantindo a integridade dos dados através dos métodos de acesso (getters) e modificação (setters).
 * - Validação: Os métodos setNome e setEmail realizam validações para garantir que os dados sejam consistentes
 *   (strings válidas e não vazias, e-mail contendo o caractere '@'), retornando true em caso de sucesso
 *   ou false caso o valor seja inválido.
 * - Módulo ESM: Exportado com export default, compatível com importação ES Modules em .mjs.
 */
export default class Pessoa {
  // Atributos privados
  #nome = '';
  #email = '';

  constructor(nome = '', email = '') {
    if (nome) this.setNome(nome);
    if (email) this.setEmail(email);
  }

  /**
   * Define o nome da pessoa.
   * @param {string} nome 
   * @returns {boolean} true se aceito, false se inválido
   */
  setNome(nome) {
    if (typeof nome === 'string' && nome.trim().length > 0) {
      this.#nome = nome.trim();
      return true;
    }
    return false;
  }

  /**
   * Retorna o nome da pessoa.
   * @returns {string}
   */
  getNome() {
    return this.#nome;
  }

  /**
   * Define o e-mail da pessoa com validação básica (não vazio e contendo '@').
   * @param {string} email 
   * @returns {boolean} true se aceito, false se inválido
   */
  setEmail(email) {
    if (typeof email === 'string' && email.trim().length > 0 && email.includes('@')) {
      this.#email = email.trim();
      return true;
    }
    return false;
  }

  /**
   * Retorna o e-mail da pessoa.
   * @returns {string}
   */
  getEmail() {
    return this.#email;
  }
}

