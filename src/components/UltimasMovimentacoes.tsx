import type { Movimentacao } from "../types/estoque";

interface UltimasMovimentacoesProps {
  movimentacoes: Movimentacao[];
}

function formatarData(dataIso: string) {
  return new Date(dataIso).toLocaleDateString("pt-BR");
}

export default function UltimasMovimentacoes({
  movimentacoes,
}: UltimasMovimentacoesProps) {
  const ultimas = movimentacoes.slice(0, 5);

  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <h3 className="text-lg font-semibold">Últimas movimentações</h3>

      <div className="mt-4 space-y-3">
        {ultimas.length === 0 && (
          <div className="rounded-2xl border border-slate-200 p-4">
            <p className="text-sm text-slate-500">Nenhuma movimentação registrada.</p>
          </div>
        )}

        {ultimas.map((item) => (
          <div
            key={item.id}
            className="flex items-start justify-between rounded-2xl border border-slate-200 p-4"
          >
            <div>
              <p className="font-medium">{item.produto_nome}</p>
              <p className="text-sm text-slate-500">
                {item.tipo === "entrada" ? "Entrada" : "Saída"} em {formatarData(item.criado_em)}
              </p>
            </div>

            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
              {item.quantidade} un.
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
