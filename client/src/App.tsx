import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/layout/AppShell";
import { DashboardPage } from "./pages/DashboardPage";
import { DailySchedulePage } from "./pages/DailySchedulePage";

export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Navigate replace to="/today" />} />
        <Route path="/today" element={<DashboardPage />} />
        <Route path="/schedule" element={<DailySchedulePage />} />
      </Routes>
    </AppShell>
  );
}