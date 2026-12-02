import { useState } from "react"

export default function AddRecado({ saveAddRecado }) {
  const [texto, setTexto] = useState("")

  function handleSubmit(e) {
    e.preventDefault()
    if (texto.trim() === "") return
    saveAddRecado(texto)
    setTexto("")
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="text"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder="Escreva um recado..."
        className="min-w-0 flex-1 rounded-2xl border border-orange-500/30 bg-stone-800 px-4 py-2 text-orange-50 placeholder-orange-300/40 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-500/40"
      />
      <button
        type="submit"
        className="rounded-2xl bg-orange-600 px-5 py-2 font-semibold text-white transition hover:bg-orange-500 active:scale-95"
      >
        Adicionar
      </button>
    </form>
  )
}