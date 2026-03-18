import { useEffect, useState } from "react";
import type { Produto, ProdutoPayload } from "../types/estoque";

interface ProdutoFormProps {
  produtoEdicao: Produto | null;
  onSubmit: (data: ProdutoPayload) => Promise<void>;
  onCancelar: () => void;
}

export default function ProdutoForm({
  produtoEdicao,
  onSubmit,
  onCancelar,
}: ProdutoFormProps) {
  const [form, setForm] = useState<ProdutoPayload>({
    nome: "",
    sku: "",
    quantidade_estoque: 0,
    estoque_minimo: 5,
  });
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    if (produtoEdicao) {
      setForm({
        nome: produtoEdicao.nome,
        sku: produtoEdicao.sku,
        quantidade_estoque: produtoEdicao.quantidade_estoque,
        estoque_minimo: produtoEdicao.estoque_minimo,
      });
      return;
    }

    setForm({
      nome: "",
      sku: "",
      quantidade_estoque: 0,
      estoque_minimo: 5,
    });
  }, [produtoEdicao]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "quantidade_estoque" || name === "estoque_minimo"
          ? Number(value)
          : value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSalvando(true);

    try {
      await onSubmit(form);
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <h3 className="text-lg font-semibold">
        {produtoEdicao ? "Editar produto" : "Cadastrar produto"}
      </h3>
      <p className="mt-1 text-sm text-slate-500">
        Preencha os dados do produto
      </p>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <input
          name="nome"
          value={form.nome}
          onChange={handleChange}
          placeholder="Nome do produto"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none"
          required
        />

        <input
          name="sku"
          value={form.sku}
          onChange={handleChange}
          placeholder="SKU"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none"
          required
        />

        <div className="grid grid-cols-2 gap-3">
          <input
            name="quantidade_estoque"
            type="number"
            min={0}
            value={form.quantidade_estoque}
            onChange={handleChange}
            placeholder="Qtd em estoque"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none"
            required
          />

          <input
            name="estoque_minimo"
            type="number"
            min={0}
            value={form.estoque_minimo}
            onChange={handleChange}
            placeholder="Estoque mínimo"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none"
            required
          />
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={salvando}
            className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
          >
            {salvando ? "Salvando..." : produtoEdicao ? "Atualizar produto" : "Salvar produto"}
          </button>

          {produtoEdicao && (
            <button
              type="button"
              onClick={onCancelar}
              className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
