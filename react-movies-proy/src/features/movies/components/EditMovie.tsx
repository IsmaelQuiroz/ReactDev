import { useEffect, useState } from "react";
import { useParams } from "react-router";
import type MovieCreation from "../models/MovieCreation.model";
import type { SubmitHandler } from "react-hook-form";
import MovieForm from "./MovieForm";
import Loading from "../../../components/Loading";

export default function EditMovie() {
	
	const {id} = useParams();
	const [model, setModel] = useState<MovieCreation | undefined>(undefined);

	useEffect( () => {
		const timerId = setTimeout(() => {
			setModel(
				{title:"Spider-Man", releaseDate:"2019-07-03", trailer:"my url", poster:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQO8N746Rgt0qIbKKLf6FUuLCf07uELVZ0r_ttVhFc3gQ&s=10"}
			)
		},1000);

		return () => clearInterval(timerId);

	},[id])

	const onSubmit : SubmitHandler<MovieCreation> = async (data) => {
		await new Promise(resolve => setTimeout(resolve, 2000));
		console.log(data);
	}

	return (
		<>
			<h3>Edit Movie</h3>
		    {model ? <MovieForm model={model} onSubmit={onSubmit} /> : <Loading/>}	
		</>
	)
}
