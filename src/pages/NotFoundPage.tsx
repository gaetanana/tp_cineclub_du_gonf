import {Link} from "react-router";

export function NotFoundPage() {
    return (
        <>
        <section className="page issue">
            <h1>
                Page introuvable
            </h1>
            <Link to="/" className="action">Retour à l'acceuil</Link>
        </section>
        </>
    )
}