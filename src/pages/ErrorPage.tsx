import { Link, useRouteError } from "react-router";

export default function ErrorPage(){

    const error = useRouteError();
    const message = error instanceof Error ? error.message : "An unexpected error occurred.";

    return (
        <section className="events container">
            <h1>Could not load your requested page.</h1>
            <p>{`Error: ${message}`}</p>
             <Link className="button button-secondary" to="/">Back to Home</Link>
        </section>

    )
}