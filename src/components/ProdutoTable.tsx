import type { Produto } from "../types/estoque";

interface ProdutoTableProps {
  produtos: Produto[];
  busca: string;
  filtroStatus: "todos" | "normal" | "baixo";
  onBuscaChange: (value: string) => void;
  onFiltroStatusChange: (value: "todos" | "normal" | "baixo") => void;
  onEditar: (produto: Produto) => void;
  onExcluir: (produtoId: number) => Promise<void>;
}

function badgeClass(estoqueBaixo: boolean) {
  return estoqueBaixo
    ? "bg-red-100 text-red-700 border border-red-200"
    : "bg-emerald-100 text-emerald-700 border border-emerald-200";
}

export default function ProdutoTable({
  produtos,
  busca,
  filtroStatus,
  onBuscaChange,
  onFiltroStatusChange,
  onEditar,
  onExcluir,
}: ProdutoTableProps) {
  return (
    <section className="lg:col-span-8">
      <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-lg font-semibold">Produtos</h3>
            <p className="text-sm text-slate-500">
              Busca, listagem e controle de estoque
            </p>
          </div>

          <div className="flex flex-col gap-3 md:flex-row">
            <input
              type="text"
              value={busca}
              onChange={(e) => onBuscaChange(e.target.value)}
              placeholder="Buscar por nome..."
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-slate-400 md:w-72"
            />

            <select
              value={filtroStatus}
              onChange={(e) =>
                onFiltroStatusChange(e.target.value as "todos" | "normal" | "baixo")
              }
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none"
            >
              <option value="todos">Todos</option>
              <option value="normal">Estoque normal</option>
              <option value="baixo">Estoque baixo</option>
            </select>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-sm text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">Produto</th>
                <th className="px-4 py-3 font-medium">SKU</th>
                <th className="px-4 py-3 font-medium">Estoque</th>
                <th className="px-4 py-3 font-medium">Mínimo</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium text-right">Ações</th>
              </tr>
            </thead>

            <tbody>
              {produtos.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-6 text-center text-sm text-slate-500">
                    Nenhum produto encontrado.
                  </td>
                </tr>
              )}

              {produtos.map((produto) => (
                <tr key={produto.id} className="border-t border-slate-200 text-sm">
                  <td className="px-4 py-3 font-medium">{produto.nome}</td>
                  <td className="px-4 py-3 text-slate-600">{produto.sku}</td>
                  <td className="px-4 py-3">{produto.quantidade_estoque}</td>
                  <td className="px-4 py-3">{produto.estoque_minimo}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${badgeClass(produto.estoque_baixo)}`}
                    >
                      {produto.estoque_baixo ? "Estoque baixo" : "Normal"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => onEditar(produto)}
                        className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium hover:bg-slate-50"
                      >
                        Editar
                      </button>

                      <button
                        type="button"
                        onClick={() => onExcluir(produto.id)}
                        className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium hover:bg-slate-50"
                      >
                        Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
