
import { useState } from "react";
import EjemploUseEffect from "./EjemploUseEffect";


function CallUseEffectConditioned(){

  const [mostrar, setMostrar] = useState(true);

  return (
    <>
      <input type="checkbox" defaultChecked={mostrar} onChange={ e => setMostrar(e.target.checked)}/>
      Mostrar Componente

      {mostrar ? <EjemploUseEffect/> : undefined}
    </>
  )
}

export default CallUseEffectConditioned;