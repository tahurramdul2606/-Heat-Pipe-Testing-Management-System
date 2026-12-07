
import { NavLink } from "react-router-dom";
import {
    FiGrid,
    FiLayers,
    FiPlusCircle,
    FiFileText,
    FiThermometer
} from "react-icons/fi";

import "../styles/Sidebar.css";

function Sidebar() {
    return (
        <aside className="sidebar">

            <div className="sidebar-brand">
                <div className="brand-icon">
                    <FiThermometer />
                </div>

                <div>
                    <h3>HeatPipe</h3>
                    <span>Testing Management</span>
                </div>
            </div>

            <div className="sidebar-section">
                <p className="sidebar-label">MAIN MENU</p>

                <nav className="sidebar-nav">

                    <NavLink to="/" end className={({ isActive }) =>
                        isActive ? "nav-item active" : "nav-item"
                    }>
                        <FiGrid />
                        <span>Dashboard</span>
                    </NavLink>

                    <NavLink to="/batches" className={({ isActive }) =>
                        isActive ? "nav-item active" : "nav-item"
                    }>
                        <FiLayers />
                        <span>Batch Management</span>
                    </NavLink>

                    <NavLink to="/create-batch" className={({ isActive }) =>
                        isActive ? "nav-item active" : "nav-item"
                    }>
                        <FiPlusCircle />
                        <span>Create Batch</span>
                    </NavLink>

                </nav>
            </div>

            <div className="sidebar-section">
                <p className="sidebar-label">REPORTS</p>

                <nav className="sidebar-nav">
                    <NavLink to="/reports" className={({ isActive }) =>
                        isActive ? "nav-item active" : "nav-item"
                    }>
                        <FiFileText />
                        <span>Testing Reports</span>
                    </NavLink>
                </nav>
            </div>

            <div className="sidebar-footer">
                <div className="sidebar-footer-line"></div>
                <p>Heat Pipe Testing System</p>
                <span>Engineering Management</span>
            </div>

        </aside>
    );
}

export default Sidebar;
