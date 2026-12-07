
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
    FiArrowLeft,
    FiClipboard,
    FiThermometer,
    FiZap,
    FiClock,
    FiCalendar,
    FiSave
} from "react-icons/fi";

import { apiRequest } from "../services/api";
import "../styles/AddTestingData.css";

function AddTestingData() {
    const { batchId, pipeId } = useParams();

    const getCurrentDateTime = () => {
        const now = new Date();
        const offset = now.getTimezoneOffset();

        return new Date(now.getTime() - offset * 60000)
            .toISOString()
            .slice(0, 16);
    };

    const [batch, setBatch] = useState(null);
    const [pipe, setPipe] = useState(null);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState(null);

    const [formData, setFormData] = useState({
        testDateTime: getCurrentDateTime(),
        power: "",
        angle: "",
        voltage: "",
        current: "",
        t1: "",
        t2: "",
        t3: "",
        deltaT: "",
        duration: ""
    });

    // Fetch actual batch and pipe information
    useEffect(() => {
        const fetchTestingInformation = async () => {
            try {
                setLoading(true);
                setError("");

                const [batchData, pipeData] = await Promise.all([
                    apiRequest(`/batches/${batchId}`),
                    apiRequest(`/pipes/${pipeId}`)
                ]);

                if (Number(pipeData.batchId) !== Number(batchId)) {
                    throw new Error(
                        "This heat pipe does not belong to the selected batch."
                    );
                }

                setBatch(batchData);
                setPipe(pipeData);

            } catch (err) {
                setError(
                    err.message || "Failed to load testing information."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchTestingInformation();
    }, [batchId, pipeId]);

    // Live temperature difference
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => {
            const updated = {
                ...prev,
                [name]: value
            };

            if (name === "t1" || name === "t2") {
                updated.deltaT =
                    updated.t1 !== "" && updated.t2 !== ""
                        ? (
                            Number(updated.t1) -
                            Number(updated.t2)
                        ).toFixed(2)
                        : "";
            }

            return updated;
        });

        setError("");
        setSuccess(null);
    };

    // Save testing record
    const handleSubmit = async (e) => {
        e.preventDefault();

        const requiredFields = [
            "testDateTime",
            "power",
            "angle",
            "voltage",
            "current",
            "t1",
            "t2",
            "t3",
            "duration"
        ];

        const missingField = requiredFields.find(
            field => formData[field].trim() === ""
        );

        if (missingField) {
            setError("Please complete all testing fields.");
            return;
        }

        const numericFields = [
            "power",
            "angle",
            "voltage",
            "current",
            "t1",
            "t2",
            "t3",
            "duration"
        ];

        const hasInvalidNumber = numericFields.some(
            field => !Number.isFinite(Number(formData[field]))
        );

        if (
            hasInvalidNumber ||
            Number(formData.power) <= 0 ||
            Number(formData.duration) <= 0
        ) {
            setError(
                "Please enter valid numerical values. Power and duration must be greater than zero."
            );
            return;
        }

        try {
            setSaving(true);
            setError("");
            setSuccess(null);

            const response = await apiRequest(
                `/batches/${batchId}/tests`,
                {
                    method: "POST",
                    body: JSON.stringify({
                        pipeId: Number(pipeId),
                        angle: Number(formData.angle),
                        powerW: Number(formData.power),
                        voltageV: Number(formData.voltage),
                        currentA: Number(formData.current),
                        hotSideT1: Number(formData.t1),
                        coldSideT2: Number(formData.t2),
                        ambientT3: Number(formData.t3),
                        durationMinutes: Number(formData.duration),
                        testedAt: formData.testDateTime
                    })
                }
            );

            setSuccess(response);

        } catch (err) {
            setError(err.message || "Failed to save testing data.");
        } finally {
            setSaving(false);
        }
    };

    // Reset form
    const handleReset = () => {
        setFormData({
            testDateTime: getCurrentDateTime(),
            power: "",
            angle: "",
            voltage: "",
            current: "",
            t1: "",
            t2: "",
            t3: "",
            deltaT: "",
            duration: ""
        });

        setError("");
        setSuccess(null);
    };

    const displayWickMaterial = (material) => {
        if (!material) return "—";

        return material.charAt(0) +
            material.slice(1).toLowerCase();
    };

    const formatDate = (date) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    if (loading) {
        return (
            <div className="testing-data-page">
                <p>Loading testing information...</p>
            </div>
        );
    }

    if (error && (!batch || !pipe)) {
        return (
            <div className="testing-data-page">
                <h2>Unable to load testing information</h2>
                <p>{error}</p>

                <Link
                    to={`/batches/${batchId}`}
                    className="testing-back-btn"
                >
                    <FiArrowLeft />
                    Back to Batch
                </Link>
            </div>
        );
    }

    if (!batch || !pipe) return null;

    return (
        <div className="testing-data-page">

            {/* Page Header */}
            <section className="testing-page-header">
                <div>
                    <span className="testing-page-label">
                        TESTING MANAGEMENT
                    </span>

                    <h1>Add Testing Data</h1>

                    <p>
                        Record experimental readings for the selected heat pipe.
                    </p>
                </div>

                <Link
                    to={`/batches/${batchId}`}
                    className="testing-back-btn"
                >
                    <FiArrowLeft />
                    Back to Batch
                </Link>
            </section>

            {/* Selected Batch and Pipe */}
            <section className="testing-context-card">
                <div className="testing-context-heading">
                    <FiClipboard />
                    <h2>Selected Testing Information</h2>
                </div>

                <div className="testing-context-grid">
                    <div>
                        <span>Batch Number</span>
                        <strong>{batch.batchNumber}</strong>
                    </div>

                    <div>
                        <span>Heat Pipe</span>
                        <strong>PIPE-{pipe.pipeNumber}</strong>
                    </div>

                    <div>
                        <span>Pipe Diameter</span>
                        <strong>{batch.pipeDiameter} mm</strong>
                    </div>

                    <div>
                        <span>Pipe Thickness</span>
                        <strong>{pipe.pipeThickness} mm</strong>
                    </div>

                    <div>
                        <span>Wick Material</span>
                        <strong>
                            {displayWickMaterial(pipe.wickMaterial)}
                        </strong>
                    </div>

                    <div>
                        <span>Liquid Quantity</span>
                        <strong>{pipe.liquidQuantityMl} ml</strong>
                    </div>
                </div>
            </section>

            {/* Testing Form */}
            <form
                className="testing-form-card"
                onSubmit={handleSubmit}
            >

                {/* Section A */}
                <div className="testing-section-heading">
                    <div className="testing-section-icon purple">
                        <FiClipboard />
                    </div>

                    <div>
                        <h2>Testing Information</h2>
                        <p>
                            Enter test identification and operating conditions.
                        </p>
                    </div>
                </div>

                <div className="testing-form-grid">
                    <div className="testing-field">
                        <label>Test Number *</label>

                        <input
                            type="text"
                            value={
                                success
                                    ? `TEST-${String(success.testNumber).padStart(3, "0")}`
                                    : "Auto-generated"
                            }
                            readOnly
                        />

                        <small>
                            Test number is assigned automatically by the backend.
                        </small>
                    </div>

                    <div className="testing-field">
                        <label>Test Date *</label>

                        <div className="testing-input-icon">
                            <FiCalendar />

                            <input
                                type="datetime-local"
                                name="testDateTime"
                                value={formData.testDateTime}
                                onChange={handleChange}
                                required
                                disabled={!!success}
                            />
                        </div>
                    </div>

                    <div className="testing-field">
                        <label>Power (W) *</label>

                        <div className="testing-input-unit">
                            <input
                                type="number"
                                name="power"
                                step="any"
                                min="0.01"
                                placeholder="Enter power reading"
                                value={formData.power}
                                onChange={handleChange}
                                required
                                disabled={!!success}
                            />
                            <span>W</span>
                        </div>
                    </div>

                    <div className="testing-field">
                        <label>Angle (Degrees) *</label>

                        <input
                            type="number"
                            name="angle"
                            step="any"
                            placeholder="e.g. 0"
                            value={formData.angle}
                            onChange={handleChange}
                            required
                            disabled={!!success}
                        />
                    </div>
                </div>

                <div className="testing-section-divider" />

                {/* Section B */}
                <div className="testing-section-heading">
                    <div className="testing-section-icon orange">
                        <FiZap />
                    </div>

                    <div>
                        <h2>Electrical Parameters</h2>
                        <p>
                            Record electrical measurements during testing.
                        </p>
                    </div>
                </div>

                <div className="testing-form-grid">
                    <div className="testing-field">
                        <label>Voltage (V) *</label>

                        <div className="testing-input-unit">
                            <input
                                type="number"
                                name="voltage"
                                step="any"
                                placeholder="Enter voltage"
                                value={formData.voltage}
                                onChange={handleChange}
                                required
                                disabled={!!success}
                            />
                            <span>V</span>
                        </div>
                    </div>

                    <div className="testing-field">
                        <label>Current (I) *</label>

                        <div className="testing-input-unit">
                            <input
                                type="number"
                                name="current"
                                step="any"
                                placeholder="Enter current"
                                value={formData.current}
                                onChange={handleChange}
                                required
                                disabled={!!success}
                            />
                            <span>A</span>
                        </div>
                    </div>
                </div>

                <div className="testing-section-divider" />

                {/* Section C */}
                <div className="testing-section-heading">
                    <div className="testing-section-icon blue">
                        <FiThermometer />
                    </div>

                    <div>
                        <h2>Temperature Measurements</h2>
                        <p>
                            Enter hot-side, cold-side and ambient temperatures.
                        </p>
                    </div>
                </div>

                <div className="testing-form-grid">
                    <div className="testing-field">
                        <label>Hot-side Temperature (T1) *</label>

                        <div className="testing-input-unit">
                            <input
                                type="number"
                                name="t1"
                                step="any"
                                placeholder="Enter T1"
                                value={formData.t1}
                                onChange={handleChange}
                                required
                                disabled={!!success}
                            />
                            <span>°C</span>
                        </div>
                    </div>

                    <div className="testing-field">
                        <label>Cold-side Temperature (T2) *</label>

                        <div className="testing-input-unit">
                            <input
                                type="number"
                                name="t2"
                                step="any"
                                placeholder="Enter T2"
                                value={formData.t2}
                                onChange={handleChange}
                                required
                                disabled={!!success}
                            />
                            <span>°C</span>
                        </div>
                    </div>

                    <div className="testing-field">
                        <label>Ambient Temperature (T3) *</label>

                        <div className="testing-input-unit">
                            <input
                                type="number"
                                name="t3"
                                step="any"
                                placeholder="Enter T3"
                                value={formData.t3}
                                onChange={handleChange}
                                required
                                disabled={!!success}
                            />
                            <span>°C</span>
                        </div>
                    </div>

                    <div className="testing-field">
                        <label>Temperature Difference (ΔT)</label>

                        <div className="testing-input-unit">
                            <input
                                type="number"
                                name="deltaT"
                                value={formData.deltaT}
                                readOnly
                                placeholder="Automatically calculated"
                            />
                            <span>°C</span>
                        </div>

                        <small>
                            Calculated as T1 − T2.
                        </small>
                    </div>
                </div>

                <div className="testing-section-divider" />

                {/* Section D */}
                <div className="testing-section-heading">
                    <div className="testing-section-icon green">
                        <FiClock />
                    </div>

                    <div>
                        <h2>Testing Duration</h2>
                        <p>
                            Specify the total duration of this test.
                        </p>
                    </div>
                </div>

                <div className="testing-form-grid">
                    <div className="testing-field">
                        <label>Duration *</label>

                        <div className="testing-input-unit">
                            <input
                                type="number"
                                name="duration"
                                min="0.01"
                                step="any"
                                placeholder="e.g. 10"
                                value={formData.duration}
                                onChange={handleChange}
                                required
                                disabled={!!success}
                            />
                            <span>Minutes</span>
                        </div>
                    </div>
                </div>

                {/* Error and Success */}
                {error && (
                    <div className="testing-message error">
                        {error}
                    </div>
                )}

                {success && (
                    <div className="testing-message success">
                        Testing record saved successfully!
                        <br />
                        Test Number: TEST-{String(success.testNumber).padStart(3, "0")}
                        <br />
                        Calculated ΔT: {success.deltaT} °C
                    </div>
                )}

                {/* Form Actions */}
                <div className="testing-form-actions">
                    {success ? (
                        <>
                            <Link
                                to={`/batches/${batchId}`}
                                className="testing-reset-btn"
                            >
                                Back to Batch
                            </Link>

                            <button
                                type="button"
                                className="testing-submit-btn"
                                onClick={handleReset}
                            >
                                <FiSave />
                                Add Another Test
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                type="button"
                                className="testing-reset-btn"
                                onClick={handleReset}
                                disabled={saving}
                            >
                                Reset
                            </button>

                            <button
                                type="submit"
                                className="testing-submit-btn"
                                disabled={saving}
                            >
                                <FiSave />
                                {saving ? "Saving..." : "Save Testing Data"}
                            </button>
                        </>
                    )}
                </div>
            </form>
        </div>
    );
}

export default AddTestingData;
