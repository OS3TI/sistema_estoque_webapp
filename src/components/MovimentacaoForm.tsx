import { useState } from "react";
import type { MovimentacaoPayload, Produto } from "../types/estoque";

interface MovimentacaoFormProps {
  produtos: Produto[];
  onSubmit: (data: MovimentacaoPayload) => Promise<void>;
}

export default function MovimentacaoForm({
  produtos,
  onSubmit,
}: MovimentacaoFormProps) {
  const [form, setForm] = useState<MovimentacaoPayload>({
    produto: 0,
    tipo: "entrada",
    quantidade: 1,
    observacao: "",
  });
  const [salvando, setSalvando] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>
  ) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === "produto" || name === "quantidade"
          ? Number(value)
          : value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!form.produto) {
      return;
    }

    setSalvando(true);

    try {
      await onSubmit(form);
      setForm({
        produto: 0,
        tipo: "entrada",
        quantidade: 1,
        observacao: "",
      });
    } finally {
      setSalvando(false);
    }
  }

  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <h3 className="text-lg font-semibold">Nova movimentação</h3>
      <p className="mt-1 text-sm text-slate-500">
        Registrar entrada e saída de produtos
      </p>

      <form onSubmit={handleSubmit} className="mt-4 space-y-3">
        <select
          name="produto"
          value={form.produto}
          onChange={handleChange}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none"
          required
        >
          <option value={0}>Selecione o produto</option>
          {produtos.map((produto) => (
            <option key={produto.id} value={produto.id}>
              {produto.nome}
            </option>
          ))}
        </select>

        <div className="grid grid-cols-2 gap-3">
          <select
            name="tipo"
            value={form.tipo}
            onChange={handleChange}
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none"
          >
            <option value="entrada">Entrada</option>
            <option value="saida">Saída</option>
          </select>

          <input
            name="quantidade"
            type="number"
            min={1}
            value={form.quantidade}
            onChange={handleChange}
            placeholder="Qtd"
            className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none"
            required
          />
        </div>

        <input
          name="observacao"
          value={form.observacao ?? ""}
          onChange={handleChange}
          placeholder="Observação"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none"
        />

        <button
          type="submit"
          disabled={salvando}
          className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
        >
          {salvando ? "Salvando..." : "Salvar movimentação"}
        </button>
      </form>
    </div>
  );
}
