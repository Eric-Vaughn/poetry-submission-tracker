import "./sidebar.css";
import { Link } from "react-router";

const Sidebar = () => {
    return (
        <nav className="sidebar">
            <div className="sidebar-logo">
                <p>Add Logo Image Here</p>
            </div>
            <div className="sidebar-list-container">
                <ul className="sidebar-list">
                    <li>
                        <Link className="sidebar-link" to="/journals">
                            Journals
                        </Link>
                    </li>
                    <li>
                        <Link className="sidebar-link" to="/collections">
                            Collections
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
};

export default Sidebar;
