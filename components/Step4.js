"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import {
  RiArrowLeftLine,
  RiCheckLine,
  RiLoaderLine,
  RiCheckboxCircleLine,
  RiCalendarLine,
  RiMapPin2Line,
  RiBuildingLine,
  RiFileList3Line,
  RiFileList3Line as RiPlannerIcon,
  RiMicLine,
  RiToolsLine,
} from "react-icons/ri";

const categoryMeta = {
  planner: { label: "Planner", Icon: RiPlannerIcon },
  performer: { label: "Performer", Icon: RiMicLine },
  crew: { label: "Crew", Icon: RiToolsLine },
};

function ReviewRow({ label, value, Icon }) {
  if (!value) return null;
  return (
    <div className="flex items-start justify-between gap-4 py-2.5 border-b border-gray-100 last:border-0">
      <span className="flex items-center gap-1.5 text-gray-400 text-xs shrink-0">
        {Icon && <Icon className="w-3.5 h-3.5" />}
        {label}
      </span>
      <span className="text-gray-800 text-xs text-right font-medium">{value}</span>
    </div>
  );
}

export default function Step4({ formData, back }) {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const router = useRouter();

  const submit = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/requirements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await res.json();
      if (result.success) {
        setSubmitted(true);
        toast.success("Requirement submitted successfully!");
      } else {
        toast.error(result.error || "Something went wrong");
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center space-y-5">
        <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-200">
          <RiCheckLine className="w-8 h-8 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Submitted Successfully</h2>
          <p className="text-gray-500 text-sm max-w-xs">
            Your event requirement has been saved and is now live.
          </p>
        </div>
        <button
          onClick={() => router.push("/")}
          className="bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-semibold px-8 py-3 rounded-xl transition-all duration-200 shadow-md shadow-violet-200 hover:-translate-y-0.5 text-sm"
        >
          Back to Home
        </button>
      </div>
    );
  }

  const meta = categoryMeta[formData.category] || {};

  return (
    <div className="space-y-6">
      <div className="mb-2">
        <h2 className="text-xl font-semibold text-gray-900 mb-1">Review & Submit</h2>
        <p className="text-gray-500 text-sm">Confirm all details before submitting</p>
      </div>

      {/* Category badge */}
      {meta.label && (
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-700 bg-violet-50 border border-violet-200 px-3 py-1.5 rounded-full">
            {meta.Icon && <meta.Icon className="w-3.5 h-3.5" />}
            {meta.label}
          </span>
        </div>
      )}

      {/* Event Summary */}
      <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
        <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3 flex items-center gap-1.5">
          <RiFileList3Line className="w-3.5 h-3.5" />
          Event Summary
        </p>
        <ReviewRow label="Event Name" value={formData.eventName} />
        <ReviewRow label="Event Type" value={formData.eventType} />
        <ReviewRow label="Start Date" value={formData.date} Icon={RiCalendarLine} />
        <ReviewRow label="End Date" value={formData.endDate} Icon={RiCalendarLine} />
        <ReviewRow label="Location" value={formData.location} Icon={RiMapPin2Line} />
        <ReviewRow label="Venue" value={formData.venue} Icon={RiBuildingLine} />
        <ReviewRow label="Venue Type" value={formData.venueType} />
      </div>

      {/* Category Details */}
      {formData.details && Object.keys(formData.details).length > 0 && (
        <div className="bg-gray-50 border border-gray-100 rounded-xl p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
            Requirement Details
          </p>
          {Object.entries(formData.details).map(([key, val]) => (
            <ReviewRow
              key={key}
              label={key.replace(/([A-Z])/g, " $1").replace(/^./, (s) => s.toUpperCase())}
              value={String(val)}
            />
          ))}
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <button
          onClick={back}
          disabled={loading}
          className="flex-1 bg-gray-100 hover:bg-gray-200 border border-gray-200 text-gray-600 font-semibold py-3.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-40 text-sm"
        >
          <RiArrowLeftLine className="w-4 h-4" />
          Back
        </button>
        <button
          onClick={submit}
          disabled={loading}
          className="flex-[2] bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-md shadow-violet-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 text-sm"
        >
          {loading ? (
            <>
              <RiLoaderLine className="w-4 h-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              Submit Requirement
              <RiCheckboxCircleLine className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
