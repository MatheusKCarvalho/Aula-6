/* 
    Estrutura de repetição - LOOP
        - FOR OF
        - itera por todos os itens do array
*/

/* 
 Nesse código abaixo estamos basicamente pedindo pro for percorrer todo o array, item por item.
 A cada item, ele pega o valor de users e coloca na variável name.
 Então, na primeira passada, name vai ter "hiago"; na segunda, tira "hiago" e coloca "gago", e assim por diante.
 Se tiver 200 itens no array, a cada loop ele vai colocar o valor atual do array na variável.

 Então de certa forma o for of é mais automatico, ele facilita bastante
*/

const users = ['Hiago','Gago','Arthur','Murilo','Maria']

for(let name of users){
    console.log(name)
}