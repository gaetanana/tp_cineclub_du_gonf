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
                        <h1>{film.title}</h1>
                        <p className="lead">{film.summary}</p>
                        <Link to={"/"} className="action">Retour au catalogue</Link>
                    </div> :

                <div>
                    <h1>
                        Film introuvable
                    </h1>
                    <p>Aucun fil du catalogue ne correspond à cette adresse.</p>
                    <Link to={"/films"} className="action">Retrour au catalogue</Link>
                    <h3>
                        Deux films à découvrir
                    </h3>
                    <nav className="local-nav">
                        <a href={"/films/iron-man"}>Iron man</a>
                        <a href={"/films/interstellar"}>Interstellar</a>
                    </nav>
                </div>}
            </section>
        </>
    )
}