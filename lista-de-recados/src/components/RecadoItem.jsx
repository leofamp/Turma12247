import EditarRecado from "./EditarRecado"

export default function RecadoItem({ recado, saveDeleteRecado, saveEditRecado }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-orange-500/20 bg-stone-800 px-4 py-3 shadow-md transition hover:border-orange-500/50 hover:shadow-lg hover:shadow-orange-900/40">
      <p className="min-w-0 break-words text-orange-50">{recado.texto}</p>

      <div className="flex shrink-0 gap-2">
        <EditarRecado recado={recado} saveEditRecado={saveEditRecado} />
        <button
          onClick={() => saveDeleteRecado(recado)}
          className="rounded-xl bg-red-700/80 px-3 py-1 text-sm font-semibold text-orange-50 transition hover:bg-red-600 active:scale-95"
        >
          Apagar
        </button>
      </div>
    </div>
  )
}