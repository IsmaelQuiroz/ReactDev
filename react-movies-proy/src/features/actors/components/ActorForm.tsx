import { useForm, type SubmitHandler } from "react-hook-form"
import type ActorCreation from "../models/ActorCreation"
import Button from "../../../components/Button";
import { NavLink } from "react-router";
import * as yup from "yup";
import firstLetterUppercase from "../../../validations/firstLetterUppercase";
import dateMustNotBeInTheFuture from "../../../validations/dateMustNotBeInTheFuture";
import { yupResolver } from "@hookform/resolvers/yup";

export default function ActorForm(props: ActorFormProps){

    const {register, handleSubmit,
        formState: {errors, isValid, isSubmitting}
    } = useForm<ActorCreation>({
        resolver: yupResolver(validationRules),
        defaultValues : props.model ?? {name:''},
        mode: 'onChange'
    });

    return(
        <>
            <form onSubmit={handleSubmit(props.onSubmit)}>
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input id="name" autoComplete="off" className="form-control" 
                    {...register('name')} />
                    {errors.name && <p className="error">{errors.name.message}</p>}                  
                </div>

                <div className="form-group">
                    <label htmlFor="dateOfBirth">Date of Birth</label>
                    <input type="date" className="form-control" 
                    {...register('dateOfBirth')}/>
                    {errors.dateOfBirth && <p className="error">{errors.dateOfBirth.message}</p>} 
                </div>

                {/* el && valida si existen errores en errors.name entonces renderiza el <p> </p> */}

                <div className="mt-2">
                    <Button disabled={!isValid || isSubmitting} 
                        type="submit" >{isSubmitting ? 'Sending...' :'Send' }
                    </Button>
                    <NavLink to="/actors" className="btn btn-secondary ms-2">Cancel</NavLink>
                </div>

            </form>
        </>
    )
}

interface ActorFormProps{
    onSubmit : SubmitHandler<ActorCreation>;
    model?: ActorCreation;
}

const validationRules = yup.object({
    name : yup.string().required('The name is required').test(firstLetterUppercase()),
    dateOfBirth: yup.string().required('The date of birth is required').test(dateMustNotBeInTheFuture())
})