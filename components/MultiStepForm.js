"use client";
import { useState } from "react";
import { Toaster } from "react-hot-toast";
import {
  RiCalendarEventLine,
  RiFileList3Line,
  RiMapPin2Line,
  RiCheckboxCircleLine,
} from "react-icons/ri";
import Step1 from "./Step1";
import Step2 from "./Step2";
import Step3 from "./Step3";
import Step4 from "./Step4";

const STEPS = [
  { label: "Event Info", Icon: RiCalendarEventLine },
  { label: "Requirements", Icon: RiFileList3Line },
  { label: "Venue", Icon: RiMapPin2Line },
  { label: "Review", Icon: RiCheckboxCircleLine },
];

export default function MultiStepForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});

  const next = () => setStep((s) => Math.min(s + 1, 4));
  const back = () => setStep((s) => Math.max(s - 1, 1));

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#ffffff",
            color: "#1a1033",
            border: "1px solid rgba(139,92,246,0.2)",
            borderRadius: "12px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
          },
        }}
      />

      <div className="min-h-screen animated-bg flex items-center justify-center p-6">
        {/* Subtle background blobs */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <div className="blob-1 absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-violet-200/40 rounded-full blur-[120px]" />
          <div className="blob-2 absolute bottom-0 right-0 w-[400px] h-[350px] bg-purple-200/30 rounded-full blur-[100px]" />
        </div>

        <div className="w-full max-w-xl relative">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-violet-100 border border-violet-200 rounded-full px-4 py-1.5 mb-4">
              <span className="w-2 h-2 bg-violet-500 rounded-full animate-pulse" />
              <span className="text-violet-600 text-xs font-semibold tracking-widest uppercase">
                Event Requirement System
              </span>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight mb-1">
              Post a Requirement
            </h1>
            <p className="text-gray-500 text-sm">
              Find the perfect planner, performer, or crew for your event
            </p>
          </div>

          {/* Step Progress */}
          <div className="bg-white border border-gray-100 rounded-2xl p-1.5 mb-6 flex gap-1.5 shadow-sm">
            {STEPS.map((s, i) => {
              const stepNum = i + 1;
              const isActive = step === stepNum;
              const isDone = step > stepNum;
              return (
                <div
                  key={s.label}
                  className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-sm"
                      : isDone
                      ? "bg-violet-50 text-violet-600"
                      : "text-gray-400"
                  }`}
                >
                  {isDone ? (
                    <RiCheckboxCircleLine className="w-4 h-4 shrink-0" />
                  ) : (
                    <s.Icon className="w-4 h-4 shrink-0" />
                  )}
                  <span className="hidden sm:inline truncate">{s.label}</span>
                </div>
              );
            })}
          </div>

          {/* Form Card */}
          <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-lg shadow-violet-100/60">
            {step === 1 && <Step1 formData={formData} setFormData={setFormData} next={next} />}
            {step === 2 && <Step2 formData={formData} setFormData={setFormData} next={next} back={back} />}
            {step === 3 && <Step3 formData={formData} setFormData={setFormData} next={next} back={back} />}
            {step === 4 && <Step4 formData={formData} back={back} />}
          </div>

          <p className="text-center text-gray-400 text-xs mt-5">
            Step {step} of {STEPS.length} &mdash; All data is securely stored
          </p>
        </div>
      </div>
    </>
  );
}
