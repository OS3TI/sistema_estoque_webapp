interface HeaderProps {
  onNovoProduto: () => void;
}

export default function Header({ onNovoProduto }: HeaderProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div>
          <p className="text-sm font-medium text-slate-500">Django + React TS</p>
          <h1 className="text-2xl font-bold tracking-tight">Mini Sistema de Estoque</h1>
        </div>

        <button
          type="button"
          onClick={onNovoProduto}
          className="rounded-2xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
        >
          + Cadastrar produto
        </button>
      </div>
    </header>
  );
}
