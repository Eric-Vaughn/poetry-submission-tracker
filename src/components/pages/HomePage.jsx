import { Link } from "react-router";

const HomePage = () => {
    return (
        <main>
            <section className="text-block">
                <h1>Welcome to your Poetry Submission Tracker!</h1>
                <p>
                    From your first submission to your thousandth
                    publication—track every journal, poem collection, and
                    milestone you earn along the way.
                </p>
            </section>

            <section className="text-block">
                <h2>Getting started</h2>
                <p>
                    Use the sidebar on the left (or below, on moblie) to
                    navigate to the{" "}
                    <Link to="/journals" className="normal-link">
                        Journals
                    </Link>{" "}
                    page or the{" "}
                    <Link to="/collections" className="normal-link">
                        Collections
                    </Link>{" "}
                    page.
                </p>
            </section>

            <section className="text-block">
                <h3>Journals page</h3>
                <p>
                    From the{" "}
                    <Link to="/journals" className="normal-link">
                        Journals
                    </Link>{" "}
                    page, you can view a list of Literary Journals, Local
                    Journals, and Contests you input by clicking on the "Add"
                    button.
                </p>
            </section>

            <section className="text-block">
                <h3>Collections page</h3>
                <p>
                    From the{" "}
                    <Link to="/collections" className="normal-link">
                        Collections
                    </Link>{" "}
                    page, you can view and create Poem Collections. These
                    collections store your submissions in batches, reflecting
                    how most journals allow you to submit 2-3 or so poems per
                    submission period. Click the "New collection" button to
                    start collecting!
                </p>
            </section>
        </main>
    );
};

export default HomePage;
