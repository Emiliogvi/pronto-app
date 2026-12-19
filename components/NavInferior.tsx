"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Dumbbell, History, TrendingUp, ListChecks } from "lucide-react";

const secciones = [
  { href: "/", texto: "Entrenar", Icono: Dumbbell },
  { href: "/historial", texto: "Historial", Icono: History },
  { href: "/progreso", texto: "Progreso", Icono: TrendingUp },
  { href: "/ejercicios", texto: "Ejercicios", Icono: ListChecks },
];

export default function NavInferior() {
  const ruta = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 border-t border-borde bg-fondo/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
      <ul className="mx-auto grid max-w-md grid-cols-4">
        {secciones.map(({ href, texto, Icono }) => {
          const activa = ruta === href;
          return (
            <li key={href}>
              <Link
                href={href}
                className={`flex h-16 flex-col items-center justify-center gap-1 text-xs font-medium ${
                  activa ? "text-acento" : "text-suave"
                }`}
              >
                <Icono size={24} strokeWidth={activa ? 2.5 : 2} />
                {texto}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}