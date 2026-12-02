import { useState } from "react"
import { createPortal } from "react-dom"

export default function EditarRecado({ recado, saveEditRecado }) {
  const [aberto, setAberto] = useState(false)
  const [texto, setTexto] = useState(recado.texto)

  function abrir() {
    setTexto(recado.texto)
    setAberto(true)
  }

  function salvar(e) {
    e.preventDefault()
    if (texto.trim() === "") return
    saveEditRecado(recado.id, texto)
    setAberto(false)
  }

  return (
    <>
      <button
        onClick={abrir}
        className="shrink-0 rounded-xl bg-amber-600 px-3 py-1 text-sm font-semibold text-white transition hover:bg-amber-500 active:scale-95"
      >
        Editar
      </button>

      {aberto &&
        createPortal(
          <div
            onClick={() => setAberto(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
          >
            <form
              onSubmit={salvar}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-3xl border border-orange-500/30 bg-stone-900 p-6 shadow-2xl shadow-orange-900/40"
            >
              <h2 className="mb-4 text-xl font-bold text-orange-400">
                ✏️ Editar recado
              </h2>

              <input
                autoFocus
                type="text"
                value={texto}
                onChange={(e) => setTexto(e.target.value)}
                className="w-full rounded-2xl border border-orange-500/30 bg-stone-800 px-4 py-2 text-orange-50 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-500/40"
              />

              <div className="mt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setAberto(false)}
                  className="rounded-2xl bg-stone-700 px-4 py-2 font-semibold text-orange-50 transition hover:bg-stone-600 active:scale-95"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="rounded-2xl bg-orange-600 px-4 py-2 font-semibold text-white transition hover:bg-orange-500 active:scale-95"
                >
                  Salvar
                </button>
              </div>
            </form>
          </div>,
          document.body
        )}
    </>
  )
}