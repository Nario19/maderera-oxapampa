import "@fontsource-variable/manrope";
import "./globals.css";
export const metadata = {
  title: "Maderera Oxapampa · Huancayo",
  description:
    "Solicita una cotización de madera, puertas y mobiliario en El Tambo, Huancayo.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-PE">
      <body>{children}</body>
    </html>
  );
}
