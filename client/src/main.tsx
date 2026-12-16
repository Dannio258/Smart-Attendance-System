import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/roboto-mono/400.css";
import "@fontsource/roboto-mono/500.css";
import "./styles/index.css";

import { BrowserRouter, Route, Routes } from "react-router";

import Layout from "./components/layout/Layout";
import AuthenticatedLayout from "./components/layout/AuthenticatedLayout";
import RoleGuard from "./components/layout/RoleGuard";

import CheckInPage from "./features/attendance/pages/CheckInPage";
import LoginPage from "./features/auth/pages/LoginPage";
import AttendancePage from "./features/attendance/pages/AttendancePage";
import LessonsPage from "./features/lessons/pages/LessonsPage";

import AttendanceProvider from "./features/attendance/AttendanceProvider";
import AdminDirectory from "./features/admin/AdminDirectory";
import ManagerPage from "./features/admin/pages/ManagerPage";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AdminDirectory>
        <AttendanceProvider>
          <Routes>
            {/* Public routes */}
            <Route element={<Layout />}>
              <Route index element={<CheckInPage />} />
              <Route path="login" element={<LoginPage />} />
            </Route>

            {/* Authenticated routes */}
            <Route element={<AuthenticatedLayout />}>
              {/* Teacher routes */}
              <Route element={<RoleGuard allowedRole="Teacher" />}>
                <Route path="attendance" element={<AttendancePage />} />
                <Route path="lessons" element={<LessonsPage />} />
              </Route>

              {/* Admin routes */}
              <Route element={<RoleGuard allowedRole="Admin" />}>
                <Route
                  path="students"
                  element={<ManagerPage key="students" students />}
                />
                <Route
                  path="staff"
                  element={<ManagerPage key="staff" students={false} />}
                />
              </Route>
            </Route>
          </Routes>
        </AttendanceProvider>
      </AdminDirectory>
    </BrowserRouter>
  </StrictMode>,
);
