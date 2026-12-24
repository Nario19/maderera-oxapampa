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
  const [ejemplo, usarEjemplo] = useState("");
  const modal = useRef<HTMLDialogElement>(null);
  function abrir(i = activo, referencia = "") {
    if (i >= 0) seleccionar(i);
    elegir(i);
    iniciar((n) => n + 1);
    usarEjemplo(referencia);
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
      <div className="portada" id="inicio">
        <header>
          <a href="#inicio" className="brand">
            Maderera <strong>Oxapampa</strong>
          </a>
          <nav>
            <a href="#productos">Productos</a>
            <a href="#nosotros">Nosotros</a>
            <a href="#contacto">Contacto</a>
            <button
              className="cotizar"
              onClick={() => abrir(pedido.length ? -1 : activo)}
            >
              {pedido.length ? "Solicitud (" + pedido.length + ")" : "Cotizar"}
            </button>
          </nav>
        </header>
        <main>
          <div className="scene">
            <div className="foto">
              <Image
                src="/images/taller-panoramico.webp"
                width={1774}
                height={887}
                preload
                unoptimized
                alt="Escena conceptual del taller de madera"
              />
              {opciones(true)}
            </div>
          </div>
          <section>
            <div className="label">Huancayo · Desde 1992</div>
            <h1>
              Madera para
              <br />
              <em>tu proyecto.</em>
            </h1>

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
          <div id="list">{opciones(false)}</div>
        </main>
      </div>
      <section id="productos" className="catalogo">
        <div className="label">Catálogo</div>
        <h2>¿Qué necesitas para tu proyecto?</h2>
        {productos.map((p, i) => (
          <details key={p.nombre} open={i === 0}>
            <summary>
              <svg
                aria-hidden="true"
                viewBox="0 0 100 80"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              >
                <path d={p.dibujo} />
              </svg>
              {p.nombre}
            </summary>
            <div className="ficha">
              <p>{p.descripcion}</p>
              <div>
                <small>Ejemplo de pedido</small>
                <h3>{p.ejemplo}</h3>
                <button onClick={() => abrir(i, p.ejemplo)}>
                  Cotizar algo similar ↗
                </button>
              </div>
            </div>
          </details>
        ))}
      </section>
      <section id="nosotros" className="empresa">
        <div>
          <div className="label">Nosotros</div>
          <h2>
            En Huancayo
            <br />
            <em>desde 1992.</em>
          </h2>
          <p>
            En Empresa de Maderas Oxapampa S.A.C. producimos, distribuimos y
            vendemos al por mayor maderas naturales y procesadas.
          </p>
          <p>
            Desde El Tambo atendemos proyectos de construcción, carpintería y
            mobiliario escolar. También fabricamos piezas según plano.
          </p>
        </div>
        <div id="contacto">
          <div className="label">Contacto</div>
          <h2>Visítanos en El Tambo</h2>
          <p>
            Prolongación Junín, Mz. D, lote 11
            <br />
            Parque Industrial, El Tambo, Huancayo
          </p>
          <p>
            (064) 251825
            <br />
            maderas_oxapampa@hotmail.com
          </p>
          <small>Datos del afiche pendientes de confirmación.</small>
          <button
            className="cta"
            onClick={() => abrir(pedido.length ? -1 : activo)}
          >
            {pedido.length ? "Revisar solicitud" : "Solicitar cotización"} ↗
          </button>
        </div>
      </section>
      <footer className="pie">
        <span>Maderera Oxapampa · Imagen conceptual del taller</span>
        <a href="#inicio">Volver arriba ↑</a>
      </footer>
      <dialog ref={modal} aria-label="Cotización">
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
        <Cotizador
          ejemplo={ejemplo}
          key={sesion}
          producto={elegido}
          pedido={pedido}
          actualizar={actualizar}
          cerrar={() => modal.current?.close()}
        />
      </dialog>
    </>
  );
}
