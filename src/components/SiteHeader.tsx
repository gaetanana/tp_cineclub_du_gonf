import { Link } from 'react-router'

export function SiteHeader() {
    return (
        <header className="masthead">
            <div className="masthead-inner">
                <span className="brand">Cinéclub</span>
                <nav aria-label="Navigation principale">
                    <Link to="/">Acceuil</Link>
                    <Link to="/films">Films</Link>
                    <Link to="/programme">Programme</Link>
                </nav>
            </div>
        </header>
    )
}