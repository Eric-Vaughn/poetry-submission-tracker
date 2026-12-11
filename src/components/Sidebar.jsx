import "./sidebar.css";
import { Link } from "react-router";

const Sidebar = () => {
    return (
        <header className="sidebar-container">
            <aside className="sidebar">
                <div className="sidebar-logo">
                    <p>Add Logo Image Here</p>
                </div>
                <nav>
                    <ul className="nav-menu">
                        <li className="nav-item active">
                            <Link className="nav-link" to="/home">
                                Home
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/journals">
                                Journals
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link" to="/collections">
                                Collections
                            </Link>
                        </li>
                    </ul>
                </nav>
            </aside>
        </header>
    );
};

export default Sidebar;
