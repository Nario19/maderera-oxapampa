import {
  Copy,
  Check,
  Pencil,
  Trash2,
  CirclePlus,
  ClipboardList,
} from "lucide-react";
import { useState, useRef } from "react";
import { productos } from "@/data/productos";

export type Partida = {
  producto: number;
  cantidad: number;
  unidad: string;
  notas: string;
  ayuda: boolean;
};
type Props = {
  ejemplo: string;
  producto: number;
  pedido: Partida[];
  actualizar: (lista: Partida[]) => void;
  cerrar: () => void;
};
function describir(p: Partida) {
  return [
    productos[p.producto].nombre + " · " + p.cantidad + " " + p.unidad,
    p.notas,
    p.ayuda ? "Necesito asesoría." : "",
  ]
    .filter(Boolean)
    .join("\n");
}
export default function Cotizador({
  ejemplo,
  producto,
  pedido,
  actualizar,
  cerrar,
}: Props) {
  const [indice, editar] = useState<number | null>(
    producto < 0 ? null : pedido.length,
  );
  const [estado, avisar] = useState("Copiar mensaje");
  const texto = useRef<HTMLTextAreaElement>(null);
  const mensaje = [
    "Hola, Maderera Oxapampa. Quisiera cotizar:",
    ...pedido.map(describir),
    "¿Cuál es el precio y el plazo de entrega?",
  ].join("\n\n");
  async function copiar() {
    try {
      await navigator.clipboard.writeText(mensaje);
      avisar("Mensaje copiado");
    } catch {
      texto.current?.select();
      avisar("Copia el texto seleccionado");
    }
  }
  if (indice !== null) {
    const previo = pedido[indice];
    const id = previo?.producto ?? producto;
    const { nombre, detalle } = productos[id];
    const unidades = id === 0 || id === 2 ? ["unid.", "m", "m²"] : ["unid."];
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const datos = new FormData(e.currentTarget);
          const lista = [...pedido];
          lista[indice] = {
            producto: id,
            cantidad: Number(datos.get("cantidad")),
            unidad: String(datos.get("unidad")),
            notas: String(datos.get("notas")).trim(),
            ayuda: datos.has("ayuda"),
          };
          actualizar(lista);
          editar(null);
          avisar("Copiar mensaje");
        }}
      >
        <h2>{nombre}</h2>
        <div className="medidas">
          <label>
            Cantidad
            <input
              name="cantidad"
              type="number"
              min="1"
              required
              defaultValue={previo?.cantidad ?? 1}
            />
          </label>
          <label>
            Unidad
            <select name="unidad" defaultValue={previo?.unidad}>
              {unidades.map((u) => (
                <option key={u}>{u}</option>
              ))}
            </select>
          </label>
        </div>
        <label>
          {detalle} (opcional)
          <textarea
            name="notas"
            rows={3}
            defaultValue={previo?.notas ?? ejemplo}
          />
        </label>
        <label>
          <input
            type="checkbox"
            name="ayuda"
            defaultChecked={previo?.ayuda}
            style={{ width: "auto" }}
          />{" "}
          Necesito asesoría
        </label>
        <button className="cta">
          <ClipboardList size={19} aria-hidden />
          {previo ? "Guardar cambios" : "Revisar solicitud"}
        </button>
        {pedido.length > 0 && (
          <button type="button" id="back" onClick={() => editar(null)}>
            Volver al resumen
          </button>
        )}
      </form>
    );
  }
  return (
    <>
      <h2>Tu solicitud</h2>
      {pedido.map((p, i) => (
        <div className="partida" key={i}>
          <p>{describir(p)}</p>
          <div className="line">
            <button onClick={() => editar(i)}>
              <Pencil size={16} aria-hidden />
              Editar
            </button>
            <button
              onClick={() => {
                actualizar(pedido.filter((_, j) => j !== i));
                avisar("Copiar mensaje");
                if (pedido.length === 1) cerrar();
              }}
            >
              <Trash2 size={16} aria-hidden /> Quitar
            </button>
          </div>
        </div>
      ))}
      <button id="back" onClick={cerrar}>
        <CirclePlus size={18} aria-hidden /> Agregar otro producto
      </button>
      <textarea
        id="summary"
        ref={texto}
        aria-label="Mensaje"
        readOnly
        value={mensaje}
      />
      <p>Copia el mensaje para WhatsApp. No se enviará automáticamente.</p>
      <button className="cta" onClick={copiar} aria-live="polite">
        {estado === "Mensaje copiado" ? (
          <Check aria-hidden size={18} />
        ) : (
          <Copy aria-hidden size={18} />
        )}
        {estado}
      </button>
    </>
  );
}
