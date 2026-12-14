import { Link } from "react-router";

const Footer = () => {
    return (
        <footer className="footer">
            <section className="text-block footer-text-block">
                <h4>Links</h4>
                <ul>
                    <li>
                        <Link to="/home" className="normal-link">
                            Home page
                        </Link>
                    </li>
                    <li>
                        <Link to="/about" className="normal-link">
                            About page
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="https://github.com/Eric-Vaughn/poetry-submission-tracker"
                            className="normal-link"
                        >
                            This GitHub Project
                        </Link>
                    </li>
                </ul>
            </section>

            <section className="text-block footer-text-block">
                <h4>Helpful places to find journals</h4>
                <ul>
                    <li>
                        <Link
                            to="https://www.pw.org/literary_magazines"
                            target="_blank"
                            className="normal-link"
                        >
                            Poets & Writers - Literary Magazines
                        </Link>
                    </li>
                    <li>
                        <Link
                            to="https://www.writebetterpoems.com/articles/top-american-journals-for-poetry"
                            target="_blank"
                            className="normal-link"
                        >
                            Top American Journals for Poetry
                        </Link>
                    </li>
                </ul>
            </section>

            <section className="text-block footer-text-block">
                <h4>Resources for writing better poetry</h4>
                <ul>
                    <li>
                        <Link
                            to="https://www.writebetterpoems.com/about"
                            target="_blank"
                            className="normal-link"
                        >
                            WriteBetterPoems.com - The Poetry Place
                        </Link>
                    </li>
                </ul>
            </section>
        </footer>
    );
};

export default Footer;
