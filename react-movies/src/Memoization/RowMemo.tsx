import type Person from "../person.model";


export default function RowMemo(props : DataRowProps){
    return(
        <tr>
            <td>{props.person.name}</td>
            <td>{props.person.department}</td>
            <td><button onClick={ () => props.remove(props.person) } >Remove</button></td>
        </tr>
    )
}

interface DataRowProps{
    person : Person;
    remove : (p : Person) => void;
}