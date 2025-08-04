"use client"
import React, { useState, useEffect } from "react";
import Step1 from "./step1";
import Step2 from "./step2";
import ProfilePicUpload from "./step3";


const STEPS = ["User Info", "Set Password", "Profile Picture"];

interface FormData {
    name: string;
    phone: string;
    email: string;
    password: string;
    profile_pic?: File | null;
}

const MultiStepRegistrationForm: React.FC = () => {
    const [step, setStep] = useState(0);
    const [formData, setFormData] = useState<FormData>(() => {
        // Initialize from sessionStorage or default
        if (typeof window !== "undefined") {
            const saved = sessionStorage.getItem("registrationData");
            if (saved) return JSON.parse(saved);
        }
        return {
            name: "",
            phone: "",
            email: "",
            password: "",
            profile_pic: null,
        };
    });

    // Save form data to sessionStorage except profile_pic
    useEffect(() => {
        if (typeof window !== "undefined") {
            const { profile_pic, ...dataToStore } = formData;
            sessionStorage.setItem("registrationData", JSON.stringify(dataToStore));
        }
    }, [formData]);

    const nextStep = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
    const prevStep = () => setStep((s) => Math.max(s - 1, 0));

    const handleNextStep1 = (data: { name: string; phone: string; email: string }) => {
        setFormData((f) => ({ ...f, ...data }));
        nextStep();
    };

    const handleNextStep2 = (data: { password: string }) => {
        setFormData((f) => ({ ...f, password: data.password }));
        nextStep();
    };

    const handleFinish = (file: File | null) => {
        setFormData((f) => ({ ...f, profile_pic: file }));

        // Submit the final form here (e.g. call your API)
        // For example:
        // const formPayload = new FormData();
        // Object.entries({...formData, profile_pic: file}).forEach(([key, value]) => {
        //   if(value) formPayload.append(key, value);
        // });
        // fetch('/api/register', { method: 'POST', body: formPayload })

        alert("Registration complete! Data ready to submit.");
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
            <div className="bg-white rounded-lg shadow-xl max-w-lg w-full p-8">
                <div className="flex items-center mb-8">
                    {STEPS.map((label, i) => (
                        <div key={label} className="flex-1">
                            <div
                                className={`w-8 h-8 mx-auto rounded-full text-lg font-semibold flex items-center justify-center
                ${i === step
                                        ? "bg-indigo-600 text-white"
                                        : i < step
                                            ? "bg-indigo-300 text-indigo-900"
                                            : "bg-gray-300 text-gray-600"
                                    }`}
                            >
                                {i + 1}
                            </div>
                            <p
                                className={`text-center mt-2 font-medium text-sm
                ${i === step
                                        ? "text-indigo-700"
                                        : i < step
                                            ? "text-indigo-500"
                                            : "text-gray-400"
                                    }`}
                            >
                                {label}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="min-h-[320px]">
                    {step === 0 && <Step1 onNext={handleNextStep1} initialData={formData} />}
                    {step === 1 && <Step2 onBack={prevStep} onNext={handleNextStep2} initialPassword={formData.password} />}
                    {step === 2 && <ProfilePicUpload
                        initialProfilePic={formData.profile_pic ? URL.createObjectURL(formData.profile_pic) : ""}
                        onBack={prevStep}
                        onSkip={() => handleFinish(null)}
                        onNext={handleFinish}
                    />}
                </div>
            </div>
        </div>
    );
};

export default MultiStepRegistrationForm;
