o básico da programação diz: 

let nome = "Luisa";
let idade = 30;
let cargo = "Assistente";

porém, se tiver 10000 alunos, não é viável criar uma variável pra cada aluno
(nome1, idade1, cargo1); (nome2, idade2, cargo2)...

o conceito de >OBJETO< resolve o problema acima;
  * permite agrupar informações relacionadas

ex.: 
  const aluno = 
  {
    nome: "Luisa",
    idade: 30,
    curso: "JavaScript"
  };

  agora se tem uma única variável (aluno), que contém várias informações (nome, idade, curso)

  nome do objeto = aluno
  variáveis são propriedades
  para acessá-las, utilizamos "."
    ex.:
        aluno.nome
        aluno.idade
------------------------------------------------------------------------------------------------
EXEMPLOS DE OBJETO:

USUÁRIO
const usuario = {
  nome: "Luisa",
  email: "luisa@email.com",
  pontuacao: 150
};

CURSO
const curso = {
  titulo: "JavaScript Básico",
  cargaHoraria: 20,
  nivel: "Iniciante"
};

AULA
const aula = {
  titulo: "Objetos",
  duracao: 15,
  concluida: true
};
------------------------------------------------------------------------------------------------
erros que mais tive fazendo exercícios:

confundir = com :

para definir a propriedade do objeto, SEMPRE :
= é para criar variável
------------------------------------------------------------------------------------------------
ADICIONAR OBJETO:

Posso criar um objeto e depois decidir que tem uma nova propriedade, exemplo

const pessoa =
{
  nome: "Luisa"
};
pessoa.idade = 22;


então, o objeto agora possui NOME ("Luisa") e IDADE (22)
------------------------------------------------------------------------------------------------

OBJETOS DENTRO DE OBJETOS:

Em sistemas reais, temos uma "árvore"

ex.:
const aluno =
{
  nome: "Luisa",

  endereco:
  {
     cidade: "Ouro Branco",
     estado: "MG"
  }
};

para acessar, fazemos "aluno.endereco.cidade"
//pega o endereço do aluno e depois a cidade
