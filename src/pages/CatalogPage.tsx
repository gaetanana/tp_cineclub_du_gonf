import {films} from './../datas/films'
import CardFilmCatalog from "../components/CardFilmCatalog.tsx";

export function CatalogPage() {
    return (
        <section className="page">
            <h1>Catalogue</h1>
            <ul className="film-grid">
                {/* map crée une carte par film ; le slug identifie la carte dans la liste. */}
                {films.map((film) => (
                    <CardFilmCatalog slug={film.slug} genre={film.genre} title={film.title} year={film.year}
                                     summary={film.summary}/>
                ))}
            </ul>
        </section>
    )
}
