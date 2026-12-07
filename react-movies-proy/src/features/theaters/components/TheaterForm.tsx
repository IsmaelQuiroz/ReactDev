import * as yup from "yup";
import firstLetterUppercase from "../../../validations/firstLetterUppercase";
import { useForm, type SubmitHandler } from "react-hook-form";
import type TheaterCreation from "../models/TheaterCreation";
import { yupResolver } from "@hookform/resolvers/yup";
import Button from "../../../components/Button";
import { NavLink } from "react-router";


export default function TheaterForm(props : TheaterFormProps){
    const {register, handleSubmit,
        formState: {errors, isValid, isSubmitting}
    } = useForm<TheaterCreation>({
        resolver: yupResolver(validationRules),
        mode: 'onChange',
        defaultValues: props.model ?? {name :''}
    })

    return (
        <form onSubmit={handleSubmit(props.onSubmit)}>
            <label htmlFor="name">Name</label>
            <input id="name" autoComplete="off" className="form-control"
            {...register('name')}
            />
            {errors.name && <p className="error">{errors.name.message}</p>}

            <div className="mt-2">
                <Button type="submit" disabled={!isValid || isSubmitting} >{isSubmitting ? 'Sending...' : 'Send'}</Button>
                <NavLink className="btn btn-secondary ms-2" to="/theaters">Cancel</NavLink>
            </div>
        </form>
    )
}

interface TheaterFormProps{
    model?: TheaterCreation;
    onSubmit : SubmitHandler<TheaterCreation>
}


const validationRules = yup.object({
    name : yup.string().required('The name is required').test(firstLetterUppercase())
})