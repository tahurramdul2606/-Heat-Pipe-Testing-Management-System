
import { useState } from "react";
import { Link } from "react-router-dom";

import {
    FiLayers,
    FiMaximize2,
    FiCalendar,
    FiArrowLeft,
    FiCheckCircle,
    FiInfo
} from "react-icons/fi";

import { apiRequest } from "../services/api";
import "../styles/CreateBatch.css";

function CreateBatch() {
    const [diameter, setDiameter] = useState("");
    const [createdBatch, setCreatedBatch] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const currentDate = new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    // Create batch through backend
    const handleSubmit = async (e) => {
        e.preventDefault();

        const diameterValue = Number(diameter);

        if (
            !diameter ||
            !Number.isFinite(diameterValue) ||
            diameterValue <= 0
        ) {
            setError("Please enter a valid pipe diameter.");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const response = await apiRequest("/batches", {
                method: "POST",
                body: JSON.stringify({
                    pipeDiameter: diameterValue
                })
            });

            setCreatedBatch(response);

        } catch (err) {
            setError(err.message || "Failed to create batch.");
        } finally {
            setLoading(false);
        }
    };

    const handleReset = () => {
        setDiameter("");
        setError("");
        setCreatedBatch(null);
    };

    // Successful creation screen
    if (createdBatch) {
        return (
            <div className="create-batch-page">
                <div className="batch-success-card">

                    <div className="success-icon">
                        <FiCheckCircle />
                    </div>

                    <h2>Batch Created Successfully!</h2>

                    <p>
                        Your batch has been saved successfully
                        to the database.
                    </p>

                    <div className="success-batch-details">
                        <div>
                            <span>Batch Number</span>
                            <strong>{createdBatch.batchNumber}</strong>
                        </div>

                        <div>
                            <span>Pipe Diameter</span>
                            <strong>{createdBatch.pipeDiameter} mm</strong>
                        </div>

                        <div>
                            <span>Creation Date</span>
                            <strong>
                                {formatDate(createdBatch.createdAt)}
                            </strong>
                        </div>
                    </div>

                    <div className="success-actions">
                        <button
                            className="create-submit-btn"
                            onClick={handleReset}
                        >
                            Create Another Batch
                        </button>

                        <Link
                            to="/batches"
                            className="create-cancel-btn"
                        >
                            View Batches
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="create-batch-page">

            {/* Page Header */}
            <section className="create-batch-header">
                <div>
                    <span className="create-page-label">
                        TESTING MANAGEMENT
                    </span>

                    <h1>Create New Batch</h1>

                    <p>
                        Create a new batch to start managing heat
                        pipes and their testing records.
                    </p>
                </div>

                <Link to="/batches" className="back-to-batches">
                    <FiArrowLeft />
                    Back to Batches
                </Link>
            </section>

            {/* Form Layout */}
            <div className="create-batch-layout">

                <section className="create-batch-form-panel">

                    <div className="form-panel-heading">
                        <div className="form-heading-icon">
                            <FiLayers />
                        </div>

                        <div>
                            <h2>Batch Information</h2>
                            <p>
                                Enter the basic details of your new batch.
                            </p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit}>

                        {/* Batch Number */}
                        <div className="form-field">
                            <label>Batch Number</label>

                            <div className="readonly-field">
                                <FiLayers />

                                <input
                                    type="text"
                                    value="Generated automatically"
                                    readOnly
                                />

                                <span className="auto-badge">AUTO</span>
                            </div>

                            <small>
                                The backend generates a unique batch number
                                when you create the batch.
                            </small>
                        </div>

                        {/* Diameter */}
                        <div className="form-field">

                            <label htmlFor="diameter">
                                Heat Pipe Diameter
                                <span className="required-star">*</span>
                            </label>

                            <div className="select-field">
                                <FiMaximize2 />

                                <input
                                    id="diameter"
                                    type="number"
                                    min="0.01"
                                    step="any"
                                    placeholder="Enter diameter in mm"
                                    value={diameter}
                                    onChange={(e) => {
                                        setDiameter(e.target.value);
                                        setError("");
                                    }}
                                    required
                                />

                                <span className="auto-badge">MM</span>
                            </div>

                            <small>
                                Enter the diameter shared by all heat pipes
                                in this batch.
                            </small>

                        </div>

                        {/* Creation Date */}
                        <div className="form-field">
                            <label>Creation Date</label>

                            <div className="readonly-field">
                                <FiCalendar />

                                <input
                                    type="text"
                                    value={currentDate}
                                    readOnly
                                />

                                <span className="auto-badge">AUTO</span>
                            </div>

                            <small>
                                The creation date is assigned automatically.
                            </small>
                        </div>

                        {/* Error */}
                        {error && (
                            <div className="form-error">
                                {error}
                            </div>
                        )}

                        {/* Form Actions */}
                        <div className="create-form-actions">

                            <button
                                type="button"
                                className="create-cancel-btn"
                                onClick={handleReset}
                                disabled={loading}
                            >
                                Reset
                            </button>

                            <button
                                type="submit"
                                className="create-submit-btn"
                                disabled={loading}
                            >
                                <FiLayers />
                                {loading ? "Creating Batch..." : "Create Batch"}
                            </button>

                        </div>
                    </form>
                </section>

                {/* Information Panel */}
                <aside className="batch-information-panel">

                    <div className="information-icon">
                        <FiInfo />
                    </div>

                    <h3>Before You Create a Batch</h3>

                    <p>
                        Keep the following points in mind while
                        creating a testing batch.
                    </p>

                    <div className="information-item">
                        <span>01</span>
                        <div>
                            <h4>Batch Number</h4>
                            <p>
                                A unique batch number will be assigned
                                automatically.
                            </p>
                        </div>
                    </div>

                    <div className="information-item">
                        <span>02</span>
                        <div>
                            <h4>Pipe Diameter</h4>
                            <p>
                                A batch contains heat pipes with the
                                same diameter.
                            </p>
                        </div>
                    </div>

                    <div className="information-item">
                        <span>03</span>
                        <div>
                            <h4>Pipe Numbering</h4>
                            <p>
                                Pipe numbering starts from 1 in every
                                new batch.
                            </p>
                        </div>
                    </div>

                    <div className="information-item">
                        <span>04</span>
                        <div>
                            <h4>Testing Specifications</h4>
                            <p>
                                Pipe thickness, angle, filling quantity
                                and wick material will be entered
                                individually for each heat pipe.
                            </p>
                        </div>
                    </div>

                </aside>
            </div>
        </div>
    );
}

export default CreateBatch;
