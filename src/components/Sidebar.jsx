import { Link, NavLink } from "react-router";
import logo from "../assets/poetry-submission-tracker-logo-ai-generated.png";

const Sidebar = () => {
    return (
        <header className="sidebar-container">
            <aside className="sidebar">
                <Link to="/home">
                    <div className="sidebar-logo-container">
                        <img
                            src={logo}
                            alt="The Poetry Submission Tracker Logo"
                            width="1024"
                            height="1024"
                            className="sidebar-logo"
                        />
                    </div>
                </Link>
                    <span className="sidebar-title">Poetry Submission Tracker</span>
                <nav>
                    <ul className="nav-menu">
                        <NavLink className="nav-link" to="/home">
                            <li className="nav-item">Home</li>
                        </NavLink>

                        <NavLink className="nav-link" to="/about">
                            <li className="nav-item">About</li>
                        </NavLink>

                        <NavLink className="nav-link" to="/journals">
                            <li className="nav-item">Journals</li>
                        </NavLink>

                        <NavLink className="nav-link" to="/collections">
                            <li className="nav-item">Collections</li>
                        </NavLink>
                    </ul>
                </nav>
            </aside>
        </header>
    );
};

export default Sidebar;
