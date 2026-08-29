Qual a vantagem de fazer PJ herdar da classe Pessoa?
Permite que PJ reutilize os atributos e métodos de Pessoa, evitando repetição de código.

Por que não devemos copiar para PJ os métodos já implementados em Pessoa?

 Porque isso gera duplicação de código e dificulta a manutenção. Com herança, PJ pode reutilizar diretamente o que já existe em Pessoa.

Qual a finalidade do operador instanceof no método setPJ()?

 Verificar se o valor recebido é realmente uma instância da classe PJ antes de armazená-lo.

Qual a diferença entre if (pj) e if (pj instanceof PJ)?

 if (pj) verifica apenas se pj possui um valor considerado verdadeiro (truthy).
 if (pj instanceof PJ) verifica especificamente se pj é um objeto criado a partir da classe PJ ou de uma classe que herda dela.

Qual a diferença entre a classe IEclss e a função fábrica IEfunc()?

 IEclss é uma classe, usada normalmente com new para criar objetos. IEfunc() é uma função fábrica, que cria e retorna objetos diretamente, sem precisar utilizar new.

Como a função fábrica protege seus dados internos?

 Ela pode utilizar closures. As variáveis ficam dentro da função e não podem ser acessadas diretamente de fora, apenas pelos métodos que a própria função retorna.

Qual a diferença entre o objeto literal IEjson e um documento JSON?

 Um objeto literal é um objeto JavaScript criado diretamente no código. JSON é um formato de texto usado principalmente para armazenar e transmitir dados.

Qual a diferença entre exportação padrão e exportação nomeada?

 A exportação padrão (export default) permite exportar um elemento principal de um módulo e importá-lo com qualquer nome.

 A exportação nomeada (export) permite exportar vários elementos, que normalmente são importados usando seus nomes.

Por que IEclss utiliza new, enquanto IEfunc() não utiliza?
 
 Porque IEclss é uma classe e precisa de new para criar uma nova instância. A função IEfunc() já cria e retorna o objeto internamente.

Qual a vantagem de organizar as classes e estruturas em arquivos separados?
 
 Melhora a organização, reutilização e manutenção do código. Também facilita encontrar e modificar cada parte do sistema.

Como o relacionamento entre IE e PJ é representado no código?
 
 O relacionamento pode ser representado fazendo IE possuir ou receber uma instância de PJ. Por exemplo, um método setPJ() pode receber um objeto PJ e armazená-lo dentro de IE.

Por que instanceof Date pode ser utilizado mesmo sem termos criado a classe Date?
 
 Porque Date é uma classe/objeto nativo do JavaScript, disponibilizado pelo próprio ambiente. Portanto, podemos verificar se um valor é uma instância de Date sem precisar declarar essa classe.
