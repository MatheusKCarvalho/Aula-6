/* 
Estrutura de repetição - LOOP
    - FOR
    1) Inicialização - Criar uma variavel e colocar um valor inicial pra ela
    
    2) Condição - Enquanto for true, o laço continuará rodando. ele irá verificar antes de cada "rotação"

    3) expressão final - o que irá acontecer a cada vez que o nosso laço der uma volta

Estrutura do for
    for ([inicialização]; [condição]; [expressão final]){
        seu codigo aqui
    }
*/

/* 
    basicamente o codigo começa com i = 0, e fica repetindo enquanto o i não passar de 10
    cada vez que roda, ele soma +1 no i (tipo 0 > 1 > 2> 3...)
    ai ele vai mostrando os valores no console, quando o i passa de 10 ele sai do loop
*/

for(let i = 0; i < 10; i++){ 
    console.log(i)
}

// um exemplo do por que o for é bom

const users = ['Hiago','Gago','Arthur','Murilo','Maria'] //lenght(tamanho do array)

for(let i = 0; i < users.length; i++){
    console.log(users[i])
}