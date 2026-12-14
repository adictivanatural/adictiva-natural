/* =========================================================
   ADICTIVA NATURAL — DATOS DE LA TIENDA
   Este es el ÚNICO archivo que necesitas editar para cambiar
   productos, precios, WhatsApp o costo de envío.
   ========================================================= */
const TIENDA = {
  config: {
    whatsapp: "573132754365",      // tu número con 57 adelante, sin espacios ni +
    instagram: "https://instagram.com/adictivanatural",
    envio: 0,                      // costo del domicilio en pesos (0 = se acuerda por WhatsApp)
    envioGratisDesde: 0,           // compras desde este valor no pagan envío (0 = no aplica)
    // Cargo por pago en línea (comisión de Bold). Solo se suma si la clienta elige pagar con Bold.
    // Para no cobrarlo, pon 0 en los dos.
    recargoPorcentaje: 3.29,
    recargoFijo: 900,
  },

  /* PRODUCTOS
     id: palabra única sin espacios (no la cambies después de publicar)
     categoria: "capilar", "facial" o "corporal"
     precio: en pesos, sin puntos (ej. 35000). 0 = "Precio por confirmar"
     foto: ruta de la imagen dentro de la carpeta img, o "" si aún no la tienes
     opciones: (opcional) lista de colores o fragancias para que la clienta elija */
  productos: [
    { id:"kit-galleta", nombre:"Kit Galleta", categoria:"corporal", precio:97000,
      foto:"kit-galleta.jpg",
      desc:"Glow Mist (splash corporal), Piel de Seda (crema corporal, no comedogénica) y Bloom Wash (gel de ducha con aloe vera y manteca de karité)." },
    { id:"kit-sandia", nombre:"Kit Sandía", categoria:"corporal", precio:97000,
      foto:"kit-sandia.jpg",
      desc:"Glow Mist (splash corporal), Piel de Seda (crema corporal, no comedogénica) y Bloom Wash (gel de ducha con aloe vera y manteca de karité)." },
    { id:"kit-crece-pelo", nombre:"Kit Crece Pelo", categoria:"capilar", precio:54000,
      foto:"kit-crece-pelo.jpg",
      desc:"Shampoo y mascarilla de cebolla morada y biotina, 500 ml c/u. Libre de sal. Crecimiento, fortalecimiento e hidratación." },
    { id:"kit-keratina-biotina", nombre:"Kit Keratina y Biotina", categoria:"capilar", precio:54000,
      foto:"kit-keratina-biotina.jpg",
      desc:"Shampoo antioxidante y mascarilla capilar, 500 ml c/u. Libre de sal, parabenos y formol. Elimina el frizz, hidrata y protege." },
    { id:"kit-hierbas-amazonas", nombre:"Kit Hierbas del Amazonas", categoria:"capilar", precio:54000,
      foto:"kit-hierbas-amazonas.jpg",
      desc:"Shampoo y mascarilla, 500 ml c/u. Libre de sal y parabenos. Controla la grasa, repara, aporta brillo y evita las horquillas." },
    { id:"tonico-crecimiento", nombre:"Tónico Extra Crecimiento Capilar", categoria:"capilar", precio:28000,
      foto:"tonico-crecimiento.jpg",
      desc:"120 ml. Estimula el crecimiento, mantiene el color natural y previene canas. Para todo tipo de cabello." },
    { id:"serum-cejas-pestanas", nombre:"Sérum Cejas y Pestañas", categoria:"facial", precio:25000,
      foto:"serum-cejas-pestanas.jpg",
      desc:"25 ml. Sérum extracrecimiento para pestañas y cejas, con cepillo aplicador." },
    { id:"termoprotector-3en1", nombre:"Termoprotector Capilar 3 en 1", categoria:"capilar", precio:30000,
      foto:"termoprotector.jpg",
      desc:"200 ml. Crema para peinar, termoprotector y mascarilla en uno. Cabello suave, hidratado, protegido y con olor delicioso." },
    { id:"cacao-velvet", nombre:"Cacao Velvet", categoria:"capilar", precio:32000,
      foto:"cacao-velvet.jpg",
      desc:"Loción antifrizz con olor a chocolate. Elimina el frizz, brinda brillo espejo y suaviza el cabello." },
    { id:"perfume-capilar-amira", nombre:"Perfume Capilar Amira", categoria:"capilar", precio:32000,
      foto:"perfume-capilar.jpg", opciones:["Dulce","Floral"],
      desc:"120 ml. Perfume para el cabello que dura alrededor de 6 horas y elimina el frizz. Elige tu fragancia." },
    { id:"elixir-reparador", nombre:"Elixir Reparador Capilar", categoria:"capilar", precio:25000,
      foto:"elixir-reparador.jpg",
      desc:"25 ml. Aceite capilar para el cuidado de las puntas: hidrata, suaviza, controla el frizz y da termoprotección." },
    { id:"bloqueador-solar", nombre:"Bloqueador Solar Vegano", categoria:"facial", precio:33000,
      foto:"bloqueador-solar.jpg",
      desc:"120 g. SPF 50, protege de los rayos UV y UVB. Con aloe vera, aceite de pepita de uva, aceite de zanahoria y vitamina E." },
    { id:"tinta-labios", nombre:"Tinta de Labios 2 en 1", categoria:"facial", precio:18000,
      foto:"tinta-labios.jpg", opciones:["Café","Rojo","Uva"],
      desc:"15 ml. Hidrata, no se transfiere y dura 12 horas en los labios. Elige tu color." },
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
