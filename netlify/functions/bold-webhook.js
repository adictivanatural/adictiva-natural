// Aviso automático de Bold (webhook): Bold llama a esta función cuando
// una venta se aprueba o se rechaza. Se comprueba la firma con tu llave
// secreta y se avisa a tu hoja de Google para marcar el pedido como pagado,
// aunque la clienta no vuelva a la tienda.
const crypto = require("crypto");
const TIENDA = require("../../productos.js");

const firmaValida = (raw, firma, llave) => {
  if (!firma) return false;
  const calc = crypto.createHmac("sha256", llave)
    .update(Buffer.from(raw, "utf8").toString("base64"))
    .digest("hex");
  return calc.length === firma.length &&
    crypto.timingSafeEqual(Buffer.from(calc), Buffer.from(firma));
};

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return { statusCode: 405, body: "" };

  const raw = event.isBase64Encoded
    ? Buffer.from(event.body || "", "base64").toString("utf8")
    : (event.body || "");
  const firma = event.headers["x-bold-signature"] || event.headers["X-Bold-Signature"] || "";
  if (!firmaValida(raw, firma, process.env.BOLD_SECRET_KEY || "")) {
    return { statusCode: 401, body: "firma inválida" };
  }

  let ev;
  try { ev = JSON.parse(raw); } catch { return { statusCode: 200, body: "ok" }; }

  const orden = ev && ev.data && ev.data.metadata && ev.data.metadata.reference;
  const estados = { SALE_APPROVED: "aprobado", SALE_REJECTED: "rechazado" };
  const estado = estados[ev && ev.type];

  if (orden && estado && TIENDA.config.pedidosUrl) {
    // Bold pide respuesta en menos de 2 segundos: se espera máximo 1,5 s
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 1500);
    try {
      await fetch(TIENDA.config.pedidosUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          accion: "pago", orden: String(orden), estado, fuente: "webhook",
          metodo: ev.data.payment_method || "", transaccion: ev.subject || ""
        }),
        signal: ctrl.signal
      });
    } catch (e) {
      clearTimeout(t);
      // Si no se alcanzó a enviar, se responde error para que Bold reintente más tarde
      if (e.name !== "AbortError") return { statusCode: 502, body: "reintentar" };
    }
    clearTimeout(t);
  }
  return { statusCode: 200, body: "ok" };
};
