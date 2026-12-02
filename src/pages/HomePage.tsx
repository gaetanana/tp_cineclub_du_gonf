import {Link} from 'react-router';
export function HomePage() {
    return (
        <section className="page home">
            <h1>Cinéclub</h1>
            <p className="lead">Six films à découvrir, de Matrix à Mission : Impossible.</p>
            <Link to={"/films"} className="action">Voir le catalogue</Link>
        </section>
    )
}