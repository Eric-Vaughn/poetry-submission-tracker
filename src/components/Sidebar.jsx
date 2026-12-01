import { Link } from "react-router";

const Sidebar = () => {
    return (
        <nav className="sidebar">
            <p>Add Logo Here</p>
            <ul>
                <li>
                    <Link className="link" to="/journals">
                        Journals
                    </Link>
                </li>
                <li>
                    <Link className="link" to="/collections">
                        Collections
                    </Link>
                </li>
            </ul>
        </nav>
    );
};

export default Sidebar;
