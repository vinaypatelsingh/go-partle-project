"use client";
import { useState } from "react";
import {
  RiCalendarLine,
  RiCalendar2Line,
  RiPriceTagLine,
  RiGroupLine,
  RiArrowRightLine,
} from "react-icons/ri";
import { MdOutlineEventNote } from "react-icons/md";
import { RiFileList3Line, RiMicLine, RiToolsLine } from "react-icons/ri";

const CATEGORIES = [
  {
    value: "planner",
    label: "Planner",
    Icon: RiFileList3Line,
    desc: "Event coordinators & organizers",
  },
  {
    value: "performer",
    label: "Performer",
    Icon: RiMicLine,
    desc: "Artists, musicians & entertainers",
  },
  {
    value: "crew",
    label: "Crew",
    Icon: RiToolsLine,
    desc: "Technical & support staff",
  },
];

export default function Step1({ formData, setFormData, next }) {
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.eventName?.trim()) errs.eventName = "Event name is required";
    if (!formData.category) errs.category = "Please select a category";
    if (!formData.eventType?.trim()) errs.eventType = "Event type is required";
    if (!formData.date) errs.date = "Start date is required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const fieldClass = (name) =>
    `w-full bg-gray-50 border ${
      errors[name] ? "border-red-400" : "border-gray-200"
    } rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/15 transition-all`;

  return (
    <div className="space-y-6">
      <div className="mb-2">
        <h2 className="text-xl font-semibold text-gray-900 mb-1">Event Details</h2>
        <p className="text-gray-500 text-sm">Tell us about the event and what you need</p>
      </div>

      {/* Event Name */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
          <MdOutlineEventNote className="w-3.5 h-3.5" />
          Event Name
        </label>
        <input
          type="text"
          placeholder="e.g. Annual Tech Conference 2025"
          value={formData.eventName || ""}
          onChange={(e) => setFormData({ ...formData, eventName: e.target.value })}
          className={fieldClass("eventName")}
        />
        {errors.eventName && <p className="text-red-500 text-xs">{errors.eventName}</p>}
      </div>

      {/* Event Type */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
          <RiPriceTagLine className="w-3.5 h-3.5" />
          Event Type
        </label>
        <input
          type="text"
          placeholder="e.g. Concert, Wedding, Corporate, Festival"
          value={formData.eventType || ""}
          onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
          className={fieldClass("eventType")}
        />
        {errors.eventType && <p className="text-red-500 text-xs">{errors.eventType}</p>}
      </div>

      {/* Dates */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
            <RiCalendarLine className="w-3.5 h-3.5" />
            Start Date
          </label>
          <input
            type="date"
            value={formData.date || ""}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            className={fieldClass("date")}
          />
          {errors.date && <p className="text-red-500 text-xs">{errors.date}</p>}
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
            <RiCalendar2Line className="w-3.5 h-3.5" />
            End Date
            <span className="text-gray-400 normal-case font-normal">(opt)</span>
          </label>
          <input
            type="date"
            value={formData.endDate || ""}
            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-sm focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/15 transition-all"
          />
        </div>
      </div>

      {/* Category */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
          <RiGroupLine className="w-3.5 h-3.5" />
          What do you need?
        </label>
        <div className="grid grid-cols-3 gap-3">
          {CATEGORIES.map(({ value, label, Icon, desc }) => (
            <button
              key={value}
              type="button"
              onClick={() => setFormData({ ...formData, category: value, details: {} })}
              className={`relative flex flex-col items-center p-4 pt-5 rounded-xl border-2 transition-all duration-200 text-center ${
                formData.category === value
                  ? "border-violet-500 bg-violet-50 shadow-sm"
                  : "border-gray-200 bg-gray-50 hover:border-violet-300 hover:bg-violet-50/50"
              }`}
            >
              {formData.category === value && (
                <div className="absolute top-2 right-2 w-4 h-4 bg-violet-500 rounded-full flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}
              <Icon className={`w-6 h-6 mb-2 ${formData.category === value ? "text-violet-600" : "text-gray-400"}`} />
              <span className={`font-semibold text-sm ${formData.category === value ? "text-violet-700" : "text-gray-700"}`}>
                {label}
              </span>
              <span className="text-xs text-gray-400 mt-1 leading-tight">{desc}</span>
            </button>
          ))}
        </div>
        {errors.category && <p className="text-red-500 text-xs">{errors.category}</p>}
      </div>

      <button
        onClick={() => { if (validate()) next(); }}
        className="w-full bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-md shadow-violet-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 text-sm mt-2"
      >
        Continue
        <RiArrowRightLine className="w-4 h-4" />
      </button>
    </div>
  );
}
