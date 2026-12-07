
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../services/api";
import {
    FiLayers,
    FiThermometer,
    FiClipboard,
    FiCalendar,
    FiPlus,
    FiArrowUpRight,
    FiArrowRight,
    FiActivity,
    FiClock,
    FiEye,
    FiFileText
} from "react-icons/fi";

import "../styles/Dashboard.css";

function Dashboard() {
    const [statistics, setStatistics] = useState([]);
    const [recentBatches, setRecentBatches] = useState([]);
    const [recentActivities, setRecentActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setLoading(true);
                setError("");

                const batches = await apiRequest("/batches");

                const batchDetails = await Promise.all(
                    batches.map(async (batch) => {
                        const [pipes, tests] = await Promise.all([
                            apiRequest(`/batches/${batch.batchId}/pipes`),
                            apiRequest(`/batches/${batch.batchId}/tests`)
                        ]);

                        return {
                            id: batch.batchId,
                            batchNo: batch.batchNumber,
                            diameter: `${batch.pipeDiameter} mm`,
                            pipes: pipes.length,
                            tests: tests.length,
                            date: batch.createdAt,
                            testRecords: tests
                        };
                    })
                );

                const flattenedTests = batchDetails.flatMap(
                    batch => batch.testRecords
                );

                const testActivities = flattenedTests.map((test) => ({
                    id: `test-${test.testId}`,
                    title: "Testing record added",
                    detail: `${test.batchNumber} · Pipe No. ${test.pipeNumber}`,
                    date: test.testedAt,
                    icon: <FiThermometer />
                }));

                const batchActivities = batches.map((batch) => ({
                    id: `batch-${batch.batchId}`,
                    title: "New batch created",
                    detail: `${batch.batchNumber} · ${batch.pipeDiameter} mm`,
                    date: batch.createdAt,
                    icon: <FiLayers />
                }));

                const activities = [...testActivities, ...batchActivities]
                    .filter((activity) => activity.date)
                    .sort((a, b) => new Date(b.date) - new Date(a.date))
                    .slice(0, 5);

                setRecentActivities(
                    activities.map((activity) => ({
                        ...activity,
                        time: new Date(activity.date).toLocaleString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit"
                        })
                    }))
                );

                const latestTest = flattenedTests
                    .filter(test => test.testedAt)
                    .sort(
                        (a, b) =>
                            new Date(b.testedAt) - new Date(a.testedAt)
                    )[0];

                setStatistics([
                    {
                        title: "Total Batches",
                        value: batches.length,
                        description: "All created batches",
                        icon: <FiLayers />,
                        color: "purple"
                    },
                    {
                        title: "Total Heat Pipes",
                        value: batchDetails.reduce(
                            (sum, batch) => sum + batch.pipes,
                            0
                        ),
                        description: "All registered heat pipes",
                        icon: <FiThermometer />,
                        color: "orange"
                    },
                    {
                        title: "Test Records",
                        value: flattenedTests.length,
                        description: "Total testing records",
                        icon: <FiClipboard />,
                        color: "blue"
                    },
                    {
                        title: "Latest Testing",
                        value: latestTest
                            ? new Date(latestTest.testedAt).toLocaleDateString(
                                "en-IN",
                                { day: "2-digit", month: "short" }
                            )
                            : "—",
                        description: "Most recent test date",
                        icon: <FiCalendar />,
                        color: "green"
                    }
                ]);

                setRecentBatches(
                    batchDetails
                        .sort(
                            (a, b) =>
                                new Date(b.date) - new Date(a.date)
                        )
                        .slice(0, 5)
                );

            } catch (err) {
                setError(
                    err.message || "Failed to load dashboard information."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);
    return (
        <div className="dashboard-page">

            {/* Welcome Section */}
            <section className="dashboard-welcome">

                <div className="welcome-text">
                    <span className="welcome-label">
                        ENGINEERING TESTING MANAGEMENT
                    </span>

                    <h1>Welcome to HeatPipe</h1>

                    <p>
                        Monitor your heat pipe testing activities,
                        manage batches and track experimental results.
                    </p>
                </div>

                <Link to="/create-batch" className="primary-action">
                    <FiPlus />
                    Create New Batch
                </Link>

            </section>

            {loading && (
                <div className="dashboard-status">
                    Loading dashboard data...
                </div>
            )}

            {error && (
                <div className="dashboard-error">
                    {error}
                </div>
            )}
            {/* Statistics Section */}
            <section className="statistics-section">

                <div className="section-heading">
                    <div>
                        <h2>Overview</h2>
                        <p>Summary of your testing activities</p>
                    </div>
                </div>

                <div className="statistics-grid">

                    {statistics.map((item, index) => (
                        <div className="stat-card" key={index}>

                            <div className="stat-card-top">
                                <div className={`stat-icon ${item.color}`}>
                                    {item.icon}
                                </div>

                                <FiArrowUpRight className="stat-arrow" />
                            </div>

                            <div className="stat-info">
                                <span>{item.title}</span>
                                <h3>{item.value}</h3>
                                <p>{item.description}</p>
                            </div>

                        </div>
                    ))}

                </div>
            </section>

            {/* Recent Batches and Activity */}
            <section className="dashboard-bottom">

                {/* Recent Batches */}
                <div className="dashboard-panel recent-batches-panel">

                    <div className="panel-header">
                        <div>
                            <h2>Recent Batches</h2>
                            <p>Recently created testing batches</p>
                        </div>

                        <Link to="/batches" className="view-all-link">
                            View All <FiArrowRight />
                        </Link>
                    </div>

                    <div className="table-responsive">
                        <table className="batch-table">

                            <thead>
                                <tr>
                                    <th>Batch Number</th>
                                    <th>Diameter</th>
                                    <th>Heat Pipes</th>
                                    <th>Test Records</th>
                                    <th>Created Date</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {recentBatches.length > 0 ? (
                                    recentBatches.map((batch) => (
                                        <tr key={batch.id}>
                                            <td>
                                                <span className="batch-number">
                                                    {batch.batchNo}
                                                </span>
                                            </td>

                                            <td>{batch.diameter}</td>
                                            <td>{batch.pipes}</td>
                                            <td>{batch.tests}</td>

                                            <td>
                                                {batch.date
                                                    ? new Date(batch.date).toLocaleDateString("en-IN", {
                                                        day: "2-digit",
                                                        month: "short",
                                                        year: "numeric"
                                                    })
                                                    : "—"}
                                            </td>

                                            <td>
                                                <Link
                                                    to={`/batches/${batch.id}`}
                                                    className="table-action"
                                                    title="View Batch"
                                                >
                                                    <FiEye />
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="empty-table-message">
                                            No batches created yet.
                                        </td>
                                    </tr>
                                )}
                            </tbody>

                        </table>
                    </div>

                    <div className="panel-footer">
                        Showing latest 5 batches
                    </div>

                </div>

                {/* Recent Activity */}
                <div className="dashboard-panel activity-panel">

                    <div className="panel-header">
                        <div>
                            <h2>Recent Activity</h2>
                            <p>Latest testing updates</p>
                        </div>

                        <FiActivity className="activity-header-icon" />
                    </div>

                    <div className="activity-list">

                        {recentActivities.length > 0 ? (
                            recentActivities.map((activity) => (
                                <div className="activity-item" key={activity.id}>

                                    <div className="activity-icon">
                                        {activity.icon}
                                    </div>

                                    <div className="activity-details">
                                        <h4>{activity.title}</h4>
                                        <p>{activity.detail}</p>

                                        <span>
                                            <FiClock />
                                            {activity.time}
                                        </span>
                                    </div>

                                </div>
                            ))
                        ) : (
                            <p className="empty-activity-message">
                                No recent activities available.
                            </p>
                        )}

                    </div>

                </div>

            </section>

            {/* Quick Actions */}
            <section className="quick-actions-section">

                <div className="section-heading">
                    <div>
                        <h2>Quick Actions</h2>
                        <p>Commonly used operations</p>
                    </div>
                </div>

                <div className="quick-actions-grid">

                    <Link to="/create-batch" className="quick-action-card">
                        <div className="quick-action-icon purple">
                            <FiPlus />
                        </div>

                        <div>
                            <h3>Create New Batch</h3>
                            <p>Start a new heat pipe testing batch</p>
                        </div>

                        <FiArrowRight className="quick-action-arrow" />
                    </Link>

                    <Link to="/batches" className="quick-action-card">
                        <div className="quick-action-icon orange">
                            <FiLayers />
                        </div>

                        <div>
                            <h3>View All Batches</h3>
                            <p>Browse and manage existing batches</p>
                        </div>

                        <FiArrowRight className="quick-action-arrow" />
                    </Link>

                    <Link to="/reports" className="quick-action-card">
                        <div className="quick-action-icon blue">
                            <FiFileText />
                        </div>

                        <div>
                            <h3>Testing Records</h3>
                            <p>Explore heat pipe testing history</p>
                        </div>

                        <FiArrowRight className="quick-action-arrow" />
                    </Link>

                </div>

            </section>

        </div>
    );
}

export default Dashboard;
