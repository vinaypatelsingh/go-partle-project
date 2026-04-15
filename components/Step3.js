"use client";
import { useState } from "react";
import {
  RiMapPin2Line,
  RiBuildingLine,
  RiArrowRightLine,
  RiArrowLeftLine,
} from "react-icons/ri";
import { MdOutlineLocationCity } from "react-icons/md";

const VENUE_TYPES = [
  "Indoor",
  "Outdoor",
  "Hybrid (Indoor + Outdoor)",
  "Virtual / Online",
  "Not decided yet",
];

export default function Step3({ formData, setFormData, next, back }) {
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.location?.trim()) errs.location = "City / location is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  return (
    <div className="space-y-6">
      <div className="mb-2">
        <h2 className="text-xl font-semibold text-gray-900 mb-1">Venue & Location</h2>
        <p className="text-gray-500 text-sm">Where will the event take place?</p>
      </div>

      {/* City */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
          <MdOutlineLocationCity className="w-3.5 h-3.5" />
          City / Location
        </label>
        <input
          type="text"
          placeholder="e.g. Mumbai, Maharashtra"
          value={formData.location || ""}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          className={`w-full bg-gray-50 border ${errors.location ? "border-red-400" : "border-gray-200"} rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/15 transition-all`}
        />
        {errors.location && <p className="text-red-500 text-xs">{errors.location}</p>}
      </div>

      {/* Venue Name */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
          <RiBuildingLine className="w-3.5 h-3.5" />
          Venue Name
          <span className="text-gray-400 normal-case font-normal">(optional)</span>
        </label>
        <input
          type="text"
          placeholder="e.g. The Grand Ballroom, Taj Hotel"
          value={formData.venue || ""}
          onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/15 transition-all"
        />
      </div>

      {/* Venue Type */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
          <RiMapPin2Line className="w-3.5 h-3.5" />
          Venue Type
        </label>
        <div className="space-y-2">
          {VENUE_TYPES.map((type) => (
            <label
              key={type}
              className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                formData.venueType === type
                  ? "border-violet-400 bg-violet-50"
                  : "border-gray-200 bg-gray-50 hover:bg-gray-100"
              }`}
            >
              <input
                type="radio"
                name="venueType"
                value={type}
                checked={formData.venueType === type}
                onChange={(e) => setFormData({ ...formData, venueType: e.target.value })}
                className="accent-violet-600 w-4 h-4 shrink-0"
              />
              <span className={`text-sm ${formData.venueType === type ? "text-violet-700 font-medium" : "text-gray-600"}`}>
                {type}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button onClick={back} className="flex-1 bg-gray-100 hover:bg-gray-200 border border-gray-200 text-gray-600 font-semibold py-3.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 text-sm">
          <RiArrowLeftLine className="w-4 h-4" />
          Back
        </button>
        <button onClick={() => { if (validate()) next(); }} className="flex-[2] bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-md shadow-violet-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 text-sm">
          Review Submission
          <RiArrowRightLine className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
