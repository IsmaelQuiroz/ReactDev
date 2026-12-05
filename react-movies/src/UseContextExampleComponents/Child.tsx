import { useContext } from "react"
import ValueContext from "./ValueContext"


export default function Child(){

    const elvalor = useContext(ValueContext);

    return(
        <>
            <h3>This is child component</h3>
            <h4>The message is: {elvalor} </h4>
        </>
    )
}