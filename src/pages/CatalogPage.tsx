import {films} from './../datas/films'

export function CatalogPage() {
    return (
        <section className="page">
            <h1>Catalogue</h1>
            <ul className="film-grid">
                {/* map crée une carte par film ; le slug identifie la carte dans la liste. */}
                {films.map((film) => (
                    <li key={film.slug} className="film-card">
                        <p className="meta">{film.year} · {film.genre}</p>
                        <h2>{film.title}</h2>
                    </li>
                ))}
            </ul>
        </section>
    )
}
