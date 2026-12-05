import React from 'react';

type Props = {
  label: string;
  title: string;
  children?: React.ReactNode;
  media: React.ReactNode;
};

export default function PvsHero({label, title, children, media}: Props) {
  return (
    <section className="shell grid min-w-0 gap-10 items-center section lg:grid-cols-2" data-pvs-hero>
      <div className="min-w-0">
        <p className="eyebrow mb-5">{label}</p>
        <h1 className="editorial-title text-5xl md:text-7xl [overflow-wrap:anywhere]">{title}</h1>
        {children}
      </div>
      <div className="min-w-0">{media}</div>
    </section>
  );
}
