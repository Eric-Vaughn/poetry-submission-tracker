import { Link } from "react-router";

const AboutPage = () => {
    return (
        <main>
            <section className="text-block">
                <h1>About</h1>
                <h2>Poetry Submission Tracker</h2>
                <p>
                    The Poetry Submission Tracker aims to provide a dedicated,
                    centralized platform for collecting and organizing all of a
                    writer's submission data. It solves the common frustration
                    of manually tracking individual poems, submission deadlines,
                    literary magazines, and publication statuses across
                    disconnected documents.
                </p>

                <p>
                    By bringing poems, submission venues, and acceptance
                    histories together into a single place, the tracker prevents
                    duplicate or conflicting simultaneous submissions and helps
                    poets manage their publishing journey with clarity.
                </p>
            </section>

            <section className="text-block">
                <h2>Where this project comes from</h2>
                <p>
                    This project, the Poetry Submission Tracker, was created by:{" "}
                    <Link to="https://github.com/Eric-Vaughn" target="_blank" className="normal-link">
                        Eric Vaughn
                    </Link>
                    .
                </p>
                <p>This project was first conceptualized as the final project for both Units 1 & 2 for <Link to="https://www.launchcode.org/" target="_blank" className="normal-link">LaunchCode</Link>'s Software Development program.</p>
                <p>Here's a link to this project's <Link to="https://github.com/Eric-Vaughn/poetry-submission-tracker" target="_blank" className="normal-link">GitHub</Link>.</p>
            </section>
        </main>
    );
};

export default AboutPage;
