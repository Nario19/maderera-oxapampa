"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { productos } from "@/data/productos";
import Cotizador, { type Partida } from "@/components/Cotizador";

export default function Inicio() {
  const [activo, seleccionar] = useState(0);
  const [elegido, elegir] = useState(0);
  const [pedido, actualizar] = useState<Partida[]>([]);
  const [sesion, iniciar] = useState(0);
  const [info, mostrarInfo] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  function abrir(i = activo, nosotros = false) {
    if (i >= 0) seleccionar(i);
    elegir(i);
    iniciar((n) => n + 1);
    mostrarInfo(nosotros);
    modal.current?.showModal();
  }
  function opciones(escena: boolean) {
    return productos.map(({ nombre, x, y }, i) => (
      <button
        key={nombre}
        data-i={i}
        className={(escena ? "dot" : "row") + (activo === i ? " active" : "")}
        style={escena ? { left: x + "%", top: y + "%" } : undefined}
        onMouseEnter={() => seleccionar(i)}
        onFocus={() => seleccionar(i)}
        onClick={() => abrir(i)}
        aria-label={"Cotizar " + nombre}
      >
        {escena ? (
          <>
            +
            <span>
              {
                [
                  "Maderas",
                  "Puertas",
                  "Machihembrados",
                  "Mobiliario",
                  "A medida",
                ][i]
              }
            </span>
          </>
        ) : (
          <>
            <small>0{i + 1}</small>
            {nombre}
            <b>↗</b>
          </>
        )}
      </button>
    ));
  }
  return (
    <>
      <header>
        <div className="brand">
          <svg
            width="44"
            height="48"
            viewBox="0 0 44 48"
            fill="none"
            stroke="#edcd99"
            strokeWidth="2"
          >
            <path d="M2 24 22 4l20 20M4 29 22 11l18 18M8 26v16h28V26M17 42V29h10v13M8 30h9m10 0h9M8 35h9m10 0h9" />
          </svg>
          <div>
            <small>Maderera</small>Oxapampa
          </div>
        </div>
        <nav>
          <button
            onClick={() =>
              document.querySelector<HTMLButtonElement>(".row.active")?.focus()
            }
          >
            Productos
          </button>
          <button onClick={() => abrir(activo, true)}>Nosotros</button>
          <button
            className="pill"
            onClick={() => abrir(pedido.length ? -1 : activo)}
          >
            {pedido.length ? "Solicitud (" + pedido.length + ")" : "Cotizar ↗"}
          </button>
        </nav>
      </header>
      <main>
        <div className="scene">
          <Image
            src="/images/taller.webp"
            width={1536}
            height={1024}
            preload
            unoptimized
            alt="Escena conceptual del taller de madera"
            style={{
              transform: "scale(1.035)",
              transformOrigin:
                productos[activo].x + "% " + productos[activo].y + "%",
            }}
          />
          {opciones(true)}
        </div>
        <section>
          <div className="label">Huancayo · Desde 1992</div>
          <h1>
            Madera para
            <br />
            <em>tu proyecto.</em>
          </h1>
          <p>
            Elige un producto en la imagen o en la lista para solicitar tu
            cotización.
          </p>
          <div id="list">{opciones(false)}</div>
          <button className="cta" onClick={() => abrir()}>
            {
              [
                "Cotizar madera",
                "Cotizar puertas",
                "Solicitar cotización",
                "Cotizar mobiliario",
                "Cotizar mi proyecto",
              ][activo]
            }{" "}
            <span>↗</span>
          </button>
        </section>
      </main>
      <footer>
        <span>El Tambo · Huancayo, Perú</span>
        <button onClick={() => abrir(activo, true)}>Contacto ↗</button>
      </footer>
      <dialog ref={modal} aria-label={info ? "Nosotros" : "Cotización"}>
        <div className="line">
          <span className="label">Maderera Oxapampa</span>
          <button
            id="close"
            aria-label="Cerrar"
            onClick={() => modal.current?.close()}
          >
            ×
          </button>
        </div>
        {info ? (
          <>
            <h2>Desde 1992</h2>
            <p>
              Producimos y comercializamos maderas naturales y procesadas para
              construcción, carpintería y mobiliario.
            </p>
            <p>
              Prolongación Junín, Mz. D, lote 11
              <br />
              Parque Industrial, El Tambo, Huancayo
              <br />
              (064) 251825
            </p>
            <p>Datos sujetos a confirmación. Imagen conceptual del taller.</p>
            <button className="cta" onClick={() => mostrarInfo(false)}>
              Solicitar cotización ↗
            </button>
          </>
        ) : null}
        <div hidden={info}>
          <Cotizador
            key={sesion}
            producto={elegido}
            pedido={pedido}
            actualizar={actualizar}
            cerrar={() => modal.current?.close()}
          />
        </div>
      </dialog>
    </>
  );
}
