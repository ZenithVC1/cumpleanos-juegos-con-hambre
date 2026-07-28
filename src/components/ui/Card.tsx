import type { PropsWithChildren } from 'react';

interface CardProps extends PropsWithChildren {
  title?: string;
  icon?: string;
  className?: string;
}

export function Card({
  title,
  icon,
  className = '',
  children,
}: CardProps) {
  return (
    <section
      className={[
        'w-80',
        'rounded-3xl',
        'border',
        'border-yellow-700/30',
        'bg-[#171717]',
        'p-8',
        'shadow-xl',
        'transition-all',
        'duration-300',
        'hover:-translate-y-1',
        'hover:border-[#D4AF37]',
        'hover:shadow-yellow-700/10',
        className,
      ].join(' ')}
    >
      {(title || icon) && (
        <header className="mb-6">

          {icon && (
            <div className="mb-4 text-5xl">
              {icon}
            </div>
          )}

          {title && (
            <h2
              className="text-2xl font-bold text-white"
              style={{ fontFamily: 'Orbitron' }}
            >
              {title}
            </h2>
          )}

        </header>
      )}

      <div className="text-neutral-300">
        {children}
      </div>

    </section>
  );
}