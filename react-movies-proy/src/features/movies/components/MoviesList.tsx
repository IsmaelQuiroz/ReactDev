import GenericList from "../../../components/GenericList"
import Loading from "../../../components/Loading"
import type Movie from "../models/movie.model"
import DisplayMovie from "./DisplayMovie"
import styles from './MoviesList.module.css'

export default function MoviesList(props: MoviesListProps){

  return( <GenericList list={props.movies} 
            loadingUI={ <Loading/>} 
            emptyListUI={<>Lista Vacia</>} >
                 
            <div className={styles.boxMovie}>
                {props.movies?.map(actualElement => <DisplayMovie key={actualElement.id} movie={actualElement} /> ) }
            </div>

   </GenericList>
  )

}

interface MoviesListProps {
    movies? : Movie[]
}