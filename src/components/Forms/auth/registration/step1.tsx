import InputField from "@/components/ui/customInput/Input";
import React, { useState, useEffect } from "react";

interface Step1Props {
  onNext: (data: { name: string; phone: string; email: string }) => void;
  initialData?: { name?: string; phone?: string; email?: string };
}

const Step1: React.FC<Step1Props> = ({ onNext, initialData = {} }) => {
  const [name, setName] = useState(initialData.name || "");
  const [phone, setPhone] = useState(initialData.phone || "");
  const [email, setEmail] = useState(initialData.email || "");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  // Simple email regex for validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  // Live validation on field change
  useEffect(() => {
    const errs: { [key: string]: string } = {};
    if (!name.trim()) errs.name = "Name is required";
    if (!email.trim()) errs.email = "Email is required";
    else if (!emailRegex.test(email)) errs.email = "Invalid email format";
    if (!phone.trim()) errs.phone = "Phone is required";
    setErrors(errs);
  }, [name, email, phone]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (Object.keys(errors).length === 0) {
      onNext({ name, phone, email });
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <InputField
        id="name"
        label="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        error={errors.name}
        autoFocus={true}
      />
      <InputField
        id="phone"
        label="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        error={errors.phone}
      />
      <InputField
        id="email"
        label="Email Address"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
      />
      <button
        type="submit"
        disabled={Object.keys(errors).length > 0}
        className={`w-full py-3 rounded-md text-white font-semibold ${
          Object.keys(errors).length === 0
            ? "bg-indigo-600 hover:bg-indigo-700"
            : "bg-gray-400 cursor-not-allowed"
        }`}
      >
        Next
      </button>
    </form>
  );
};

export default Step1;
