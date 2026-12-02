import {Link, useParams} from "react-router";
import {type Film, films} from "../datas/films.ts";

export function FilmPage() {
    const {slug} = useParams();
    const film: Film | undefined = films.find((film: Film) => film.slug === slug);
    return (
        <>
            <section className="page detail">
                {film !== undefined ?
                    <div>
                        <p className="meta">{film.year}</p>
                        <h1>{film.slug}</h1>
                        <p className="lead">{film.summary}</p>
                        <Link to={"/"} className={"action"}>Retour au catalogue</Link>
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