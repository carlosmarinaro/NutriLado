export default function Home() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-4xl font-display font-bold">Nutrición Studio</h1>
        <p className="mt-2 text-brand-textSoft">
          Producción de contenido visual y editorial con fundamento científico.
        </p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card title="Carruseles" href="/carruseles" status="Fase 1 — en desarrollo" />
        <Card title="Miniaturas YT" href="/miniaturas" status="Fase 2 — stub" />
        <Card title="Banco de ideas" href="/ideas" status="Fase 3 — stub" />
        <Card title="Guiones" href="/guiones" status="Fase 4 — stub" />
        <Card title="Historias" href="/historias" status="Fase 5 — stub" />
      </section>

      <section className="mt-12 p-6 border border-black/10 rounded-lg">
        <h2 className="text-xl font-display font-semibold mb-2">Estado del brand system</h2>
        <p className="text-sm text-brand-textSoft">
          Editar <code>brand/brand-system.md</code> y <code>brand/tokens.css</code>.
          Los placeholders se reflejan en todas las Skills automáticamente.
        </p>
      </section>
    </div>
  );
}

function Card({ title, href, status }: { title: string; href: string; status: string }) {
  return (
    <a
      href={href}
      className="block p-6 border border-black/10 rounded-lg hover:border-brand-accent transition"
    >
      <div className="font-display text-xl font-semibold">{title}</div>
      <div className="text-sm text-brand-textSoft mt-1">{status}</div>
    </a>
  );
}
