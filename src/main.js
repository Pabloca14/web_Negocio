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

/*----------------------------------- Formulario de WhatsApp ---------------------------*/

const form = document.getElementById('whatsapp-form');

if (form) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const fecha = document.getElementById('fecha').value;
    const lugar = document.getElementById('lugar').value.trim();
    const tipo = document.getElementById('tipo').value.trim();
    const descripcion = document.getElementById('descripcion').value.trim();

    const telefono = '34671853637';

    const mensaje =
      `Hola, me gustaría solicitar información / presupuesto:\n\n` +
      `Fecha del evento: ${fecha}\n` +
      `Lugar del evento: ${lugar}\n` +
      `Tipo de evento: ${tipo}\n` +
      `Descripción rápida del trabajo: ${descripcion}`;

    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;

    window.open(url, '_blank');
  });
}
