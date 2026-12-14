import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router";

import Layout from "../components/layout/Layout";
import CheckInHeader from "../components/common/CheckInHeader";
import LessonBanner from "../components/common/LessonBanner";
import { ScanForm } from "../components/common/ScanForm";
import LoginForm from "../features/auth/components/LoginForm";

import type { Lesson } from "../types/attendance";

export default function App() {
  const [submittedStudentId, setSubmittedStudentId] = useState<string | null>(
    null,
  );

  const lesson: Lesson = {
    name: "Software Engineering",
    timeRange: "10:30 AM – 12:00 PM",
  };

  // const lesson: Lesson | null = null;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route
            index
            element={
              <div className="flex flex-1 flex-col items-center justify-center py-8 text-center">
                <CheckInHeader />
                <LessonBanner lesson={lesson} />

                {lesson && (
                  <>
                    <ScanForm onScan={setSubmittedStudentId} />

                    {submittedStudentId && (
                      <p className="mt-4 text-center text-sm text-white/90">
                        Submitted student ID: {submittedStudentId}
                      </p>
                    )}
                  </>
                )}
              </div>
            }
          />

          <Route
            path="login"
            element={
              <div className="grid flex-1 place-items-center py-4">
                <div className="w-full max-w-lg">
                  <LoginForm
                    onSubmit={(_data, reset) => {
                      alert("Hello");
                      reset();
                    }}
                  />
                </div>
              </div>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}