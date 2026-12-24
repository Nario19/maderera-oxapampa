import { useState, useRef } from "react";
import { productos } from "@/data/productos";

export default function Cotizador({ producto }: { producto: number }) {
  const [mensaje, guardar] = useState("");
  const [estado, avisar] = useState("Copiar mensaje");
  const texto = useRef<HTMLTextAreaElement>(null);
  const { nombre, detalle } = productos[producto];
  function revisar(datos: FormData) {
    guardar(
      [
        "Hola, Maderera Oxapampa. Quisiera cotizar:",
        nombre,
        "Cantidad: " + datos.get("cantidad"),
        String(datos.get("notas")).trim(),
        datos.has("ayuda") ? "Necesito asesoría." : "",
        "¿Cuál es el precio y el plazo de entrega?",
      ]
        .filter(Boolean)
        .join("\n"),
    );
    avisar("Copiar mensaje");
  }
  async function copiar() {
    try {
      await navigator.clipboard.writeText(mensaje);
      avisar("Mensaje copiado ✓");
    } catch {
      texto.current?.select();
      avisar("Copia el texto seleccionado");
    }
  }
  return (
    <>
      <form
        hidden={!!mensaje}
        onSubmit={(e) => {
          e.preventDefault();
          revisar(new FormData(e.currentTarget));
        }}
      >
        <h2>{nombre}</h2>
        <label>
          Cantidad
          <input
            name="cantidad"
            type="number"
            min="1"
            required
            defaultValue={1}
          />
        </label>
        <label>
          {detalle} (opcional)
          <textarea name="notas" rows={3} />
        </label>
        <label>
          <input type="checkbox" name="ayuda" style={{ width: "auto" }} />{" "}
          Necesito asesoría
        </label>
        <button className="cta">Revisar solicitud →</button>
      </form>
      {mensaje && (
        <>
          <h2>Tu solicitud</h2>
          <textarea
            id="summary"
            ref={texto}
            aria-label="Mensaje"
            readOnly
            value={mensaje}
          />
          <p>Copia el mensaje para WhatsApp. No se enviará automáticamente.</p>
          <button id="back" onClick={() => guardar("")}>
            ← Editar datos
          </button>
          <button className="cta" onClick={copiar} aria-live="polite">
            {estado}
          </button>
        </>
      )}
    </>
  );
}
