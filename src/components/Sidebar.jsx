import { Link } from "react-router";

const Sidebar = () => {
    return (
        <nav className="sidebar">
            <p>Add Logo Here</p>
            <ul>
                <li><Link to="/journals">Journals</Link></li>
                <li><Link to="/collections">Collections</Link></li>
            </ul>
        </nav>
    );
};

export default Sidebar;
