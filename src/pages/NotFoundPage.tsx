import {Link} from "react-router";

export function NotFoundPage() {
    return (
        <>
        <section className="page issue">
            <h1>
                Page introuvable
            </h1>
            <Link to="/" className="action">Retour à l'acceuil</Link>

            <h2>Raccourcis de secours</h2>
            <nav className="local-nav">
                <a href="/films">Catalogue</a>
                <a href="/films/interstellar">Interstellar</a>
            </nav>
        </section>
        </>
    )
}