import {Link, useParams} from "react-router";
import {type Film, films} from "../datas/films.ts";
import {NotFoundPage} from "./NotFoundPage.tsx";

export function FilmPage() {
    const {slug} = useParams();
    const film: Film | undefined = films.find((film: Film) => film.slug === slug);
    return (
        <>
            <section className="page detail">
                {film !== undefined ?
                    <div>
                        <p className="meta">{film.year}</p>
                        <h1>{film.title}</h1>
                        <p className="lead">{film.summary}</p>
                        <Link to={"/"} className={"ac"}>Retour au catalogue</Link>
                    </div> : <NotFoundPage />}
            </section>
        </>
    )
}