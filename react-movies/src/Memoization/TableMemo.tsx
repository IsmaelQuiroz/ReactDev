import React, { useState } from "react"

import type Person from "../person.model";
import RowMemo from "./RowMemo";

const TableMemo = React.memo(function TableMemo(){

    console.log("Rendering the TableMemo component");
    const peopleSource : Person[] = [
        {id: 1, name: 'Marco', department:'Engineering'},
        {id: 2, name: 'Carmen', department:'Technnical Drawer'},
        {id: 3, name: 'Victoria', department:'Engineering Systems'},
        {id: 4, name: 'Nadia', department:'Medical Care'},
        {id: 5, name: 'Estrella', department:'Operations'},
        {id: 6, name: 'Adrian', department:'Engineering'},
        {id: 7, name: 'Carlos', department:'Human Resources'},
        {id: 8, name: 'Eden', department:'Engineering'},
    ]

    const [people, setPeople] = useState(peopleSource);

    // const  handleRemove = (id : number) => {
    //     setPeople(currentPeople => currentPeople.filter( (p) => p.id !== id ))
    // }

    const removePerson = (person : Person) => {

        setPeople( currentPeople => currentPeople.filter( (p) => p.id !== person.id ));
    }
    

    return(
        <table>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Action</th>
                </tr>
            </thead>
            <tbody>
                {
                    people.map( p => <RowMemo key={p.id} person={p} remove={removePerson} />  )
                }


                {/* {people.map( p => <tr key={p.id}>
                    <td>{p.name}</td>
                    <td>{p.department}</td>
                    <td><button onClick={() => handleRemove(p.id) }>Remove</button></td>
                </tr> )} */}
            </tbody>

        </table>
    )
})


export default TableMemo;
