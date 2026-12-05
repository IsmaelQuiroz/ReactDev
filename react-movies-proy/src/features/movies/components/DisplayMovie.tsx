import { NavLink } from "react-router";
import type Movie from "../models/movie.model"
import styles from "./DisplayMovie.module.css";

export default function DisplayMovie(props: DisplayMovieProps){

    const buildLink = () => `/movie/${props.movie.id}`

    return (
        <div className={styles.box}>
           <NavLink className={styles.box__link} to={buildLink()}>
            <img className={styles.box__img} src={props.movie.poster} alt="Poster"/>
           </NavLink>
           <p className={styles.box__p}>
                <a className={`${styles.box__link} ${styles['box__link--plink']}`} href={buildLink()}>{props.movie.title}</a>
           </p>
        </div>
    )
}

interface DisplayMovieProps {
    movie : Movie
}