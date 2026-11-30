/*Crie um objeto:

pessoa, com:

nome

e dentro dele um objeto:

endereco, contendo:

rua
cidade

Mostre apenas a cidade.*/


const pessoa 
{
  nome: "Luisa",

    endereco:
    {
        rua: "Avenida Augusta",
        cidade: "Ouro Branco"
    }
};

console.log(pessoa.endereco.cidade);
/*-------------------------------------------------------------------------------------*/
/*Crie um objeto:

empresa, com:

nome

e dentro dele um objeto:

gerente, contendo:

nome
idade

Mostre o nome do gerente.*/


const empresa = {
  nome: "Luma",

  gerente:
  {
    nome: "Junia",
    idade: 50
  }
};

console.log(empresa.gerente.nome)
