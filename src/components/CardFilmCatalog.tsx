import type {Film} from "../datas/films.ts";
import {Link} from "react-router";

export default function CardFilmCatalog(film: Film) {
    return (<>
        <li key={film.slug} className="film-card">
            <p className="meta">{film.year} · {film.genre}</p>
            <Link to={`/films/${film.slug}`}><h2>{film.title}</h2></Link>
        </li>
    </>)
}