
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/Dashboard";
import BatchList from "./pages/BatchList";
import CreateBatch from "./pages/CreateBatch";
import BatchDetails from "./pages/BatchDetails";
import AddTestingData from "./pages/AddTestingData";
import TestingHistory from "./pages/TestingHistory";

function Placeholder({ title }) {
  return (
    <div>
      <h2>{title}</h2>
      <p>This page will be developed in the next phase.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>

          <Route path="/" element={<Dashboard title="Dashboard" />} />

          <Route
            path="/batches"
            element={<BatchList title="Batch List" />}
          />

          <Route
            path="/create-batch"
            element={<CreateBatch title="Create Batch" />}
          />

          <Route
            path="/batches/:id"
            element={<BatchDetails title="Batch Details" />}
          />

          <Route
            path="/batches/:batchId/pipes/:pipeId/add-test"
            element={<AddTestingData />}
          />

          <Route
            path="/reports"
            element={<TestingHistory title="Testing Reports" />}
          />

          <Route
            path="*"
            element={<Placeholder title="Page Not Found" />}
          />



        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
