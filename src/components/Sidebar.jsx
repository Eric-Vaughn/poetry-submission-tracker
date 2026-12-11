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
                        <li>
                            <Link className="nav-item active" to="/home">
                                Home
                            </Link>
                        </li>

                        <li>
                            <Link className="nav-item" to="/journals">
                                Journals
                            </Link>
                        </li>

                        <li>
                            <Link className="nav-item" to="/collections">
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
