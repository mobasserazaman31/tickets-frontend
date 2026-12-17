import { Link, useRouteError } from "react-router";

export default function ErrorPage(){

    const error = useRouteError();
    const message = error instanceof Error ? error.message : "An unexpected error occurred.";

    return (
        <section style={{margin: '1rem'}}>
            <h3>Could not load your requested page.</h3>
            <p>{`Error: ${message}`}</p>
             <Link className="button button-secondary" to="/">Back to Home</Link>
        </section>

    )
}