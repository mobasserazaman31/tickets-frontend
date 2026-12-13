import { Link, useRouteError } from "react-router";

export default function ErrorPage({ backTo, backLabel} : { backTo: string, backLabel : string }){

    const error = useRouteError();
    const message = error instanceof Error ? error.message : "An unexpected error occurred.";

    return (
        <>
            <h3>Could not load your requested page.</h3>
            <p>{`Error: ${message}`}</p>
            <Link className="button button-secondary" to={backTo}>{backLabel}</Link>
        </>

    )
}