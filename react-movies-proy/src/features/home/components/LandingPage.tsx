import { useEffect, useState } from "react";
import MoviesList from "../../movies/components/MoviesList";
import type Movie from "../../movies/models/movie.model";
import type LandingPageDTO from "../models/LandingPageDTO";


export default function LandingPage() {

    const [movies, setMovies] = useState<LandingPageDTO>({});

    useEffect(() => {

        const inTheaters: Movie[] = [
            {
                id: 1,
                title: "The Wild Robot",
                poster: "https://m.media-amazon.com/images/M/MV5BZWNiZjVlZTUtNGUwYi00MjJmLTg2MDctNWEzYTJiMzY1ODc4XkEyXkFqcGc@._V1_.jpg"
            },
            {
                id: 2,
                title: "Sonic 3",
                poster: "https://m.media-amazon.com/images/S/pv-target-images/d3d170cab1ef757a9a437cb9aa70bb33a8897f31f327f02c2de4d5a50dd32ff4.jpg"

            },
            {
                id: 3,
                title: "Toy Stoy 4",
                poster: "https://m.media-amazon.com/images/I/81qsBQZI3uL._AC_UF1000,1000_QL80_.jpg"

            }
        ]

        const upcomingReleases: Movie[] = []
        //   {
        //     id : 4,
        //     title : "Spider-Man: Far From Home",
        //     poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTIXXR0UVhX39afgE827bnvCpXi5ud7IJsKIUVJP4cbQ&s=10"

        //   },
        //   {
        //     id : 5,
        //     title : "Multiverso-ChuyMine",
        //     poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGZ09Z4WYXEmHjotGnxDzwXR9C7Ka0k1QwFIb8634N_QDVOnPB1HvzA6w&s=10"

        //   }
        // ]

        setTimeout(() => {
            setMovies({ inTheaters, upcomingReleases })
        }, 500);

    }, [])

    return (
        <>
            <h3>In Theaters</h3>
            <MoviesList movies={movies.inTheaters} />

            <h3>Upcoming Releases</h3>
            <MoviesList movies={movies.upcomingReleases} />

        </>
    )
}
