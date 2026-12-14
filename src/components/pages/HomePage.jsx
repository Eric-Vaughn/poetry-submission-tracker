import { Link } from "react-router";

const HomePage = () => {
    return (
        <main>
            <h1>Welcome to your Poetry Submission Tracker!</h1>
            <p>
                From your first submission to your thousandth publication—track
                every journal, poem collection, and milestone you earn along the
                way.
            </p>

            <h2>Getting started</h2>
            <p>
                Use the sidebar on the left to navigate to the{" "}
                <Link to="/journals" className="home-page-link">
                    Journals
                </Link>{" "}
                page or the{" "}
                <Link to="/collections" className="home-page-link">
                    Collections
                </Link>{" "}
                page.
            </p>

            <h3>Journals page</h3>
            <p>
                From the{" "}
                <Link to="/journals" className="home-page-link">
                    Journals
                </Link>{" "}
                page, you can view a list of Literary Journals, Local Journals,
                and Contests you input by clicking on the "Add" button.
            </p>

            <h3>Collections page</h3>
            <p>
                From the{" "}
                <Link to="/collections" className="home-page-link">
                    Collections
                </Link>{" "}
                page, you can view and create Poem Collections. These
                collections store your submissions in batches, reflecting how
                most journals allow you to submit 2-3 or so poems per submission
                period. Click the "New collection" button to start collecting!
            </p>
        </main>
    );
};

export default HomePage;
