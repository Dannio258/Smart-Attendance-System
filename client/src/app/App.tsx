import { BrowserRouter, Route, Routes } from "react-router";
import Layout from "../components/layout/Layout";
import LoginForm from "../features/auth/components/LoginForm";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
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
