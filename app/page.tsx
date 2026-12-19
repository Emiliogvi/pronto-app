import { Play } from "lucide-react";

export default function Entrenar() {
  return (
    <section className="flex flex-col gap-6">
      <header>
        <p className="text-sm text-suave">Hoy</p>
        <h1 className="text-3xl font-bold">¿Listo para entrenar?</h1>
      </header>

      <button className="flex h-20 items-center justify-center gap-3 rounded-2xl bg-acento text-xl font-bold text-fondo active:scale-[0.98]">
        <Play size={28} fill="currentColor" />
        Empezar entreno
      </button>

      <div className="rounded-2xl border border-borde bg-superficie p-5">
        <p className="text-sm text-suave">Último entreno</p>
        <p className="mt-1 text-lg font-semibold">Todavía no hay entrenos</p>
      </div>
    </section>
  );
}