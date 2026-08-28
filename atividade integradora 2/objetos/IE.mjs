import PJ from '../pessoas/PJ.mjs';

/**
 * ==================================================================================
 * 1. ABORDAGEM VIA CLASSE: IEclss
 * ==================================================================================
 * Decisões de Design:
 * - Paradigma Orientado a Objetos clássico com sintaxe de classes do ES6+.
 * - Encapsulamento Privado: Utiliza o campo privado '#pj' para guardar a referência à PJ,
 *   impedindo mutações diretas externas sem validação.
 * - Validação com 'instanceof': Garante em tempo de execução que o objeto recebido descende
 *   da classe PJ (verificando a cadeia de protótipos), protegendo contra objetos espúrios.
 */
export default class IEclss {
  // Atributo privado para a associação com a Pessoa Jurídica
  #pj = null;

  constructor(numero = '', estado = '', dataRegistro = new Date()) {
    this.numero = numero;
    this.estado = estado;
    this.dataRegistro = dataRegistro instanceof Date ? dataRegistro : new Date(dataRegistro);
  }

  /**
   * Associa uma Pessoa Jurídica à Inscrição Estadual com validação de tipo.
   * @param {PJ} pj 
   * @returns {boolean} true se o objeto for instância de PJ, false caso contrário
   */
  setPJ(pj) {
    if (pj instanceof PJ) {
      this.#pj = pj;
      return true;
    }
    return false;
  }

  /**
   * Retorna a Pessoa Jurídica associada (ou null caso não definida).
   * @returns {PJ|null}
   */
  getPJ() {
    return this.#pj;
  }
}

/**
 * ==================================================================================
 * 2. ABORDAGEM VIA FUNÇÃO FÁBRICA: IEfunc()
 * ==================================================================================
 * Decisões de Design:
 * - Paradigma Funcional / Factory Pattern: Cria e retorna um novo objeto a cada invocação.
 * - Encapsulamento por Closure: A variável local 'pjAssociado' reside no escopo léxico da função
 *   e só pode ser lida ou modificada pelas funções 'setPJ' e 'getPJ' capturadas no retorno.
 *   Isso dispensa o uso de campos privados '#' ou 'this', oferecendo proteção de dados nativa.
 * - Validação com 'instanceof': Mesma semântica rigorosa para validação da instância de PJ.
 */
export function IEfunc(numero = '', estado = '', dataRegistro = new Date()) {
  // Estado privado retido em closure
  let pjAssociado = null;

  return {
    numero,
    estado,
    dataRegistro: dataRegistro instanceof Date ? dataRegistro : new Date(dataRegistro),

    /**
     * Associa uma Pessoa Jurídica via closure.
     * @param {PJ} pj 
     * @returns {boolean}
     */
    setPJ(pj) {
      if (pj instanceof PJ) {
        pjAssociado = pj;
        return true;
      }
      return false;
    },

    /**
     * Recupera a Pessoa Jurídica associada.
     * @returns {PJ|null}
     */
    getPJ() {
      return pjAssociado;
    }
  };
}

/**
 * ==================================================================================
 * 3. ABORDAGEM VIA OBJETO LITERAL: IEjson
 * ==================================================================================
 * Decisões de Design:
 * - Estrutura de Objeto Literal (Singleton / Objeto Base em JavaScript).
 * - Adequado para estruturas simples onde não se deseja instanciação múltipla via construtor.
 * - Armazena a referência em uma propriedade interna '_pj' e fornece os métodos
 *   'setPJ' e 'getPJ' que operam contextualmente sobre 'this'.
 * - Validação com 'instanceof': Mantém a mesma consistência e contrato das outras duas formas.
 */
export const IEjson = {
  numero: '',
  estado: '',
  dataRegistro: null,
  _pj: null,

  /**
   * Associa uma Pessoa Jurídica ao objeto literal.
   * @param {PJ} pj 
   * @returns {boolean}
   */
  setPJ(pj) {
    if (pj instanceof PJ) {
      this._pj = pj;
      return true;
    }
    return false;
  },

  /**
   * Retorna a Pessoa Jurídica associada.
   * @returns {PJ|null}
   */
  getPJ() {
    return this._pj;
  }
};

