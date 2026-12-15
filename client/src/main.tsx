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

function SectionPlaceholder({ title }: { title: string }) {
  return (
    <>
      <h1 className="text-text text-3xl font-bold">{title}</h1>
      <p className="text-text-muted mt-4">This page is not available yet.</p>
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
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
            <Route
              path="attendance"
              element={<SectionPlaceholder title="Attendance" />}
            />
            <Route
              path="lessons"
              element={<SectionPlaceholder title="Lessons" />}
            />
          </Route>

          {/* Admin routes */}
          <Route element={<RoleGuard allowedRole="Admin" />}>
            <Route
              path="students"
              element={<SectionPlaceholder title="Students" />}
            />
            <Route
              path="staff"
              element={<SectionPlaceholder title="Staff" />}
            />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
