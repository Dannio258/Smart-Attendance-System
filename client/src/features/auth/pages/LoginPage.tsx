import { homeByRole, testRole } from "../testRole";
import { useNavigate } from "react-router";
import LoginForm from "../components/LoginForm";

export default function LoginPage() {
  const navigate = useNavigate();

  if (!import.meta.env.DEV) {
    return <p className="text-text-muted">Staff login is not connected yet.</p>;
  }

  return (
    <div className="grid flex-1 place-items-center py-4">
      <div className="w-full max-w-lg">
        <LoginForm
          onSubmit={(_data, reset) => {
            sessionStorage.setItem("isAuthenticated", "true");

            reset();

            navigate(homeByRole[testRole], {
              replace: true,
            });
          }}
        />
      </div>
    </div>
  );
}

