import type { SubmitHandler } from "react-hook-form";
import { useParams } from "react-router"
import type TheaterCreation from "../models/TheaterCreation";
import { useEffect, useState } from "react";
import TheaterForm from "./TheaterForm";
import Loading from "../../../components/Loading";

export default function EditTheater(){

    const {id} = useParams();

    const onSubmitEdit : SubmitHandler<TheaterCreation> = async (data) => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log(data);
    }

    
    const [model, setModel] = useState<TheaterCreation | undefined>(undefined);

    useEffect(() => {
            const timerId = setTimeout(() => {
                setModel({name : 'Sambil' + id});
            },1000);

            return () => clearTimeout(timerId);
    }, [id])

    return(
        <>
            <h3>Edit Theater:</h3>
            {model ? <TheaterForm model={model} onSubmit={onSubmitEdit} /> :  <Loading/>  }
        </>
    )
}