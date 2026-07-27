import type { ReactNode } from 'react';

type PagePlaceholderProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
};

export function PagePlaceholder({ eyebrow, title, description, children }: PagePlaceholderProps) {
  return (
    <section className="space-y-6">
      <div className="space-y-3">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="font-display text-4xl font-bold tracking-tight text-orange-950 sm:text-5xl">
          {title}
        </h1>
        <p className="max-w-2xl text-base leading-7 text-stone-600 sm:text-lg">{description}</p>
      </div>
      <div className="rounded-3xl border border-dashed border-amber-300 bg-white/70 p-8 text-stone-600 shadow-sm">
        {children ?? 'Esta pantalla está lista para recibir su contenido en la siguiente etapa.'}
      </div>
    </section>
  );
}
