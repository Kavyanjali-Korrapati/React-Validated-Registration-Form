import React, { useState, useEffect } from "react";
import { useNavigate as useNav } from "react-router-dom";
import { COUNTRY_CODES, COUNTRIES } from "../types";
import { validateForm } from "../utils/validation";
import { Eye, EyeOff, Asterisk, Info } from "lucide-react";
import { motion } from "motion/react";

export default function RegistrationForm() {
  const navigate = useNav();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    countryCode: "+91",
    phoneNo: "",
    country: "",
    city: "",
    pan: "",
    aadhaar: "",
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState(null);

  // Validate on field changes
  useEffect(() => {
    const newErrors = validateForm(formData);
    setErrors(newErrors);
  }, [formData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleBlur = (name) => {
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
  };

  const handleCancel = () => {
    setFormData({
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      password: "",
      countryCode: "+91",
      phoneNo: "",
      country: "",
      city: "",
      pan: "",
      aadhaar: "",
    });
    setTouched({});
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Mark all as touched
    const allTouched = {};
    Object.keys(formData).forEach((key) => {
      allTouched[key] = true;
    });
    setTouched(allTouched);

    const formErrors = validateForm(formData);
    if (Object.keys(formErrors).length === 0) {
      navigate("/details", { state: { formData } });
    }
  };

  // Determine if form is completely valid
  const isFormValid =
    Object.keys(errors).length === 0 &&
    formData.firstName.trim() !== "" &&
    formData.lastName.trim() !== "" &&
    formData.username.trim() !== "" &&
    formData.email.trim() !== "" &&
    formData.password !== "" &&
    formData.countryCode.trim() !== "" &&
    formData.phoneNo.trim() !== "" &&
    formData.country.trim() !== "" &&
    formData.city.trim() !== "" &&
    formData.pan.trim() !== "" &&
    formData.aadhaar.trim() !== "";

  // Helper to determine field styling
  const getInputClass = (name) => {
    const baseClass =
      "w-full px-4 py-2.5 bg-white border rounded-lg text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-sans text-sm";
    const errorClass = "border-red-400 bg-red-50/50 focus:ring-red-500/20";
    const validClass = "border-slate-200 hover:border-slate-300 focus:ring-blue-500/20";

    return `${baseClass} ${touched[name] && errors[name] ? errorClass : validClass}`;
  };

  const hasAnyErrors = Object.keys(errors).length > 0 && Object.keys(touched).length > 0;

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6" style={{ backgroundColor: "#f8fafc" }}>
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white w-full max-w-4xl shadow-2xl rounded-2xl overflow-hidden border border-slate-200 flex flex-col"
      >
        {/* Header */}
        <div className="bg-slate-900 p-8 text-white">
          <h1 className="text-2xl font-bold tracking-tight font-sans">Registration Form </h1>
          <p className="text-slate-400 text-sm mt-1 font-sans">
            This is a registration form using react with Validation Features.
          </p>
        </div>

        {/* Form Container */}
        <div className="p-8 flex-grow">
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
            {/* First Name */}
            <div className="flex flex-col">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-0.5 font-sans">
                First Name <Asterisk className="w-2.5 h-2.5 text-rose-500" />
              </label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                onBlur={() => handleBlur("firstName")}
                placeholder="Enter first name"
                className={getInputClass("firstName")}
              />
              {touched.firstName && errors.firstName && (
                <span className="text-[10px] text-red-500 mt-1 font-medium font-sans">{errors.firstName}</span>
              )}
            </div>

            {/* Last Name */}
            <div className="flex flex-col">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-0.5 font-sans">
                Last Name <Asterisk className="w-2.5 h-2.5 text-rose-500" />
              </label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                onBlur={() => handleBlur("lastName")}
                placeholder="Enter last name"
                className={getInputClass("lastName")}
              />
              {touched.lastName && errors.lastName && (
                <span className="text-[10px] text-red-500 mt-1 font-medium font-sans">{errors.lastName}</span>
              )}
            </div>

            {/* Username */}
            <div className="flex flex-col">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-0.5 font-sans">
                Username <Asterisk className="w-2.5 h-2.5 text-rose-500" />
              </label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                onBlur={() => handleBlur("username")}
                placeholder="Enter username"
                className={`${getInputClass("username")} font-mono`}
              />
              {touched.username && errors.username && (
                <span className="text-[10px] text-red-500 mt-1 font-medium font-sans">{errors.username}</span>
              )}
            </div>

            {/* Email Address */}
            <div className="flex flex-col">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-0.5 font-sans">
                Email Address <Asterisk className="w-2.5 h-2.5 text-rose-500" />
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                onBlur={() => handleBlur("email")}
                placeholder="Enter email address"
                className={getInputClass("email")}
              />
              {touched.email && errors.email && (
                <span className="text-[10px] text-red-500 mt-1 font-medium font-sans">{errors.email}</span>
              )}
            </div>

            {/* Password */}
            <div className="flex flex-col relative">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-0.5 font-sans">
                Password <Asterisk className="w-2.5 h-2.5 text-rose-500" />
              </label>
              <div className="relative w-full">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  onBlur={() => handleBlur("password")}
                  placeholder="••••••••"
                  className={`${getInputClass("password")} pr-16`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-blue-600 hover:text-blue-800 text-xs font-bold font-sans cursor-pointer focus:outline-none"
                >
                  {showPassword ? "HIDE" : "SHOW"}
                </button>
              </div>
              {touched.password && errors.password ? (
                <span className="text-[10px] text-red-500 mt-1 font-medium font-sans">{errors.password}</span>
              ) : (
                <span className="text-[10px] text-slate-400 mt-1 font-sans">
                  At least 8 chars, 1 uppercase, 1 lowercase, 1 digit, 1 special.
                </span>
              )}
            </div>

            {/* Phone Number */}
            <div className="flex flex-col">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-0.5 font-sans">
                Phone Number <Asterisk className="w-2.5 h-2.5 text-rose-500" />
              </label>
              <div className="flex space-x-2">
                <select
                  name="countryCode"
                  value={formData.countryCode}
                  onChange={handleChange}
                  className="border border-slate-200 rounded-lg px-2 py-2.5 text-sm bg-white w-24 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all font-sans"
                >
                  {COUNTRY_CODES.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.code}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  name="phoneNo"
                  value={formData.phoneNo}
                  onChange={handleChange}
                  onBlur={() => handleBlur("phoneNo")}
                  placeholder="9876543210"
                  className={`${getInputClass("phoneNo")} flex-grow`}
                />
              </div>
              {touched.phoneNo && errors.phoneNo && (
                <span className="text-[10px] text-red-500 mt-1 font-medium font-sans">{errors.phoneNo}</span>
              )}
            </div>

            {/* Country */}
            <div className="flex flex-col">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-0.5 font-sans">
                Country <Asterisk className="w-2.5 h-2.5 text-rose-500" />
              </label>
              <select
                name="country"
                value={formData.country}
                onChange={handleChange}
                onBlur={() => handleBlur("country")}
                className={getInputClass("country")}
              >
                <option value="">Select Country</option>
                {COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              {touched.country && errors.country && (
                <span className="text-[10px] text-red-500 mt-1 font-medium font-sans">{errors.country}</span>
              )}
            </div>

            {/* City */}
            <div className="flex flex-col">
              <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-0.5 font-sans">
                City <Asterisk className="w-2.5 h-2.5 text-rose-500" />
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                onBlur={() => handleBlur("city")}
                placeholder="Enter city"
                className={getInputClass("city")}
              />
              {touched.city && errors.city && (
                <span className="text-[10px] text-red-500 mt-1 font-medium font-sans">{errors.city}</span>
              )}
            </div>

            {/* PAN Number */}
            <div className="flex flex-col relative">
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-0.5 font-sans">
                  PAN Number <Asterisk className="w-2.5 h-2.5 text-rose-500" />
                </label>
                <div className="relative inline-block">
                  <button
                    type="button"
                    onMouseEnter={() => setActiveTooltip("pan")}
                    onMouseLeave={() => setActiveTooltip(null)}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveTooltip(activeTooltip === "pan" ? null : "pan");
                    }}
                    className="text-slate-400 hover:text-blue-600 focus:outline-none transition-colors p-0.5 flex items-center justify-center rounded-full hover:bg-slate-100"
                    aria-label="PAN Information"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </button>
                  {activeTooltip === "pan" && (
                    <div className="absolute bottom-full right-0 mb-2 w-64 p-3 bg-slate-900 text-white text-xs rounded-xl shadow-xl z-20 font-sans leading-relaxed text-left border border-slate-800">
                      <div className="font-semibold text-blue-400 mb-1 font-sans">Why is this collected?</div>
                      <p className="font-sans text-[11px] text-slate-200">
                        Required for financial background checks and compliance with tax regulation standards.
                      </p>
                      <div className="font-semibold text-blue-400 mt-2 mb-1 font-sans">Local Processing</div>
                      <p className="font-sans text-[11px] text-slate-200">
                        Processed strictly client-side on your browser. This data is never stored, tracked, or uploaded.
                      </p>
                      <div className="absolute top-full right-1.5 w-2 h-2 bg-slate-900 rotate-45 border-r border-b border-slate-800" />
                    </div>
                  )}
                </div>
              </div>
              <input
                type="text"
                name="pan"
                value={formData.pan}
                onChange={handleChange}
                onBlur={() => handleBlur("pan")}
                placeholder="ABCDE1234F"
                className={`${getInputClass("pan")} font-mono uppercase tracking-wider`}
              />
              {touched.pan && errors.pan && (
                <span className="text-[10px] text-red-500 mt-1 font-medium font-sans">{errors.pan}</span>
              )}
            </div>

            {/* Aadhaar Number */}
            <div className="flex flex-col relative">
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-0.5 font-sans">
                  Aadhaar Number <Asterisk className="w-2.5 h-2.5 text-rose-500" />
                </label>
                <div className="relative inline-block">
                  <button
                    type="button"
                    onMouseEnter={() => setActiveTooltip("aadhaar")}
                    onMouseLeave={() => setActiveTooltip(null)}
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveTooltip(activeTooltip === "aadhaar" ? null : "aadhaar");
                    }}
                    className="text-slate-400 hover:text-blue-600 focus:outline-none transition-colors p-0.5 flex items-center justify-center rounded-full hover:bg-slate-100"
                    aria-label="Aadhaar Information"
                  >
                    <Info className="w-3.5 h-3.5" />
                  </button>
                  {activeTooltip === "aadhaar" && (
                    <div className="absolute bottom-full right-0 mb-2 w-64 p-3 bg-slate-900 text-white text-xs rounded-xl shadow-xl z-20 font-sans leading-relaxed text-left border border-slate-800">
                      <div className="font-semibold text-blue-400 mb-1 font-sans">Why is this collected?</div>
                      <p className="font-sans text-[11px] text-slate-200">
                        Required as a unique identity proof to prevent fake profiles and secure account access.
                      </p>
                      <div className="font-semibold text-blue-400 mt-2 mb-1 font-sans">Local Processing</div>
                      <p className="font-sans text-[11px] text-slate-200">
                        Processed strictly client-side on your browser. This data is never stored, tracked, or uploaded.
                      </p>
                      <div className="absolute top-full right-1.5 w-2 h-2 bg-slate-900 rotate-45 border-r border-b border-slate-800" />
                    </div>
                  )}
                </div>
              </div>
              <input
                type="text"
                name="aadhaar"
                value={formData.aadhaar}
                onChange={handleChange}
                onBlur={() => handleBlur("aadhaar")}
                placeholder="1234 5678 9012"
                className={`${getInputClass("aadhaar")} font-mono`}
              />
              {touched.aadhaar && errors.aadhaar && (
                <span className="text-[10px] text-red-500 mt-1 font-medium font-sans">{errors.aadhaar}</span>
              )}
            </div>
          </form>
        </div>

        {/* Footer / CTA */}
        <div className="p-8 bg-slate-50 border-t border-slate-200 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center space-x-2">
            <div className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${isFormValid ? "bg-green-500 shadow-md shadow-green-200" : hasAnyErrors ? "bg-red-500" : "bg-amber-400"}`}></div>
            <span className="text-xs text-slate-500 italic font-medium font-sans">
              {isFormValid ? "Form is completely valid" : hasAnyErrors ? "Form has validation errors" : "Please fill out all required fields"}
            </span>
          </div>
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={handleCancel}
              className="px-6 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer font-sans"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!isFormValid}
              className={`px-8 py-2.5 text-sm font-semibold rounded-lg transition-all font-sans ${
                isFormValid
                  ? "bg-blue-600 hover:bg-blue-700 text-white cursor-pointer shadow-md active:scale-98"
                  : "bg-slate-300 text-white cursor-not-allowed shadow-inner"
              }`}
            >
              Submit Details
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
