/* 
    Estrutura de repetição - LOOP
        - FOR IN
        - usado para interar objetos
        - no caso andar item por item do nosso objeto
*/

/*
 Nesse código estamos usando um for in pra percorrer o objeto
 O for vai passar por cada chave (key) do objeto, tipo: name, age, street.
 A cada volta, a variável key recebe o nome da propriedade atual.
 Pra pegar o valor dessas propriedades, eu usei cadastro[key].
 Então ele vai mostrar no console os valores das propriedades, ai eu deixei mais bonito usando o template string no console no caso `${}` 
 Tudo que ta ali dentro ele sabe que é uma variavel.
 Ou seja, key pega só o nome da propriedade, e cadastro[key] pega o valor dela.
*/

const cadastro = {name: 'Matheus',age: 17,street: 'Rua da conxinxina'}

// cadastro.name -> Matheus
// cadastro['name'] -> Matheus

for (let key in cadastro){
    console.log(`${key} : ${cadastro[key]}`)
    
}

// a variavel key ela pega so os nomes das propriedades do objeto, tipo: name, age, street.
// se eu quiser pegar o valor da propriedade, ai eu faço igual eu fiz ali,
// dou o nome da variavel que contem o objeto, e o nome da variavel que eu criei pro for, igual ta em cadastro[key]