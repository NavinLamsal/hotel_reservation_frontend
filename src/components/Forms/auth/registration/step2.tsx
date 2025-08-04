import PasswordInput from "@/components/ui/customInput/passwordInput";
import React, { useState, useEffect } from "react";

interface Step2Props {
  onNext: (data: { password: string }) => void;
  onBack: () => void;
  initialPassword?: string;
}

const Step2: React.FC<Step2Props> = ({ onNext, onBack, initialPassword = "" }) => {
  const [password, setPassword] = useState(initialPassword);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [errors, setErrors] = useState<{ password?: string; confirmPassword?: string }>({});

  useEffect(() => {
    const errs: { password?: string; confirmPassword?: string } = {};

    if (password.length < 8) {
      errs.password = "Password must be at least 8 characters";
    }
    if (confirmPassword !== password) {
      errs.confirmPassword = "Passwords do not match";
    }
    setErrors(errs);
  }, [password, confirmPassword]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.keys(errors).length === 0) {
      onNext({ password });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <PasswordInput
        id="password"
        label="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={errors.password}
        autoFocus={true}
      />
      <PasswordInput
        id="confirm-password"
        label="Confirm Password"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
        error={errors.confirmPassword}
      />

      <div className="flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="py-3 px-6 rounded-md bg-gray-300 hover:bg-gray-400 text-gray-700"
        >
          Back
        </button>

        <button
          type="submit"
          disabled={Object.keys(errors).length > 0}
          className={`py-3 px-6 rounded-md font-semibold text-white ${
            Object.keys(errors).length === 0
              ? "bg-indigo-600 hover:bg-indigo-700"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          Next
        </button>
      </div>
    </form>
  );
};

export default Step2;
