import { useEffect, useMemo, useState } from "react";
import { apiRequest } from "../services/api";
import * as XLSX from "xlsx";
import {
    FiSearch,
    FiFilter,
    FiFileText,
    FiEye,
    FiEdit2,
    FiTrash2,
    FiX,
    FiThermometer,
    FiClipboard,
    FiCalendar,
    FiChevronLeft,
    FiChevronRight
} from "react-icons/fi";

import "../styles/TestingHistory.css";



const formatDateTime = (value) => {
    if (!value) return "—";
    return new Date(value).toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });
};

function TestingHistory() {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [batchFilter, setBatchFilter] = useState("all");
    const [pipeFilter, setPipeFilter] = useState("all");
    const [powerFilter, setPowerFilter] = useState("all");
    const [dateFilter, setDateFilter] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedRecord, setSelectedRecord] = useState(null);
    const [editingRecord, setEditingRecord] = useState(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

    const pageSize = 5;

    const batches = useMemo(
        () => [...new Set(records.map((record) => record.batchNo))],
        [records]
    );


    useEffect(() => {
        const fetchTestingRecords = async () => {
            try {
                setLoading(true);
                setError("");

                const batches = await apiRequest("/batches");

                const batchResults = await Promise.all(
                    batches.map(async (batch) => {
                        const [tests, pipes] = await Promise.all([
                            apiRequest(`/batches/${batch.batchId}/tests`),
                            apiRequest(`/batches/${batch.batchId}/pipes`)
                        ]);

                        const pipeMap = new Map(
                            pipes.map((pipe) => [pipe.pipeId, pipe])
                        );

                        return tests.map((test) => {
                            const pipe = pipeMap.get(test.pipeId);

                            return {
                                id: test.testId,
                                testNumber: `TEST-${String(test.testNumber).padStart(3, "0")}`,
                                batchNo: test.batchNumber,
                                pipeNo: test.pipeNumber,
                                batchId: test.batchId,
                                pipeId: test.pipeId,

                                // Batch specifications
                                pipeDiameter: Number(
                                    batch.pipeDiameter ?? batch.diameter
                                ),

                                // Pipe specifications
                                pipeThickness: Number(pipe?.pipeThickness),
                                liquidQuantity: Number(pipe?.liquidQuantityMl),
                                wickMaterial: pipe?.wickMaterial ?? "",
                                innerWallThickness: Number(
                                    pipe?.innerWallThickness
                                ),

                                // Test details
                                testDateTime: test.testedAt,
                                power: Number(test.powerW),
                                angle: Number(test.angle),
                                voltage: Number(test.voltageV),
                                current: Number(test.currentA),
                                t1: Number(test.hotSideT1),
                                t2: Number(test.coldSideT2),
                                t3: Number(test.ambientT3),
                                deltaT: Number(test.deltaT),
                                duration: Number(test.durationMinutes)
                            };
                        });
                    })
                );

                setRecords(batchResults.flat());

            } catch (err) {
                setError(err.message || "Failed to load testing records.");
            } finally {
                setLoading(false);
            }
        };

        fetchTestingRecords();
    }, []);


    const pipes = useMemo(() => {
        const availableRecords = batchFilter === "all"
            ? records
            : records.filter((record) => record.batchNo === batchFilter);

        return [...new Set(
            availableRecords.map(
                (record) => `${record.batchNo}::${record.pipeNo}`
            )
        )];
    }, [records, batchFilter]);

    const filteredRecords = useMemo(() => {
        const query = search.trim().toLowerCase();

        return records.filter((record) => {
            const matchesSearch =
                !query ||
                record.testNumber.toLowerCase().includes(query) ||
                record.batchNo.toLowerCase().includes(query) ||
                String(record.pipeNo).includes(query);

            const matchesBatch =
                batchFilter === "all" || record.batchNo === batchFilter;
            const matchesPipe =
                pipeFilter === "all" ||
                `${record.batchNo}::${record.pipeNo}` === pipeFilter;
            const matchesPower =
                powerFilter === "all" || String(record.power) === powerFilter;
            const matchesDate =
                !dateFilter || record.testDateTime.slice(0, 10) === dateFilter;

            return matchesSearch && matchesBatch && matchesPipe && matchesPower && matchesDate;
        });
    }, [records, search, batchFilter, pipeFilter, powerFilter, dateFilter]);

    const totalPages = Math.max(1, Math.ceil(filteredRecords.length / pageSize));
    const safePage = Math.min(currentPage, totalPages);
    const pageRecords = filteredRecords.slice(
        (safePage - 1) * pageSize,
        safePage * pageSize
    );

    const averageDeltaT = filteredRecords.length
        ? (
            filteredRecords.reduce((sum, record) => sum + Number(record.deltaT), 0) /
            filteredRecords.length
        ).toFixed(1)
        : "0.0";

    const resetFilters = () => {
        setSearch("");
        setBatchFilter("all");
        setPipeFilter("all");
        setPowerFilter("all");
        setDateFilter("");
        setCurrentPage(1);
    };



    const exportExcel = () => {
        if (!filteredRecords.length) {
            alert("No testing records available to export.");
            return;
        }

        const excelData = filteredRecords.map((record) => ({
            "Batch Number": record.batchNo,
            "Pipe Diameter (mm)": record.pipeDiameter,
            "Pipe Number": record.pipeNo,

            "Pipe Thickness (mm)": record.pipeThickness,
            "Liquid Quantity (ml)": record.liquidQuantity,
            "Wick Material": record.wickMaterial,
            "Inner Wall Thickness (mm)": record.innerWallThickness,

            "Test Number": record.testNumber,
            "Angle (°)": record.angle,

            "Power (W)": record.power,
            "Voltage (V)": record.voltage,
            "Current (A)": record.current,

            "Hot Side T1 (°C)": record.t1,
            "Cold Side T2 (°C)": record.t2,
            "Ambient T3 (°C)": record.t3,

            "ΔT (°C)": Number((record.t1 - record.t2).toFixed(2)),

            "Duration (Minutes)": record.duration,
            "Tested At": record.testDateTime
        }));

        const worksheet = XLSX.utils.json_to_sheet(excelData);

        worksheet["!cols"] = [
            { wch: 20 }, { wch: 18 }, { wch: 13 },
            { wch: 21 }, { wch: 21 }, { wch: 16 },
            { wch: 25 }, { wch: 15 }, { wch: 12 },
            { wch: 13 }, { wch: 13 }, { wch: 13 },
            { wch: 19 }, { wch: 20 }, { wch: 19 },
            { wch: 13 }, { wch: 21 }, { wch: 22 }
        ];

        worksheet["!autofilter"] = {
            ref: XLSX.utils.encode_range({
                s: { r: 0, c: 0 },
                e: { r: excelData.length, c: 17 }
            })
        };

        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(
            workbook,
            worksheet,
            "Testing Report"
        );

        XLSX.writeFile(workbook, "heat-pipe-testing-report.xlsx");
    };



    const handleEditSave = async (event) => {
        event.preventDefault();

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

        const invalid = numericFields.some(
            field =>
                editingRecord[field] === "" ||
                !Number.isFinite(Number(editingRecord[field]))
        );

        if (
            invalid ||
            Number(editingRecord.power) <= 0 ||
            Number(editingRecord.duration) <= 0
        ) {
            alert("Please enter valid testing values.");
            return;
        }

        try {
            const response = await apiRequest(
                `/batches/${editingRecord.batchId}/tests/${editingRecord.id}`,
                {
                    method: "PUT",
                    body: JSON.stringify({
                        pipeId: editingRecord.pipeId,
                        angle: Number(editingRecord.angle),
                        powerW: Number(editingRecord.power),
                        voltageV: Number(editingRecord.voltage),
                        currentA: Number(editingRecord.current),
                        hotSideT1: Number(editingRecord.t1),
                        coldSideT2: Number(editingRecord.t2),
                        ambientT3: Number(editingRecord.t3),
                        durationMinutes: Number(editingRecord.duration),
                        testedAt: editingRecord.testDateTime
                    })
                }
            );

            const updated = {
                ...editingRecord,
                deltaT: Number(response.deltaT)
            };

            setRecords(previous =>
                previous.map(record =>
                    record.id === updated.id ? updated : record
                )
            );

            setEditingRecord(null);

        } catch (err) {
            alert(err.message || "Failed to update testing record.");
        }
    };

    const handleDelete = async (id) => {
        const record = records.find(item => item.id === id);

        if (!record) return;

        try {
            await apiRequest(
                `/batches/${record.batchId}/tests/${record.id}`,
                {
                    method: "DELETE"
                }
            );

            setRecords(previous =>
                previous.filter(item => item.id !== id)
            );

            setShowDeleteConfirm(null);
            setSelectedRecord(null);

        } catch (err) {
            alert(err.message || "Failed to delete testing record.");
        }
    };

    return (
        <div className="history-page">
            {loading && (
                <p>Loading testing records...</p>
            )}

            {error && (
                <div className="testing-message error">
                    {error}
                </div>
            )}
            <section className="history-page-header">
                <div>
                    <span className="history-eyebrow">TESTING MANAGEMENT</span>
                    <h1>Testing History &amp; Reports</h1>
                    <p>Search, review and manage recorded heat pipe testing results.</p>
                </div>

                <div className="history-export-actions">
                    <button type="button" className="history-export-btn" onClick={exportExcel}>
                        <FiFileText /> Export Excel
                    </button>
                    <button
                        type="button"
                        className="history-export-btn history-export-pdf"
                        onClick={() => window.print()}
                    >
                        <FiFileText /> Print / Save PDF
                    </button>
                </div>
            </section>

            <section className="history-summary-grid">
                <article className="history-summary-card">
                    <div className="history-summary-icon purple"><FiClipboard /></div>
                    <div>
                        <span>Filtered Test Records</span>
                        <strong>{filteredRecords.length}</strong>
                    </div>
                </article>
                <article className="history-summary-card">
                    <div className="history-summary-icon orange"><FiThermometer /></div>
                    <div>
                        <span>Average ΔT</span>
                        <strong>{averageDeltaT}<small> °C</small></strong>
                    </div>
                </article>
                <article className="history-summary-card">
                    <div className="history-summary-icon blue"><FiCalendar /></div>
                    <div>
                        <span>Batches in Results</span>
                        <strong>{new Set(filteredRecords.map((record) => record.batchNo)).size}</strong>
                    </div>
                </article>
            </section>

            <section className="history-table-card">
                <div className="history-table-heading">
                    <div>
                        <h2>Testing Records</h2>
                        <p>{filteredRecords.length} record(s) found</p>
                    </div>
                </div>

                <div className="history-filters">
                    <div className="history-search">
                        <FiSearch />
                        <input
                            type="search"
                            placeholder="Search test, batch or pipe number..."
                            value={search}
                            onChange={(event) => {
                                setSearch(event.target.value);
                                setCurrentPage(1);
                            }}
                        />
                    </div>

                    <div className="history-filter-control">
                        <FiFilter />
                        <select value={batchFilter} onChange={(event) => {
                            setBatchFilter(event.target.value);
                            setPipeFilter("all");
                            setCurrentPage(1);
                        }}>
                            <option value="all">All Batches</option>
                            {batches.map((batch) => <option key={batch} value={batch}>{batch}</option>)}
                        </select>
                    </div>

                    <select
                        aria-label="Filter by pipe"
                        value={pipeFilter}
                        onChange={(event) => {
                            setPipeFilter(event.target.value);
                            setCurrentPage(1);
                        }}
                    >
                        <option value="all">All Pipes</option>

                        {pipes.map((pipe) => {
                            const [batch, pipeNo] = pipe.split("::");

                            return (
                                <option key={pipe} value={pipe}>
                                    {batch} - Pipe {pipeNo}
                                </option>
                            );
                        })}
                    </select>

                    <select aria-label="Filter by power" value={powerFilter} onChange={(event) => {
                        setPowerFilter(event.target.value);
                        setCurrentPage(1);
                    }}>
                        <option value="all">All Power</option>
                        <option value="15">15 W</option>
                        <option value="25">25 W</option>
                    </select>

                    <input
                        aria-label="Filter by testing date"
                        className="history-date-filter"
                        type="date"
                        value={dateFilter}
                        onChange={(event) => {
                            setDateFilter(event.target.value);
                            setCurrentPage(1);
                        }}
                    />

                    <button type="button" className="history-clear-btn" onClick={resetFilters}>
                        Clear
                    </button>
                </div>

                <div className="history-table-wrap">
                    {loading ? (
                        <p className="history-empty">Loading testing records...</p>
                    ) : error ? (
                        <p className="history-empty">{error}</p>
                    ) : (
                        <table className="history-table">
                            <thead>
                                <tr>
                                    <th>Test Number</th>
                                    <th>Batch / Pipe</th>
                                    <th>Test Date &amp; Time</th>
                                    <th>Power</th>
                                    <th>Angle</th>
                                    <th>T1</th>
                                    <th>T2</th>
                                    <th>T3</th>
                                    <th>ΔT</th>
                                    <th>Duration</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pageRecords.length ? pageRecords.map((record) => (
                                    <tr key={record.id}>
                                        <td><span className="history-test-number">{record.testNumber}</span></td>
                                        <td>
                                            <strong>{record.batchNo}</strong>
                                            <small>Pipe {record.pipeNo}</small>
                                        </td>
                                        <td>{formatDateTime(record.testDateTime)}</td>
                                        <td>{record.power} W</td>
                                        <td>{record.angle}°</td>
                                        <td>{record.t1}°</td>
                                        <td>{record.t2}°</td>
                                        <td>{record.t3}°</td>
                                        <td><strong className="history-delta">{record.deltaT}°C</strong></td>
                                        <td>{record.duration} min</td>
                                        <td>
                                            <div className="history-row-actions">
                                                <button title="View record" aria-label="View record" onClick={() => setSelectedRecord(record)}><FiEye /></button>
                                                <button title="Edit record" aria-label="Edit record" onClick={() => setEditingRecord({ ...record })}><FiEdit2 /></button>
                                                <button title="Delete record" aria-label="Delete record" className="delete" onClick={() => setShowDeleteConfirm(record.id)}><FiTrash2 /></button>
                                            </div>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan="11" className="history-empty">
                                            No testing records match your filters.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    )}
                </div>

                <div className="history-pagination">
                    <span>
                        Showing {filteredRecords.length ? (safePage - 1) * pageSize + 1 : 0}–
                        {Math.min(safePage * pageSize, filteredRecords.length)} of {filteredRecords.length}
                    </span>
                    <div>
                        <button
                            type="button"
                            aria-label="Previous page"
                            disabled={safePage <= 1}
                            onClick={() => setCurrentPage(safePage - 1)}
                        ><FiChevronLeft /></button>
                        <span>Page {safePage} of {totalPages}</span>
                        <button
                            type="button"
                            aria-label="Next page"
                            disabled={safePage >= totalPages}
                            onClick={() => setCurrentPage(safePage + 1)}
                        ><FiChevronRight /></button>
                    </div>
                </div>
            </section>

            {selectedRecord && (
                <div className="history-modal-backdrop" onMouseDown={(event) => {
                    if (event.target === event.currentTarget) setSelectedRecord(null);
                }}>
                    <section className="history-modal" role="dialog" aria-modal="true" aria-labelledby="history-view-title">
                        <div className="history-modal-header">
                            <div>
                                <span className="history-eyebrow">TEST RECORD DETAILS</span>
                                <h2 id="history-view-title">{selectedRecord.testNumber}</h2>
                            </div>
                            <button type="button" aria-label="Close" onClick={() => setSelectedRecord(null)}><FiX /></button>
                        </div>
                        <div className="history-detail-grid">
                            {[
                                ["Batch", selectedRecord.batchNo],
                                ["Heat Pipe", `Pipe ${selectedRecord.pipeNo}`],
                                ["Testing Date & Time", formatDateTime(selectedRecord.testDateTime)],
                                ["Power", `${selectedRecord.power} W`],
                                ["Angle", `${selectedRecord.angle}°`],
                                ["Voltage", `${selectedRecord.voltage} V`],
                                ["Current", `${selectedRecord.current} A`],
                                ["Hot-side T1", `${selectedRecord.t1} °C`],
                                ["Cold-side T2", `${selectedRecord.t2} °C`],
                                ["Ambient T3", `${selectedRecord.t3} °C`],
                                ["Temperature Difference", `${selectedRecord.deltaT} °C`],
                                ["Duration", `${selectedRecord.duration} minutes`]
                            ].map(([label, value]) => (
                                <div key={label}><span>{label}</span><strong>{value}</strong></div>
                            ))}
                        </div>
                        <div className="history-modal-footer">
                            <button type="button" className="history-secondary-btn" onClick={() => setSelectedRecord(null)}>Close</button>
                            <button type="button" className="history-primary-btn" onClick={() => {
                                setEditingRecord({ ...selectedRecord });
                                setSelectedRecord(null);
                            }}><FiEdit2 /> Edit Record</button>
                        </div>
                    </section>
                </div>
            )}

            {editingRecord && (
                <div className="history-modal-backdrop">
                    <form className="history-modal history-edit-modal" onSubmit={handleEditSave}>
                        <div className="history-modal-header">
                            <div>
                                <span className="history-eyebrow">UPDATE TEST RECORD</span>
                                <h2>{editingRecord.testNumber}</h2>
                            </div>
                            <button type="button" aria-label="Close" onClick={() => setEditingRecord(null)}><FiX /></button>
                        </div>
                        <div className="history-edit-grid">
                            {[
                                ["power", "Power (W)"],
                                ["angle", "Angle (Degrees)"],
                                ["voltage", "Voltage (V)"],
                                ["current", "Current (A)"],
                                ["t1", "Hot-side T1 (°C)"],
                                ["t2", "Cold-side T2 (°C)"],
                                ["t3", "Ambient T3 (°C)"],
                                ["duration", "Duration (Minutes)"]
                            ].map(([field, label]) => (
                                <label key={field}>
                                    {label}
                                    <input
                                        type="number"
                                        step="any"
                                        min={field === "power" || field === "voltage" || field === "current" || field === "duration" ? "0" : undefined}
                                        required
                                        value={editingRecord[field]}
                                        onChange={(event) => setEditingRecord((previous) => ({
                                            ...previous,
                                            [field]: event.target.value
                                        }))}
                                    />
                                </label>
                            ))}
                            <label className="history-edit-date">
                                Testing Date &amp; Time
                                <input
                                    type="datetime-local"
                                    required
                                    value={editingRecord.testDateTime}
                                    onChange={(event) => setEditingRecord((previous) => ({
                                        ...previous,
                                        testDateTime: event.target.value
                                    }))}
                                />
                            </label>
                        </div>
                        <p className="history-edit-note">ΔT will be recalculated automatically when you save.</p>
                        <div className="history-modal-footer">
                            <button type="button" className="history-secondary-btn" onClick={() => setEditingRecord(null)}>Cancel</button>
                            <button type="submit" className="history-primary-btn">Save Changes</button>
                        </div>
                    </form>
                </div>
            )}

            {showDeleteConfirm !== null && (
                <div className="history-modal-backdrop">
                    <section className="history-modal history-confirm-modal" role="dialog" aria-modal="true">
                        <div className="history-modal-header">
                            <div>
                                <span className="history-eyebrow">CONFIRM ACTION</span>
                                <h2>Delete this test record?</h2>
                            </div>
                            <button type="button" aria-label="Close" onClick={() => setShowDeleteConfirm(null)}><FiX /></button>
                        </div>
                        <p>This removes the record from the current frontend sample list. The deleted test number will not be reused when backend numbering is implemented.</p>
                        <div className="history-modal-footer">
                            <button type="button" className="history-secondary-btn" onClick={() => setShowDeleteConfirm(null)}>Cancel</button>
                            <button type="button" className="history-danger-btn" onClick={() => handleDelete(showDeleteConfirm)}>Delete Record</button>
                        </div>
                    </section>
                </div>
            )}
        </div>
    );
}

export default TestingHistory;
