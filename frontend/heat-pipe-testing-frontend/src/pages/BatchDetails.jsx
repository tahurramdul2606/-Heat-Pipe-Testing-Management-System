
import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";

import {
    FiLayers,
    FiPlus,
    FiArrowLeft,
    FiEye,
    FiSearch,
    FiX,
    FiCalendar
} from "react-icons/fi";

import { apiRequest } from "../services/api";
import "../styles/BatchDetails.css";

function BatchDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [batch, setBatch] = useState(null);
    const [pipes, setPipes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [showModal, setShowModal] = useState(false);
    const [selectedPipe, setSelectedPipe] = useState(null);
    const [saving, setSaving] = useState(false);

    const [formData, setFormData] = useState({
        thickness: "",
        liquidQuantity: "",
        wickMaterial: "MESH",
        innerWallThickness: ""
    });

    const [formError, setFormError] = useState("");

    // Fetch batch, pipes and test counts
    useEffect(() => {
        const fetchBatchDetails = async () => {
            try {
                setLoading(true);
                setError("");

                const [batchData, pipeData] = await Promise.all([
                    apiRequest(`/batches/${id}`),
                    apiRequest(`/batches/${id}/pipes`)
                ]);

                const pipesWithTests = await Promise.all(
                    pipeData.map(async (pipe) => {
                        const tests = await apiRequest(
                            `/pipes/${pipe.pipeId}/tests`
                        );

                        return {
                            id: pipe.pipeId,
                            pipeNo: pipe.pipeNumber,
                            thickness: pipe.pipeThickness,
                            liquidQuantity: pipe.liquidQuantityMl,
                            wickMaterial: pipe.wickMaterial,
                            innerWallThickness: pipe.innerWallThickness,
                            tests: tests.length
                        };
                    })
                );

                setBatch(batchData);
                setPipes(pipesWithTests);

            } catch (err) {
                setError(err.message || "Failed to load batch details.");
            } finally {
                setLoading(false);
            }
        };

        fetchBatchDetails();
    }, [id]);

    // Summary
    const totalTests = pipes.reduce(
        (total, pipe) => total + pipe.tests,
        0
    );

    const filteredPipes = pipes.filter(pipe =>
        `PIPE-${pipe.pipeNo}`
            .toLowerCase()
            .includes(search.toLowerCase().trim())
    );

    const nextPipeNumber = pipes.length > 0
        ? Math.max(...pipes.map(pipe => pipe.pipeNo)) + 1
        : 1;

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        setFormError("");
    };

    // Add heat pipe through backend
    const handleAddPipe = async (e) => {
        e.preventDefault();

        const thickness = Number(formData.thickness);
        const liquidQuantity = Number(formData.liquidQuantity);
        const innerWallThickness = Number(formData.innerWallThickness);

        if (
            !Number.isFinite(thickness) || thickness <= 0 ||
            !Number.isFinite(liquidQuantity) || liquidQuantity <= 0 ||
            !Number.isFinite(innerWallThickness) || innerWallThickness <= 0
        ) {
            setFormError(
                "Please enter valid positive values for all specifications."
            );
            return;
        }

        try {
            setSaving(true);
            setFormError("");

            const response = await apiRequest(`/batches/${id}/pipes`, {
                method: "POST",
                body: JSON.stringify({
                    pipeThickness: thickness,
                    liquidQuantityMl: liquidQuantity,
                    wickMaterial: formData.wickMaterial,
                    innerWallThickness: innerWallThickness
                })
            });

            const newPipe = {
                id: response.pipeId,
                pipeNo: response.pipeNumber,
                thickness: response.pipeThickness,
                liquidQuantity: response.liquidQuantityMl,
                wickMaterial: response.wickMaterial,
                innerWallThickness: response.innerWallThickness,
                tests: 0
            };

            setPipes(prev => [...prev, newPipe]);

            setFormData({
                thickness: "",
                liquidQuantity: "",
                wickMaterial: "MESH",
                innerWallThickness: ""
            });

            setShowModal(false);

        } catch (err) {
            setFormError(err.message || "Failed to add heat pipe.");
        } finally {
            setSaving(false);
        }
    };

    const closeModal = () => {
        if (saving) return;

        setShowModal(false);
        setFormError("");
    };

    const displayWickMaterial = (material) => {
        if (!material) return "—";

        return material.charAt(0) + material.slice(1).toLowerCase();
    };

    // Loading state
    if (loading) {
        return (
            <div className="batch-details-page">
                <p>Loading batch details...</p>
            </div>
        );
    }

    // Error state
    if (error || !batch) {
        return (
            <div className="batch-details-page">
                <h2>Unable to load batch</h2>
                <p>{error || "Batch not found."}</p>

                <Link to="/batches" className="details-back-btn">
                    <FiArrowLeft />
                    Back to Batches
                </Link>
            </div>
        );
    }

    return (
        <div className="batch-details-page">

            {/* Header */}
            <section className="details-header">
                <div>
                    <span className="details-label">
                        TESTING MANAGEMENT
                    </span>

                    <h1>Batch Details</h1>

                    <p>
                        Manage heat pipes and view their testing information.
                    </p>
                </div>

                <Link to="/batches" className="details-back-btn">
                    <FiArrowLeft />
                    Back to Batches
                </Link>
            </section>

            {/* Batch Information */}
            <section className="batch-overview-panel">
                <div className="batch-overview-heading">
                    <div className="batch-overview-icon">
                        <FiLayers />
                    </div>

                    <div>
                        <h2>{batch.batchNumber}</h2>
                        <span>Heat Pipe Testing Batch</span>
                    </div>
                </div>

                <div className="batch-overview-stats">
                    <div>
                        <span>Pipe Diameter</span>
                        <strong>{batch.pipeDiameter} mm</strong>
                    </div>

                    <div>
                        <span>Total Heat Pipes</span>
                        <strong>{pipes.length}</strong>
                    </div>

                    <div>
                        <span>Total Test Records</span>
                        <strong>{totalTests}</strong>
                    </div>

                    <div>
                        <span>Created Date</span>
                        <strong>
                            <FiCalendar />
                            {formatDate(batch.createdAt)}
                        </strong>
                    </div>
                </div>
            </section>

            {/* Heat Pipe Section */}
            <section className="heat-pipe-panel">
                <div className="heat-pipe-heading">
                    <div>
                        <h2>Heat Pipes</h2>
                        <p>
                            Manage individual heat pipes in this batch.
                        </p>
                    </div>

                    <button
                        className="add-pipe-btn"
                        onClick={() => setShowModal(true)}
                    >
                        <FiPlus />
                        Add Heat Pipe
                    </button>
                </div>

                {/* Search */}
                <div className="pipe-search">
                    <FiSearch />

                    <input
                        type="text"
                        placeholder="Search by pipe number..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    {search && (
                        <button
                            type="button"
                            onClick={() => setSearch("")}
                        >
                            <FiX />
                        </button>
                    )}
                </div>

                {/* Table */}
                <div className="pipe-table-wrapper">
                    <table className="pipe-table">
                        <thead>
                            <tr>
                                <th>Pipe Number</th>
                                <th>Thickness</th>
                                <th>Liquid Quantity</th>
                                <th>Wick Material</th>
                                <th>Inner Wall Thickness</th>
                                <th>Test Records</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredPipes.length > 0 ? (
                                filteredPipes.map(pipe => (
                                    <tr key={pipe.id}>
                                        <td>
                                            <strong>PIPE-{pipe.pipeNo}</strong>
                                        </td>

                                        <td>{pipe.thickness} mm</td>

                                        <td>{pipe.liquidQuantity}</td>

                                        <td>
                                            <span
                                                className={`wick-badge ${pipe.wickMaterial.toLowerCase()}`}
                                            >
                                                {displayWickMaterial(pipe.wickMaterial)}
                                            </span>
                                        </td>

                                        <td>{pipe.innerWallThickness} mm</td>

                                        <td>
                                            <span className="test-count">
                                                {pipe.tests}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="pipe-view-btn"
                                                title="View pipe specifications"
                                                onClick={() => setSelectedPipe(pipe)}
                                            >
                                                <FiEye />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="pipe-empty">
                                        {pipes.length === 0
                                            ? "No heat pipes added yet."
                                            : "No heat pipes found."}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Footer */}
                <div className="pipe-table-footer">
                    Showing {filteredPipes.length} of {pipes.length} heat pipes
                </div>
            </section>

            {/* Add Heat Pipe Modal */}
            {showModal && (
                <div
                    className="pipe-modal-overlay"
                    onMouseDown={(e) => {
                        if (e.target === e.currentTarget) closeModal();
                    }}
                >
                    <div className="pipe-modal">
                        <div className="pipe-modal-header">
                            <div>
                                <h2>Add Heat Pipe</h2>
                                <p>
                                    Enter the specifications for the new heat pipe.
                                </p>
                            </div>

                            <button
                                className="modal-close-btn"
                                onClick={closeModal}
                                type="button"
                                aria-label="Close"
                            >
                                <FiX />
                            </button>
                        </div>

                        <div className="pipe-number-preview">
                            <span>Pipe Number</span>
                            <strong>PIPE-{nextPipeNumber}</strong>
                            <small>Automatically assigned</small>
                        </div>

                        <form onSubmit={handleAddPipe}>
                            <div className="pipe-form-grid">

                                <div className="pipe-form-field">
                                    <label>Pipe Thickness (mm) *</label>

                                    <input
                                        type="number"
                                        name="thickness"
                                        min="0.001"
                                        step="any"
                                        placeholder="Enter thickness"
                                        value={formData.thickness}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="pipe-form-field">
                                    <label>Liquid Quantity Filled *</label>

                                    <input
                                        type="number"
                                        name="liquidQuantity"
                                        min="0.001"
                                        step="any"
                                        placeholder="Enter quantity"
                                        value={formData.liquidQuantity}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="pipe-form-field">
                                    <label>Inner Wall Thickness (mm) *</label>

                                    <input
                                        type="number"
                                        name="innerWallThickness"
                                        min="0.001"
                                        step="any"
                                        placeholder="Enter ID thickness"
                                        value={formData.innerWallThickness}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="pipe-form-field">
                                    <label>Wick Material *</label>

                                    <div className="wick-radio-group">
                                        <label>
                                            <input
                                                type="radio"
                                                name="wickMaterial"
                                                value="MESH"
                                                checked={formData.wickMaterial === "MESH"}
                                                onChange={handleChange}
                                            />
                                            Mesh
                                        </label>

                                        <label>
                                            <input
                                                type="radio"
                                                name="wickMaterial"
                                                value="POWDER"
                                                checked={formData.wickMaterial === "POWDER"}
                                                onChange={handleChange}
                                            />
                                            Powder
                                        </label>
                                    </div>
                                </div>
                            </div>

                            {formError && (
                                <div className="pipe-form-error">
                                    {formError}
                                </div>
                            )}

                            <div className="pipe-modal-actions">
                                <button
                                    type="button"
                                    className="pipe-cancel-btn"
                                    onClick={closeModal}
                                    disabled={saving}
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="add-pipe-btn"
                                    disabled={saving}
                                >
                                    <FiPlus />
                                    {saving ? "Saving..." : "Add Heat Pipe"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Pipe Specification Details */}
            {selectedPipe && (
                <div className="pipe-modal-overlay">
                    <div className="pipe-modal">
                        <div className="pipe-modal-header">
                            <div>
                                <h2>PIPE-{selectedPipe.pipeNo}</h2>
                                <p>Heat pipe specifications</p>
                            </div>

                            <button
                                className="modal-close-btn"
                                onClick={() => setSelectedPipe(null)}
                                aria-label="Close"
                            >
                                <FiX />
                            </button>
                        </div>

                        <div className="pipe-specification-list">
                            <div>
                                <span>Pipe Thickness</span>
                                <strong>{selectedPipe.thickness} mm</strong>
                            </div>

                            <div>
                                <span>Liquid Quantity Filled</span>
                                <strong>{selectedPipe.liquidQuantity}</strong>
                            </div>

                            <div>
                                <span>Wick Material</span>
                                <strong>
                                    {displayWickMaterial(selectedPipe.wickMaterial)}
                                </strong>
                            </div>

                            <div>
                                <span>Inner Wall Thickness</span>
                                <strong>{selectedPipe.innerWallThickness} mm</strong>
                            </div>

                            <div>
                                <span>Total Test Records</span>
                                <strong>{selectedPipe.tests}</strong>
                            </div>
                        </div>

                        <div className="pipe-modal-actions">
                            <button
                                className="pipe-cancel-btn"
                                onClick={() => setSelectedPipe(null)}
                            >
                                Close
                            </button>

                            <button
                                className="add-pipe-btn"
                                onClick={() =>
                                    navigate(
                                        `/batches/${id}/pipes/${selectedPipe.id}/add-test`
                                    )
                                }
                            >
                                <FiPlus />
                                Add Testing Data
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default BatchDetails;
