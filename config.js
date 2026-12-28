// Datos de venta en un solo lugar: si cambia el precio o un link, se cambia acá
// y se actualiza toda la página (botones, textos y la página de términos).
window.CONFIG = {
  /** Publicación de Mercado Libre. Mientras esté vacío, el botón de comprar lleva a la sección de precio. */
  URL_COMPRA: 'https://articulo.mercadolibre.com.ar/MLA-2332777937-libreta-sanitaria-mascotas-vacunas-software-para-pc-windows-_JM',

  /**
   * Instalador. Apunta siempre a la última versión del repo público
   * Laura-M-stack/libreta-de-mascotas-descargas: el archivo del release se tiene que
   * llamar exactamente Libreta-de-Mascotas-setup.exe.
   */
  URL_DESCARGA: 'https://github.com/Laura-M-stack/libreta-de-mascotas-descargas/releases/latest/download/Libreta-de-Mascotas-setup.exe',

  /** Tiene que coincidir con la publicación de Mercado Libre. */
  PRECIO: '$14.900',

  DIAS_PRUEBA: 14,

  /** Si queda vacío, la página no muestra mail y el contacto es solo por el chat de Mercado Libre. */
  /** Asunto con el que se abre el mail desde la página. */
  ASUNTO_MAIL: 'Consulta sobre Libreta de Mascotas',

  EMAIL_SOPORTE: 'lauraymh000@gmail.com',
}
