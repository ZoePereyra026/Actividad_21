// Obtener solo el titulo h1
let elh1 = document.querySelector('h1');
console.log(elh1);

// CONTENIDO
// Obtener los elementos de la clase "contenido"
let contenido = document.querySelector('.contenido');
console.log(contenido);

// Obtener solo el subtitulo h5
let elh5 = document.querySelector('.contenido>h5');
console.log(elh5);

// Obtener todos los elementos de la clase "contenido" que son hijos directos de div
let todaLista = document.querySelector('.contenido>ul');
console.log(todaLista);

// Obtener el primer elemento de la lista y solo ese
let unElemento = document.querySelector('.contenido>ul>li');
console.log(unElemento);

// Obtener todos los elementos de la lista. En este caso 3
let todosElementos = document.querySelectorAll('.contenido>ul>li');
console.log(todosElementos);

// Recorrer todos los elementos de la lista - Otra manera de hacerlo. Recorriendo uno por uno
for (const elemento of todosElementos) {
  console.log(elemento);
}

// SECCION
// Obtener todos los elementos de la seccion
let seccion = document.querySelector('section');
console.log(seccion);

// ARTICULOS
// Obtener todos los elementos de un solo articulo
let articulo = document.querySelector('section>article');
console.log(articulo);

// Obtener todos los elementos de cada articulo
let articulos = document.querySelectorAll('section>article');
console.log(articulos);

// Obtener el texto de un solo h2 (un solo articulo)
let titulo2 = document.querySelector('section>article>h2');
console.log(titulo2);

// Obtener el texto de un solo h2 de todos los articulos
let titulos2 = document.querySelectorAll('section>article>h2');
console.log(titulos2);

for (const elemTitulos2 of titulos2) {
  console.log(elemTitulos2);
}

// Obtener el parrafo de un solo articulo
let parrafo = document.querySelector('section>article>p');
console.log(parrafo);

// Obtener todos los parrafos de todos los articulos
let parrafos = document.querySelectorAll('section>article>p');
console.log(parrafos);

for (const parrafo of parrafos) {
  console.log(parrafo);
}

// CLASE ANIMADO
// Obtener el elemento que tiene la clase animado
let animados = document.querySelector('.animado');
console.log(animados);

// Obtener el h2 de la clase animado
let h2Animado = document.querySelector('.animado>h2');
console.log(h2Animado);

// Obtener el p de la clase animado
let pAnimado = document.querySelector('.animado>p');
console.log(pAnimado);

// CLASE DIFERENTE
// Obtener el elemento que tiene la clase diferente
let diferente = document.querySelector('.diferente');
console.log(diferente);

// Obtener el h2 de la clase diferente
let h2Diferente = document.querySelector('.diferente>h2');
console.log(h2Diferente);

// Obtener el p de la clase diferente
let pDiferente = document.querySelector('.diferente>p');
console.log(pDiferente);