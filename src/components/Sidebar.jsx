import "./sidebar.css";
import { Link } from "react-router";

const Sidebar = () => {
    return (
        <div className="sidebar-container">
            <aside className="sidebar">
                <div className="sidebar-logo">
                    <p>Add Logo Image Here</p>
                </div>
                <nav className="sidebar-nav">
                    <Link className="nav-item active" to="/home">
                        Home
                    </Link>
                    <Link className="nav-item" to="/journals">
                        Journals
                    </Link>
                    <Link className="nav-item" to="/collections">
                        Collections
                    </Link>
                </nav>
            </aside>
        </div>
    );
};

export default Sidebar;
