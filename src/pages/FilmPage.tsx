import {useParams} from "react-router";
import {type Film, films} from "../datas/films.ts";

export function FilmPage() {
    const {slug} = useParams();
    const film : Film | undefined = films.find((film: Film) => film.slug === slug);

    return (
        <>
            <section className="page">
                {film !== undefined ?
                <div>
                    <p>{film.slug}</p>
                    <p>{film.genre}</p>
                    <p>{film.summary}</p>
                </div> :
                <div>
                    <h3>
                        Film {slug} introuvable
                    </h3>
                </div>}
            </section>
        </>
    )
}