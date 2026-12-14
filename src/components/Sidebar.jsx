import "./sidebar.css";
import { Link, NavLink } from "react-router";

const Sidebar = () => {
    return (
        <header className="sidebar-container">
            <aside className="sidebar">
                <div className="sidebar-logo">
                    <p>Add Logo Image Here</p>
                </div>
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
