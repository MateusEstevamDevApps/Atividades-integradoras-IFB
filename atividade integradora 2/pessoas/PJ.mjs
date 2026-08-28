import Pessoa from './Pessoa.js';

/**
 * Classe: PJ (Pessoa Jurídica)
 * 
 * Decisões de Design:
 * - Herança (extends): A classe PJ herda diretamente de Pessoa, reutilizando os métodos
 *   de acesso/modificação herdados (#nome, #email, setNome, getNome, setEmail, getEmail)
 *   sem duplicação de código.
 * - Encapsulamento Especializado: Adiciona campos privados nativos (#cnpj e #razaoSocial)
 *   específicos da entidade Pessoa Jurídica.
 * - Validação:
 *   - setCNPJ valida se o valor possui exatamente 14 dígitos numéricos (com ou sem formatação prévia).
 *   - setRazaoSocial valida se é uma string não vazia.
 *   - Ambos retornam true/false de acordo com o resultado.
 * - Módulo ESM: Exportada como export default.
 */
export default class PJ extends Pessoa {
  // Atributos privados específicos de PJ
  #cnpj = '';
  #razaoSocial = '';

  constructor(nome = '', email = '', cnpj = '', razaoSocial = '') {
    // Inicializa os atributos da superclasse Pessoa
    super(nome, email);
    if (cnpj) this.setCNPJ(cnpj);
    if (razaoSocial) this.setRazaoSocial(razaoSocial);
  }

  /**
   * Define o CNPJ da empresa (valida 14 dígitos numéricos).
   * @param {string|number} cnpj 
   * @returns {boolean} true se válido e aceito, false se inválido
   */
  setCNPJ(cnpj) {
    if (typeof cnpj !== 'string' && typeof cnpj !== 'number') {
      return false;
    }
    const apenasDigitos = String(cnpj).replace(/\D/g, '');
    if (apenasDigitos.length === 14 && /^\d{14}$/.test(apenasDigitos)) {
      this.#cnpj = apenasDigitos;
      return true;
    }
    return false;
  }

  /**
   * Retorna o CNPJ cadastrado.
   * @returns {string}
   */
  getCNPJ() {
    return this.#cnpj;
  }

  /**
   * Define a Razão Social da empresa (string não vazia).
   * @param {string} razaoSocial 
   * @returns {boolean} true se válido e aceito, false se inválido
   */
  setRazaoSocial(razaoSocial) {
    if (typeof razaoSocial === 'string' && razaoSocial.trim().length > 0) {
      this.#razaoSocial = razaoSocial.trim();
      return true;
    }
    return false;
  }

  /**
   * Retorna a Razão Social cadastrada.
   * @returns {string}
   */
  getRazaoSocial() {
    return this.#razaoSocial;
  }
}

