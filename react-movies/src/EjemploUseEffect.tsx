import { useEffect, useState } from "react";


export default function EjemploUseEffect(){

    const [hora, setHora] = useState(new Date);
    const [clicks, setClicks] = useState(0);

    useEffect( () => {
        console.log('el componente ha cargado');

        return() => console.log('desmontando el componente');
    },[]);

    useEffect(() => {
        console.log('hook del click');
        document.title = `${clicks} veces`;
    },[clicks]);

    useEffect(() => {
        const timerId = setInterval( () => {
            setHora(new Date());
        }, 1000);

        return () => clearInterval(timerId);
    },[])

    return (
        <>
            <h2>Ejemplo Use Effect</h2>
            <div>
                <button onClick={() => setClicks(clicks + +1) }>Me has clickeado {clicks} veces</button>
            </div>
            <div>
                La hora actual es {hora.toTimeString()}
            </div>
        </>
    )
}