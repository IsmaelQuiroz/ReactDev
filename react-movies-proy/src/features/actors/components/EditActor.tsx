import { useParams } from "react-router"
import ActorForm from "./ActorForm";
import type ActorCreation from "../models/ActorCreation";
import { useEffect, useState } from "react";
import Loading from "../../../components/Loading";
import type { SubmitHandler } from "react-hook-form";

export default function EditActor(){

    const {id} = useParams();
    const [model, setModel] = useState<ActorCreation | undefined>(undefined);

    // const model1 : ActorCreation = {
    //         name : '',
    //         dateOfBirth: ''
    // }

    useEffect( () => {
        const timerId = setTimeout(() => {
            setModel({name: 'Ismael', dateOfBirth:'2002-11-23'})
        }, 1000);

        return() => clearTimeout(timerId);
    },[id])

    const onSubmit : SubmitHandler<ActorCreation> = async (data) =>{
        await new Promise(resolve => setTimeout(resolve, 2000));
        console.log(data);
    } 

    return(
        
        <>
            <h3>Edit Actor:</h3>
            {model ? <ActorForm onSubmit={onSubmit} model={model} /> : <Loading/>} 
        </>
    )
}