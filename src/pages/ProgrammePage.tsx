import {Link} from "react-router";
import {type moments, programme} from "../datas/programme.ts";
import SeancesComponent from "../components/SeancesComponent.tsx";

type programmePageProps = {
    moment: moments
}
export default function ProgrammePage(props: programmePageProps) {
    const seancesDuMoment = programme.filter((seance) => seance.moment === props.moment);
    return (
        <section className="page">
            <h1>Programme</h1>
            <nav className="local-nav">
                <Link to={"/programme"}>Ce soir</Link>
                <Link to={"/programme/week-end"}>Ce week-end</Link>
                <Link to={"/programme/matinee"}>En matinée</Link>
            </nav>

            {seancesDuMoment.map((seance) => (
                <SeancesComponent key={seance.filmSlug + seance.horaire} seance={seance} />
            ))}
        </section>
    )
}