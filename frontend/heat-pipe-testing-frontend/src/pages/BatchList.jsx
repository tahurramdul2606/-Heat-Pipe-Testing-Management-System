
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
    FiLayers,
    FiThermometer,
    FiMaximize2,
    FiPlus,
    FiSearch,
    FiEye,
    FiChevronLeft,
    FiChevronRight,
    FiX
} from "react-icons/fi";

import { apiRequest } from "../services/api";
import "../styles/BatchList.css";

function BatchList() {
    const [batches, setBatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [diameter, setDiameter] = useState("all");
    const [sortOrder, setSortOrder] = useState("newest");
    const [currentPage, setCurrentPage] = useState(1);

    const itemsPerPage = 5;

    // Fetch batches and their pipe/test counts
    useEffect(() => {
        const fetchBatches = async () => {
            try {
                setLoading(true);
                setError("");

                const batchData = await apiRequest("/batches");

                const batchesWithCounts = await Promise.all(
                    batchData.map(async (batch) => {
                        const [pipes, tests] = await Promise.all([
                            apiRequest(`/batches/${batch.batchId}/pipes`),
                            apiRequest(`/batches/${batch.batchId}/tests`)
                        ]);

                        return {
                            id: batch.batchId,
                            batchNo: batch.batchNumber,
                            diameter: Number(batch.pipeDiameter),
                            pipes: pipes.length,
                            tests: tests.length,
                            date: batch.createdAt
                        };
                    })
                );

                setBatches(batchesWithCounts);
            } catch (err) {
                setError(err.message || "Failed to load batches.");
            } finally {
                setLoading(false);
            }
        };

        fetchBatches();
    }, []);

    // Summary statistics
    const totalBatches = batches.length;

    const totalPipes = batches.reduce(
        (total, batch) => total + batch.pipes,
        0
    );

    const uniqueDiameters = new Set(
        batches.map(batch => batch.diameter)
    ).size;

    // Search, filter and sorting
    const filteredBatches = useMemo(() => {
        let result = batches.filter(batch => {
            const matchesSearch = batch.batchNo
                .toLowerCase()
                .includes(search.toLowerCase().trim());

            const matchesDiameter =
                diameter === "all" ||
                batch.diameter.toString() === diameter;

            return matchesSearch && matchesDiameter;
        });

        result.sort((a, b) => {
            if (sortOrder === "newest") return b.id - a.id;
            if (sortOrder === "oldest") return a.id - b.id;
            if (sortOrder === "diameter") {
                return a.diameter - b.diameter;
            }
            return 0;
        });

        return result;
    }, [batches, search, diameter, sortOrder]);

    // Pagination
    const totalPages = Math.ceil(
        filteredBatches.length / itemsPerPage
    );

    const startIndex = (currentPage - 1) * itemsPerPage;

    const displayedBatches = filteredBatches.slice(
        startIndex,
        startIndex + itemsPerPage
    );

    // Format date
    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    // Reset filters
    const resetFilters = () => {
        setSearch("");
        setDiameter("all");
        setSortOrder("newest");
        setCurrentPage(1);
    };

    return (
        <div className="batch-management-page">

            {/* Page Header */}
            <section className="batch-page-header">
                <div>
                    <span className="batch-page-label">
                        TESTING MANAGEMENT
                    </span>
                    <h1>Batch Management</h1>
                    <p>
                        View, search and manage all your heat pipe
                        testing batches.
                    </p>
                </div>

                <Link to="/create-batch" className="batch-create-btn">
                    <FiPlus />
                    Create New Batch
                </Link>
            </section>

            {/* Summary Cards */}
            <section className="batch-summary-grid">
                <div className="batch-summary-card">
                    <div className="batch-summary-icon purple">
                        <FiLayers />
                    </div>
                    <div>
                        <span>Total Batches</span>
                        <h3>{loading ? "..." : totalBatches}</h3>
                        <p>Created testing batches</p>
                    </div>
                </div>

                <div className="batch-summary-card">
                    <div className="batch-summary-icon orange">
                        <FiMaximize2 />
                    </div>
                    <div>
                        <span>Pipe Diameters</span>
                        <h3>{loading ? "..." : uniqueDiameters}</h3>
                        <p>Different diameter sizes</p>
                    </div>
                </div>

                <div className="batch-summary-card">
                    <div className="batch-summary-icon blue">
                        <FiThermometer />
                    </div>
                    <div>
                        <span>Total Heat Pipes</span>
                        <h3>{loading ? "..." : totalPipes}</h3>
                        <p>Pipes across all batches</p>
                    </div>
                </div>
            </section>

            {/* Batch Table Panel */}
            <section className="batch-list-panel">
                <div className="batch-list-heading">
                    <div>
                        <h2>All Batches</h2>
                        <p>
                            Browse and manage your testing batches
                        </p>
                    </div>

                    <span className="batch-count">
                        {filteredBatches.length} Batches
                    </span>
                </div>

                {/* Search and Filters */}
                <div className="batch-filters">
                    <div className="batch-search">
                        <FiSearch />

                        <input
                            type="text"
                            placeholder="Search batch number..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setCurrentPage(1);
                            }}
                        />

                        {search && (
                            <button
                                type="button"
                                onClick={() => {
                                    setSearch("");
                                    setCurrentPage(1);
                                }}
                                aria-label="Clear search"
                            >
                                <FiX />
                            </button>
                        )}
                    </div>

                    <div className="batch-filter-controls">
                        <select
                            value={diameter}
                            onChange={(e) => {
                                setDiameter(e.target.value);
                                setCurrentPage(1);
                            }}
                            aria-label="Filter by diameter"
                        >
                            <option value="all">All Diameters</option>
                            <option value="6">6 mm</option>
                            <option value="8">8 mm</option>
                            <option value="10">10 mm</option>
                            <option value="12">12 mm</option>
                        </select>

                        <select
                            value={sortOrder}
                            onChange={(e) => setSortOrder(e.target.value)}
                            aria-label="Sort batches"
                        >
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                            <option value="diameter">Diameter</option>
                        </select>

                        <button
                            className="batch-reset-btn"
                            onClick={resetFilters}
                            type="button"
                        >
                            <FiX />
                            Reset
                        </button>
                    </div>
                </div>

                {/* Loading and Error States */}
                {loading && (
                    <div className="batch-empty-state">
                        Loading batches...
                    </div>
                )}

                {!loading && error && (
                    <div className="batch-empty-state">
                        <h4>Unable to load batches</h4>
                        <p>{error}</p>
                    </div>
                )}

                {/* Table */}
                {!loading && !error && (
                    <div className="batch-table-wrapper">
                        <table className="batch-management-table">
                            <thead>
                                <tr>
                                    <th>Batch Number</th>
                                    <th>Pipe Diameter</th>
                                    <th>Heat Pipes</th>
                                    <th>Test Records</th>
                                    <th>Created Date</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {displayedBatches.length > 0 ? (
                                    displayedBatches.map(batch => (
                                        <tr key={batch.id}>
                                            <td>
                                                <span className="batch-id">
                                                    {batch.batchNo}
                                                </span>
                                            </td>

                                            <td>
                                                <span className="diameter-badge">
                                                    {batch.diameter} mm
                                                </span>
                                            </td>

                                            <td>{batch.pipes}</td>
                                            <td>{batch.tests}</td>
                                            <td>{formatDate(batch.date)}</td>

                                            <td>
                                                <Link
                                                    to={`/batches/${batch.id}`}
                                                    className="batch-view-btn"
                                                    title="View batch details"
                                                    aria-label={`View ${batch.batchNo}`}
                                                >
                                                    <FiEye />
                                                </Link>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="batch-empty-state"
                                        >
                                            <FiSearch />
                                            <h4>No batches found</h4>
                                            <p>
                                                Try changing your search or filters.
                                            </p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Pagination */}
                {!loading && !error && (
                    <div className="batch-pagination">
                        <span className="pagination-info">
                            {filteredBatches.length > 0
                                ? `Showing ${startIndex + 1}-${Math.min(
                                    startIndex + itemsPerPage,
                                    filteredBatches.length
                                )} of ${filteredBatches.length} batches`
                                : "Showing 0 batches"}
                        </span>

                        <div className="pagination-controls">
                            <button
                                type="button"
                                disabled={currentPage === 1}
                                onClick={() =>
                                    setCurrentPage(page => page - 1)
                                }
                                aria-label="Previous page"
                            >
                                <FiChevronLeft />
                            </button>

                            <span>
                                {totalPages === 0 ? 0 : currentPage}
                                {" / "}
                                {totalPages}
                            </span>

                            <button
                                type="button"
                                disabled={
                                    currentPage === totalPages ||
                                    totalPages === 0
                                }
                                onClick={() =>
                                    setCurrentPage(page => page + 1)
                                }
                                aria-label="Next page"
                            >
                                <FiChevronRight />
                            </button>
                        </div>
                    </div>
                )}
            </section>
        </div>
    );
}

export default BatchList;
