const imagenes = [
  "/imágenes/stage1.jpg",
  "/imágenes/stage2.jpg",
  "/imágenes/stage3.jpg",
  "/imágenes/stage4.jpg",
  "/imágenes/stage5.jpg",
  "/imágenes/stage6.jpg",
];

let indice = 0;

const imgElement = document.getElementById("carrete-img");
const prevButton = document.getElementById("btn-prev");
const nextButton = document.getElementById("btn-next");

nextButton.addEventListener("click", function () {
  indice = indice + 1;

  if (indice >= imagenes.length) {
    indice = 0;
  }

  imgElement.src = imagenes[indice];
});

prevButton.addEventListener("click", function () {
  indice = indice - 1;

  if (indice < 0) {
    indice = imagenes.length - 1;
  }

  imgElement.src = imagenes[indice];
});
