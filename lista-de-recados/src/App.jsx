import { useEffect, useState } from "react"
import RecadoItem from "./components/RecadoItem"
import AddRecado from "./components/AddRecado"

export default function App(){

  const [recados, setRecados] = useState(() => {
    const salvos = JSON.parse(window.localStorage.getItem("recados")) || []
    return salvos
  })

  useEffect(()=> {
    localStorage.setItem("recados", JSON.stringify(recados))
  }, [recados])

  function saveAddRecado(texto){
    const novoRecado = {
      id: Date.now(),
      texto: texto,
    }
    setRecados([...recados, novoRecado])
  }

  function saveDeleteRecado(recado){
    const filtrados = recados.filter((r) => r.id !== recado.id)
    setRecados(filtrados)
  }

  function saveEditRecado(id, novoTexto){
    const atualizados = recados.map((r) =>
      r.id === id ? { ...r, texto: novoTexto } : r
    )
    setRecados(atualizados)
  }

  return(
    <div className="min-h-screen bg-gradient-to-br from-stone-950 via-orange-950 to-stone-900 px-4 py-10">
      <div className="mx-auto max-w-xl rounded-3xl border border-orange-500/20 bg-stone-900/80 p-6 shadow-2xl shadow-orange-900/40 backdrop-blur">

        <h1 className="mb-6 text-center text-3xl font-bold text-orange-400">
          Lista de Recados
        </h1>

        <AddRecado saveAddRecado={saveAddRecado} />

        <div className="mt-6 space-y-3">
          {recados.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-orange-500/30 bg-stone-800/60 py-6 text-center text-orange-300/70">
              Nenhum recado ainda.
            </p>
          ):(
            recados.map((recado) => (
              <RecadoItem
                key={recado.id}
                recado={recado}
                saveDeleteRecado={saveDeleteRecado}
                saveEditRecado={saveEditRecado}
              />
            ))
          )}
        </div>

      </div>
    </div>
  )
}