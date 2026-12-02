import {type Seance} from "../datas/programme.ts";
import {films} from "../datas/films.ts";
type SeanceMomentProps = {
    seance: Seance;
}

export default function SeancesComponent(props: SeanceMomentProps) {
    const film = films.find((f) => f.slug === props.seance.filmSlug);
    if (film === undefined) {
        return <p>Film introuvable.</p>;
    }
    return (
        <>
            <section className={"schedule"}>
                <h2>{props.seance.titre}</h2>
                <h3>{film.title}</h3>
            </section>
        </>
    )
}