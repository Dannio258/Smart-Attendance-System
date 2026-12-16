import { home, demoEnabled, startSession } from "../session";
import { useNavigate } from "react-router";
import LoginForm from "../components/LoginForm";

export default function LoginPage() {
  const navigate = useNavigate();

  if (!demoEnabled) {
    return <p className="text-text-muted">Staff login is unavailable.</p>;
  }

  return (
    <div className="grid flex-1 place-items-center py-4">
      <div className="w-full max-w-lg">
        <LoginForm
          onSubmit={(_data, reset) => {
            startSession();

            reset();

            navigate(home, {
              replace: true,
            });
          }}
        />
      </div>
    </div>
  );
}
