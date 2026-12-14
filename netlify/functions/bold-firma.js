// Función gratuita de Netlify: calcula el total del pedido con los precios
// de productos.js (así nadie puede cambiar el precio desde el navegador)
// y genera la firma de integridad que exige Bold, usando tu llave secreta.
const crypto = require("crypto");
const TIENDA = require("../../productos.js");

const json = (status, data) => ({
  statusCode: status,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data),
});

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return json(405, { error: "Método no permitido" });

  const API_KEY = process.env.BOLD_API_KEY;
  const SECRET = process.env.BOLD_SECRET_KEY;
  if (!API_KEY || !SECRET) return json(500, { error: "Faltan las llaves de Bold en Netlify" });

  let items;
  try { items = JSON.parse(event.body || "{}").items; } catch { return json(400, { error: "Pedido inválido" }); }
  if (!Array.isArray(items) || !items.length) return json(400, { error: "El carrito está vacío" });

  let subtotal = 0;
  const lineas = [];
  for (const it of items) {
    const p = TIENDA.productos.find((x) => x.id === it.id);
    const cant = Math.min(50, Math.max(1, parseInt(it.cantidad, 10) || 0));
    if (!p || !p.precio) return json(400, { error: "Hay un producto sin precio en el carrito" });
    if (p.opciones && !p.opciones.includes(it.opcion)) return json(400, { error: "Opción no válida" });
    subtotal += p.precio * cant;
    lineas.push(`${cant}x ${p.nombre}${it.opcion ? " " + it.opcion : ""}`);
  }

  const { envio = 0, envioGratisDesde = 0 } = TIENDA.config;
  const costoEnvio = envioGratisDesde && subtotal >= envioGratisDesde ? 0 : envio;
  const base = subtotal + costoEnvio;
  const total = base + TIENDA.recargo(base);

  const orderId = "AN-" + Date.now() + "-" + crypto.randomBytes(3).toString("hex");
  const currency = "COP";
  const signature = crypto.createHash("sha256")
    .update(`${orderId}${total}${currency}${SECRET}`)
    .digest("hex");

  return json(200, {
    orderId, currency, amount: String(total), signature, apiKey: API_KEY,
    description: ("Adictiva Natural: " + lineas.join(", ")).slice(0, 100),
  });
};
