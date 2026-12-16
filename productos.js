/* =========================================================
   ADICTIVA NATURAL — DATOS DE LA TIENDA
   Este es el ÚNICO archivo que necesitas editar para cambiar
   productos, precios, WhatsApp o costo de envío.
   ========================================================= */
const TIENDA = {
  config: {
    whatsapp: "573132754365",      // tu número con 57 adelante, sin espacios ni +
    instagram: "https://instagram.com/adictivanatural",
    // Enlace de tu Google Apps Script: registra cada pedido en tu Gmail, Calendar y Sheets.
    // Si está vacío, los pedidos se envían por WhatsApp como antes.
    pedidosUrl: "https://script.google.com/macros/s/AKfycbwy4n8J3ViK1RwpO8t4I37jzMonj3Xbh1ukqImqnL5QaL7udaaYyNCnBHlQ3X_Cn7B3jw/exec",
    envio: 0,                      // costo del domicilio en pesos (0 = se acuerda por WhatsApp)
    envioGratisDesde: 0,           // compras desde este valor no pagan envío (0 = no aplica)
    // Cargo por pago en línea (comisión de Bold). Solo se suma si la clienta elige pagar con Bold.
    // Para no cobrarlo, pon 0 en los dos.
    recargoPorcentaje: 0,
    recargoFijo: 0,
  },

  /* PRODUCTOS
     id: palabra única sin espacios (no la cambies después de publicar)
     categoria: "capilar", "facial", "corporal" o "accesorios"
     precio: en pesos, sin puntos (ej. 35000). 0 = "Precio por confirmar"
     foto: ruta de la imagen dentro de la carpeta img, o "" si aún no la tienes
     opciones: (opcional) lista de colores o fragancias para que la clienta elija
     specs: (opcional) lista de especificaciones que salen en la ficha del producto
     uso: (opcional) modo de uso que sale en la ficha del producto */
  productos: [
    { id:"kit-galleta", nombre:"Kit Galleta", categoria:"corporal", precio:101500,
      foto:"kit-galleta.jpg",
      desc:"Glow Mist (splash corporal), Piel de Seda (crema corporal, no comedogénica) y Bloom Wash (gel de ducha con aloe vera y manteca de karité).",
      specs:["Aroma: galleta", "Incluye: Glow Mist (splash corporal), Piel de Seda (crema corporal, 200 ml) y Bloom Wash (gel de ducha, 400 ml)", "Bloom Wash con aloe vera y manteca de karité", "Piel de Seda no comedogénica"],
      uso:"Aplica el gel de ducha (Bloom Wash) por todo el cuerpo. Al salir de la ducha aplica la crema corporal (Piel de Seda) y después el splash (Glow Mist)." },
    { id:"kit-sandia", nombre:"Kit Sandía", categoria:"corporal", precio:101500,
      foto:"kit-sandia.jpg",
      desc:"Glow Mist (splash corporal), Piel de Seda (crema corporal, no comedogénica) y Bloom Wash (gel de ducha con aloe vera y manteca de karité).",
      specs:["Aroma: sandía", "Incluye: Glow Mist (splash corporal), Piel de Seda (crema corporal, 200 ml) y Bloom Wash (gel de ducha, 400 ml)", "Bloom Wash con aloe vera y manteca de karité", "Piel de Seda no comedogénica"],
      uso:"Aplica el gel de ducha (Bloom Wash) por todo el cuerpo. Al salir de la ducha aplica la crema corporal (Piel de Seda) y después el splash (Glow Mist)." },
    { id:"kit-crece-pelo", nombre:"Kit Crece Pelo", categoria:"capilar", precio:57000,
      foto:"kit-crece-pelo.jpg",
      desc:"Shampoo y mascarilla de cebolla morada y biotina, 500 ml c/u. Libre de sal. Crecimiento, fortalecimiento e hidratación.",
      specs:["Incluye: shampoo y mascarilla, 500 ml c/u", "Con cebolla morada y biotina", "Libre de sal", "Para crecimiento, fortalecimiento e hidratación"],
      uso:"Aplica el shampoo únicamente en la raíz y masajea; haz doble lavado. Luego aplica la mascarilla de medios a puntas y déjala actuar 10 minutos." },
    { id:"kit-keratina-biotina", nombre:"Kit Keratina y Biotina", categoria:"capilar", precio:57000,
      foto:"kit-keratina-biotina.jpg",
      desc:"Shampoo antioxidante y mascarilla capilar, 500 ml c/u. Libre de sal, parabenos y formol. Elimina el frizz, hidrata y protege.",
      specs:["Incluye: shampoo antioxidante y mascarilla capilar, 500 ml c/u", "Con keratina y biotina", "Libre de sal, parabenos y formol", "Elimina el frizz, hidrata y protege"],
      uso:"Aplica el shampoo únicamente en la raíz y masajea; haz doble lavado. Luego aplica la mascarilla de medios a puntas y déjala actuar 10 minutos." },
    { id:"kit-hierbas-amazonas", nombre:"Kit Hierbas del Amazonas", categoria:"capilar", precio:57000,
      foto:"kit-hierbas-amazonas.jpg",
      desc:"Shampoo y mascarilla, 500 ml c/u. Libre de sal y parabenos. Controla la grasa, repara, aporta brillo y evita las horquillas.",
      specs:["Incluye: shampoo y mascarilla, 500 ml c/u", "Con hierbas del Amazonas", "Libre de sal y parabenos", "Controla la grasa, repara, aporta brillo y evita las horquillas"],
      uso:"Aplica el shampoo únicamente en la raíz y masajea; haz doble lavado. Luego aplica la mascarilla de medios a puntas y déjala actuar 10 minutos." },
    { id:"tonico-crecimiento", nombre:"Tónico Extra Crecimiento Capilar", categoria:"capilar", precio:30000,
      foto:"tonico-crecimiento.jpg",
      desc:"120 ml. Estimula el crecimiento, mantiene el color natural y previene canas. Para todo tipo de cabello.",
      specs:["Contenido: 120 ml", "Presentación en spray", "Para todo tipo de cabello"] },
    { id:"serum-cejas-pestanas", nombre:"Sérum Cejas y Pestañas", categoria:"facial", precio:27000,
      foto:"serum-cejas-pestanas.jpg",
      desc:"25 ml. Sérum extracrecimiento para pestañas y cejas, con cepillo aplicador.",
      specs:["Contenido: 25 ml", "Con cepillo aplicador", "Para pestañas y cejas"] },
    { id:"termoprotector-3en1", nombre:"Termoprotector Capilar 3 en 1", categoria:"capilar", precio:32000,
      foto:"termoprotector.jpg",
      desc:"200 ml. Crema para peinar, termoprotector y mascarilla en uno. Cabello suave, hidratado, protegido y con olor delicioso.",
      specs:["Contenido: 200 ml", "3 en 1: crema para peinar, termoprotector y mascarilla", "Con keratina y biotina", "Presentación en spray"],
      uso:"Aplica con el cabello húmedo, de medios a puntas. No es necesario retirar." },
    { id:"cacao-velvet", nombre:"Cacao Velvet", categoria:"capilar", precio:34500,
      foto:"cacao-velvet.jpg",
      desc:"Loción antifrizz con olor a chocolate. Elimina el frizz, brinda brillo espejo y suaviza el cabello.",
      specs:["Loción antifrizz", "Aroma: chocolate", "Brillo espejo y suavidad"] },
    { id:"perfume-capilar-amira", nombre:"Perfume Capilar Amira", categoria:"capilar", precio:34500,
      foto:"perfume-capilar.jpg", opciones:["Dulce","Floral"],
      desc:"120 ml. Perfume para el cabello que dura alrededor de 6 horas y elimina el frizz. Elige tu fragancia.",
      specs:["Contenido: 120 ml", "Fragancias: dulce o floral", "Duración aproximada: 6 horas", "Elimina el frizz", "Hecho con extractos naturales, libre de parabenos"],
      uso:"Aplica con el cabello húmedo o seco, a unos 5 cm de distancia. Cepilla para distribuir el producto." },
    { id:"elixir-reparador", nombre:"Elixir Reparador Capilar", categoria:"capilar", precio:27000,
      foto:"elixir-reparador.jpg",
      desc:"25 ml. Aceite capilar para el cuidado de las puntas: hidrata, suaviza, controla el frizz y da termoprotección.",
      specs:["Contenido: 25 ml", "Presentación con gotero", "Control del frizz y termoprotección", "Para el cuidado de las puntas"] },
    { id:"bloqueador-solar", nombre:"Bloqueador Solar Vegano", categoria:"facial", precio:35500,
      foto:"bloqueador-solar.jpg",
      desc:"120 g. SPF 50, protege de los rayos UV y UVB. Con aloe vera, aceite de pepita de uva, aceite de zanahoria y vitamina E.",
      specs:["Contenido: 120 g", "SPF 50, protege de los rayos UV y UVB", "Vegano", "Con aloe vera, aceite de pepita de uva, aceite de zanahoria y vitamina E"] },
    { id:"tinta-labios", nombre:"Tinta de Labios 2 en 1", categoria:"facial", precio:20000,
      foto:"tinta-labios.jpg", opciones:["Café","Rojo","Uva"],
      desc:"15 ml. Hidrata, no se transfiere y dura 12 horas en los labios. Elige tu color.",
      specs:["Contenido: 15 ml", "Colores: café, rojo y uva", "Duración: hasta 12 horas", "Hidrata y no se transfiere"],
      uso:"Aplica sobre los labios limpios. Entre más capas apliques, más intensidad." },
    { id:"toalla-microfibra", nombre:"Toalla de Microfibra para el Cabello", categoria:"accesorios", precio:15500,
      foto:"toalla-microfibra.jpg",
      desc:"Turbante de microfibra suave que absorbe el agua y te ayuda a secar el cabello sin frotarlo.",
      specs:["Color: lila","Con botón para ajustarla"],
      uso:"Después del baño, pon la toalla sobre tu cabello, enróllala y ajústala con el botón." },
    { id:"cepillo-masajeador", nombre:"Cepillo Masajeador Capilar", categoria:"accesorios", precio:13000,
      foto:"cepillo-masajeador.jpg", opciones:["Verde agua","Rosado pastel"],
      desc:"Cepillo con puntas de silicona suaves para masajear el cuero cabelludo al lavar tu cabello o aplicar tu tónico. Elige tu color.",
      specs:["Colores: verde agua o rosado pastel","Puntas de silicona"],
      uso:"Úsalo con el shampoo o el tónico, haciendo movimientos circulares suaves sobre el cuero cabelludo." },
    { id:"gorro-satin", nombre:"Gorro de Satín", categoria:"accesorios", precio:15000,
      foto:"gorro-satin.jpg",
      desc:"Gorro de satín para proteger tu cabello mientras duermes y mantener tu peinado.",
      specs:["Color: lila","Satín con borde elástico"],
      uso:"Póntelo antes de dormir, cubriendo todo el cabello." },
    { id:"caimanes-flor", nombre:"Caimán Flor", categoria:"accesorios", precio:5000,
      foto:"caimanes-flor.jpg",
      desc:"Pinza para el cabello en forma de flor. Colores surtidos: te enviamos el color al azar. La foto es de referencia. Precio por unidad.",
      specs:["Colores surtidos (se envían al azar)","Foto de referencia","Precio por unidad"] },
  ],
};

/* Calcula el cargo por pago en línea para que, después de la comisión de Bold,
   te quede el valor completo de la venta. Se redondea hacia arriba a la centena. */
TIENDA.recargo = (base) => {
  const { recargoPorcentaje: pct = 0, recargoFijo: fijo = 0 } = TIENDA.config;
  if (!base || (!pct && !fijo)) return 0;
  const bruto = (base + fijo) / (1 - pct / 100);
  return Math.ceil((bruto - base) / 100) * 100;
};

if (typeof module !== "undefined") module.exports = TIENDA;
