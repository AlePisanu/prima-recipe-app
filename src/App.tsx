import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Recommendation } from "./features/reccomender/Reccomendation";
import { StepOne } from "./features/stepper/StepOne";
import { StepTwo } from "./features/stepper/StepTwo";
import { HistoryList } from "./features/history/HistoryList";

export const App = () => {
  return (
    <BrowserRouter>
      <main className="min-h-screen bg-slate-50 flex items-center justify-center p-4 font-sans">
        <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md border border-slate-100">
          <Routes>
            <Route path="/" element={<Navigate to="/step/1" replace />} />
            <Route path="/step/1" element={<StepOne />} />
            <Route path="/step/2" element={<StepTwo />} />
            {<Route path="/recommendation" element={<Recommendation />} />}
            {<Route path="/history" element={<HistoryList />} />}
          </Routes>
        </div>
      </main>
    </BrowserRouter>
  );
};
