"use client";
import { useState } from "react";
import {
  RiArrowRightLine,
  RiArrowLeftLine,
  RiMoneyDollarCircleLine,
  RiGroupLine,
  RiFileTextLine,
  RiTimeLine,
  RiUserStarLine,
  RiToolsLine,
  RiStickyNoteLine,
  RiFileList3Line,
  RiMicLine,
} from "react-icons/ri";

export default function Step2({ formData, setFormData, next, back }) {
  const [errors, setErrors] = useState({});

  const update = (key, value) =>
    setFormData({ ...formData, details: { ...formData.details, [key]: value } });

  const validate = () => {
    const errs = {};
    if (formData.category === "planner") {
      if (!formData.details?.budget) errs.budget = "Budget is required";
      if (!formData.details?.guestCount) errs.guestCount = "Guest count is required";
    }
    if (formData.category === "performer") {
      if (!formData.details?.type) errs.type = "Performer type is required";
    }
    if (formData.category === "crew") {
      if (!formData.details?.role) errs.role = "Crew role is required";
      if (!formData.details?.headCount) errs.headCount = "Head count is required";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const fieldClass = (name) =>
    `w-full bg-gray-50 border ${
      errors[name] ? "border-red-400" : "border-gray-200"
    } rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/15 transition-all`;

  const textareaClass =
    "w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/15 transition-all resize-none";

  const chipClass = (active) =>
    `py-2.5 px-3 rounded-xl border text-xs font-medium transition-all cursor-pointer text-center ${
      active
        ? "border-violet-500 bg-violet-50 text-violet-700"
        : "border-gray-200 bg-gray-50 text-gray-500 hover:border-violet-300 hover:text-violet-600"
    }`;

  const label = (text, Icon, optional = false) => (
    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1.5">
      {Icon && <Icon className="w-3.5 h-3.5" />}
      {text}
      {optional && <span className="text-gray-400 normal-case font-normal">(optional)</span>}
    </label>
  );

  const plannerSpecialties = ["Wedding Planning","Corporate Events","Festival Management","Concert Production","Birthday Parties","General Events"];
  const performerTypes = ["Singer","Band","DJ","Comedian","Dancer","Magician","Speaker","Other"];
  const crewRoles = ["Stage Manager","Sound Engineer","Lighting Technician","Security","Catering","Photography","Videography","Other"];

  return (
    <div className="space-y-6">
      <div className="mb-2">
        <h2 className="text-xl font-semibold text-gray-900 mb-1">
          {formData.category === "planner" && "Planning Requirements"}
          {formData.category === "performer" && "Performer Details"}
          {formData.category === "crew" && "Crew Requirements"}
        </h2>
        <p className="text-gray-500 text-sm">Provide specific details for your requirement</p>
      </div>

      {/* ── PLANNER ── */}
      {formData.category === "planner" && (
        <div className="space-y-5">
          <div className="space-y-2">
            {label("Planning Specialty", RiUserStarLine)}
            <div className="grid grid-cols-2 gap-2">
              {plannerSpecialties.map((s) => (
                <button key={s} type="button" onClick={() => update("specialty", s)} className={chipClass(formData.details?.specialty === s)}>{s}</button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              {label("Budget (₹)", RiMoneyDollarCircleLine)}
              <input type="number" placeholder="e.g. 500000" value={formData.details?.budget || ""} onChange={(e) => update("budget", e.target.value)} className={fieldClass("budget")} />
              {errors.budget && <p className="text-red-500 text-xs">{errors.budget}</p>}
            </div>
            <div className="space-y-1.5">
              {label("Guest Count", RiGroupLine)}
              <input type="number" placeholder="e.g. 200" value={formData.details?.guestCount || ""} onChange={(e) => update("guestCount", e.target.value)} className={fieldClass("guestCount")} />
              {errors.guestCount && <p className="text-red-500 text-xs">{errors.guestCount}</p>}
            </div>
          </div>
          <div className="space-y-1.5">
            {label("Special Requirements", RiStickyNoteLine, true)}
            <textarea placeholder="Describe any special arrangements, themes, or requirements..." value={formData.details?.specialReq || ""} onChange={(e) => update("specialReq", e.target.value)} rows={3} className={textareaClass} />
          </div>
        </div>
      )}

      {/* ── PERFORMER ── */}
      {formData.category === "performer" && (
        <div className="space-y-5">
          <div className="space-y-2">
            {label("Performer Type", RiMicLine)}
            <div className="grid grid-cols-4 gap-2">
              {performerTypes.map((t) => (
                <button key={t} type="button" onClick={() => update("type", t)} className={chipClass(formData.details?.type === t)}>{t}</button>
              ))}
            </div>
            {errors.type && <p className="text-red-500 text-xs">{errors.type}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              {label("Duration", RiTimeLine)}
              <input type="text" placeholder="e.g. 2 hours" value={formData.details?.duration || ""} onChange={(e) => update("duration", e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/15 transition-all" />
            </div>
            <div className="space-y-1.5">
              {label("Budget (₹)", RiMoneyDollarCircleLine)}
              <input type="number" placeholder="e.g. 100000" value={formData.details?.budget || ""} onChange={(e) => update("budget", e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/15 transition-all" />
            </div>
          </div>
          <div className="space-y-1.5">
            {label("Description", RiFileTextLine, true)}
            <textarea placeholder="Describe the kind of performance, genre, style preferences..." value={formData.details?.description || ""} onChange={(e) => update("description", e.target.value)} rows={3} className={textareaClass} />
          </div>
        </div>
      )}

      {/* ── CREW ── */}
      {formData.category === "crew" && (
        <div className="space-y-5">
          <div className="space-y-2">
            {label("Crew Role", RiToolsLine)}
            <div className="grid grid-cols-2 gap-2">
              {crewRoles.map((r) => (
                <button key={r} type="button" onClick={() => update("role", r)} className={chipClass(formData.details?.role === r)}>{r}</button>
              ))}
            </div>
            {errors.role && <p className="text-red-500 text-xs">{errors.role}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              {label("Head Count", RiGroupLine)}
              <input type="number" placeholder="No. of crew members" value={formData.details?.headCount || ""} onChange={(e) => update("headCount", e.target.value)} className={fieldClass("headCount")} />
              {errors.headCount && <p className="text-red-500 text-xs">{errors.headCount}</p>}
            </div>
            <div className="space-y-1.5">
              {label("Daily Rate (₹)", RiMoneyDollarCircleLine)}
              <input type="number" placeholder="Per person per day" value={formData.details?.rate || ""} onChange={(e) => update("rate", e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/15 transition-all" />
            </div>
          </div>
          <div className="space-y-1.5">
            {label("Additional Notes", RiStickyNoteLine, true)}
            <textarea placeholder="Any specific skills, certifications, or requirements..." value={formData.details?.notes || ""} onChange={(e) => update("notes", e.target.value)} rows={3} className={textareaClass} />
          </div>
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <button onClick={back} className="flex-1 bg-gray-100 hover:bg-gray-200 border border-gray-200 text-gray-600 font-semibold py-3.5 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 text-sm">
          <RiArrowLeftLine className="w-4 h-4" />
          Back
        </button>
        <button onClick={() => { if (validate()) next(); }} className="flex-[2] bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-md shadow-violet-200 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 text-sm">
          Continue
          <RiArrowRightLine className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
