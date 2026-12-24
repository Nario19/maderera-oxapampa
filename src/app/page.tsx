"use client";
import {
  Layers,
  DoorClosed,
  PanelsTopLeft,
  Armchair,
  DraftingCompass,
  MessageSquareText,
  X,
  CircleMinus,
  CirclePlus,
} from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { productos } from "@/data/productos";
import Cotizador, { type Partida } from "@/components/Cotizador";

const iconos = [Layers, DoorClosed, PanelsTopLeft, Armchair, DraftingCompass];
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
              <svg
                className="zonas"
                viewBox="-219 -103 2343 1171.5"
                aria-hidden="true"
                onPointerMove={(e) => {
                  if (e.pointerType !== "touch") return;
                  const zona = document.elementFromPoint(e.clientX, e.clientY);
                  const id = zona?.getAttribute("data-servicio");
                  if (id != null) seleccionar(Number(id));
                }}
              >
                {productos.map(({ nombre, contorno }, i) => (
                  <path
                    key={nombre}
                    data-servicio={i}
                    d={contorno}
                    fillRule="evenodd"
                    vectorEffect="non-scaling-stroke"
                    className={activo === i ? "iluminado" : ""}
                    onPointerEnter={() => seleccionar(i)}
                    onPointerDown={() => seleccionar(i)}
                    onClick={(e) => {
                      if (
                        e.nativeEvent instanceof PointerEvent &&
                        e.nativeEvent.pointerType === "mouse"
                      )
                        abrir(i);
                    }}
                  />
                ))}
              </svg>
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
              <MessageSquareText size={19} aria-hidden />
            </button>
          </section>
          <div id="list">
            {productos.map(({ nombre }, i) => {
              const Icono = iconos[i];
              return (
                <button
                  key={nombre}
                  className={"row" + (activo === i ? " active" : "")}
                  aria-label={"Cotizar " + nombre}
                  aria-current={activo === i ? "true" : undefined}
                  onPointerEnter={() => seleccionar(i)}
                  onFocus={() => seleccionar(i)}
                  onClick={() => abrir(i)}
                >
                  <Icono aria-hidden />
                  {nombre}
                </button>
              );
            })}
          </div>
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
              <CirclePlus className="expandir" aria-hidden />
              <CircleMinus className="contraer" aria-hidden />
            </summary>
            <div className="ficha">
              <p>{p.descripcion}</p>
              <div>
                <small>Ejemplo de pedido</small>
                <h3>{p.ejemplo}</h3>
                <button onClick={() => abrir(i, p.ejemplo)}>
                  <MessageSquareText size={18} aria-hidden /> Cotizar algo
                  similar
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
            {pedido.length ? "Revisar solicitud" : "Solicitar cotización"}{" "}
            <MessageSquareText size={20} aria-hidden />
          </button>
        </div>
      </section>
      <footer className="pie">
        <span>Maderera Oxapampa · Imagen conceptual del taller</span>
        <a href="#inicio">Volver arriba</a>
      </footer>
      <dialog
        onPointerMove={(e) => {
          if (
            e.pointerType !== "mouse" ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return;
          const panel = e.currentTarget;
          const rect = panel.getBoundingClientRect();
          panel.style.setProperty(
            "--brillo",
            Math.round(((e.clientX - rect.left) / rect.width) * 100) + "%",
          );
        }}
        ref={modal}
        aria-label="Cotización"
      >
        <div className="line">
          <span className="label">Maderera Oxapampa</span>
          <button
            id="close"
            aria-label="Cerrar"
            onClick={() => modal.current?.close()}
          >
            <X size={19} aria-hidden />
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
