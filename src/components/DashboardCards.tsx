import type { DashboardResumo } from "../types/estoque";

interface DashboardCardsProps {
  dashboard: DashboardResumo;
}

export default function DashboardCards({ dashboard }: DashboardCardsProps) {
  return (
    <section className="lg:col-span-12">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm text-slate-500">Total de produtos</p>
          <h2 className="mt-2 text-3xl font-bold">{dashboard.total_produtos}</h2>
        </div>

        <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm text-slate-500">Itens em estoque</p>
          <h2 className="mt-2 text-3xl font-bold">{dashboard.total_itens}</h2>
        </div>

        <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm text-slate-500">Estoque baixo</p>
          <h2 className="mt-2 text-3xl font-bold text-red-600">{dashboard.total_alertas}</h2>
        </div>
      </div>
    </section>
  );
}
