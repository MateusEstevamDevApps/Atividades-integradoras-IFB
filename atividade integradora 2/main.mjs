import IEclss, { IEfunc, IEjson } from './objetos/IE.mjs';
import PJ from './pessoas/PJ.mjs';

//ARQUIVO DE TESTE/;/

console.log('  SISTEMA DE CADASTRO DE PESSOAS JURÍDICAS E INSCRIÇÕES ESTADUAIS');


const pj1 = new PJ(
  'Alpha Soluções Tecnológicas',
  'contato@alphasolucoes.com.br',
  '12345678000195',
  'Alpha Soluções em Tecnologia LTDA'
);

const pj2 = new PJ(
  'Beta Logística e Transportes',
  'operacional@betalog.com.br',
  '98765432000110',
  'Beta Logística Nacional S/A'
);


const ieClasse = new IEclss(
  '110.042.490.114',
  'SP',
  new Date('2023-05-15T10:00:00')
);


const ieFabrica = IEfunc(
  '774.839.201.002',
  'RJ',
  new Date('2022-11-20T14:30:00')
);

IEjson.numero = '456.789.123.333';
IEjson.estado = 'MG';
IEjson.dataRegistro = new Date('2024-01-10T09:15:00');

const objetoInvalido = { nome: 'Empresa Inválida' };


console.log('  TESTES DE VALIDAÇÃO DE TIPO COM instanceof EM setPJ()');


const resInvalidoClasse = ieClasse.setPJ(objetoInvalido);
const resInvalidoFabrica = ieFabrica.setPJ(objetoInvalido);
const resInvalidoJson = IEjson.setPJ(objetoInvalido);

console.log(`[IEclss  (Classe)]         setPJ(objetoInvalido) -> Retorno esperado: false | Obtido: ${resInvalidoClasse}`);
console.log(`[IEfunc  (Função Fábrica)] setPJ(objetoInvalido) -> Retorno esperado: false | Obtido: ${resInvalidoFabrica}`);
console.log(`[IEjson  (Objeto Literal)] setPJ(objetoInvalido) -> Retorno esperado: false | Obtido: ${resInvalidoJson}\n`);


const resValidoClasse = ieClasse.setPJ(pj1);
const resValidoFabrica = ieFabrica.setPJ(pj2);
const resValidoJson = IEjson.setPJ(pj1);

console.log(`[IEclss  (Classe)]         setPJ(pj1)            -> Retorno esperado: true  | Obtido: ${resValidoClasse}`);
console.log(`[IEfunc  (Função Fábrica)] setPJ(pj2)            -> Retorno esperado: true  | Obtido: ${resValidoFabrica}`);
console.log(`[IEjson  (Objeto Literal)] setPJ(pj1)            -> Retorno esperado: true  | Obtido: ${resValidoJson}\n`);


const implementacoes = [
  { titulo: 'IMPLEMENTAÇÃO 1: CLASSE (IEclss)', entidade: ieClasse },
  { titulo: 'IMPLEMENTAÇÃO 2: FUNÇÃO FÁBRICA (IEfunc)', entidade: ieFabrica },
  { titulo: 'IMPLEMENTAÇÃO 3: OBJETO LITERAL (IEjson)', entidade: IEjson }
];

console.log('  RELATÓRIOS COMPLETOS DAS INSCRIÇÕES ESTADUAIS');

implementacoes.forEach(({ titulo, entidade }) => {
  const pjAssociada = entidade.getPJ();

  console.log(`\n>>> ${titulo} <<<`);
  console.log('=== Pessoa Jurídica ===');
  console.log(`Nome: ${pjAssociada ? pjAssociada.getNome() : 'N/A'}`);
  console.log(`E-mail: ${pjAssociada ? pjAssociada.getEmail() : 'N/A'}`);
  console.log(`CNPJ: ${pjAssociada ? pjAssociada.getCNPJ() : 'N/A'}`);
  console.log(`Razão Social: ${pjAssociada ? pjAssociada.getRazaoSocial() : 'N/A'}`);

  console.log('\n=== Inscrição Estadual ===');
  console.log(`Número: ${entidade.numero}`);
  console.log(`Estado: ${entidade.estado}`);
  console.log(`Data de Registro: ${entidade.dataRegistro ? entidade.dataRegistro.toLocaleString('pt-BR') : 'N/A'}`);
  console.log(`Pessoa Jurídica: ${pjAssociada ? pjAssociada.getRazaoSocial() : 'N/A'}`);
});

function mostrarIE(ie) {
  const pj = ie.getPJ();
  const dataFormatada = ie.dataRegistro ? ie.dataRegistro.toLocaleString('pt-BR') : 'N/A';
  const pjInfo = pj ? `${pj.getRazaoSocial()} (CNPJ: ${pj.getCNPJ()})` : 'Nenhuma';

  console.log(`Número: ${ie.numero}`);
  console.log(`Estado: ${ie.estado}`);
  console.log(`Data de Registro: ${dataFormatada}`);
  console.log(`Pessoa Jurídica: ${pjInfo}\n`);
}
console.log('  DEMONSTRAÇÃO DA FUNÇÃO POLIMÓRFICA mostrarIE()');

console.log('--- Chamada com IEclss (Classe) ---');
mostrarIE(ieClasse);

console.log('--- Chamada com IEfunc (Função Fábrica) ---');
mostrarIE(ieFabrica);

console.log('--- Chamada com IEjson (Objeto Literal) ---');
mostrarIE(IEjson);

