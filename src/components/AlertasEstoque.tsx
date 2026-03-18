import type { Produto } from "../types/estoque";

interface AlertasEstoqueProps {
  produtos: Produto[];
}

export default function AlertasEstoque({ produtos }: AlertasEstoqueProps) {
  const alertas = produtos.filter((produto) => produto.estoque_baixo);

  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Alertas</h3>
          <p className="text-sm text-slate-500">Produtos abaixo do mínimo</p>
        </div>

        <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
          {alertas.length} alertas
        </span>
      </div>

      <div className="space-y-3">
        {alertas.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm text-slate-600">Nenhum alerta no momento.</p>
          </div>
        )}

        {alertas.map((produto) => (
          <div key={produto.id} className="rounded-2xl border border-red-200 bg-red-50 p-4">
            <p className="font-medium text-red-800">{produto.nome}</p>
            <p className="mt-1 text-sm text-red-700">
              Estoque atual: {produto.quantidade_estoque} • Mínimo: {produto.estoque_minimo}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
