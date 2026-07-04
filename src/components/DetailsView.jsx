import { useLocation, useNavigate } from "react-router-dom";
import { CheckCircle, ArrowLeft, Shield } from "lucide-react";
import { motion } from "motion/react";

export default function DetailsView() {
  const location = useLocation();
  const navigate = useNavigate();
  const formData = location.state?.formData;

  if (!formData) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4" style={{ backgroundColor: "#f8fafc" }}>
        <div className="bg-white p-8 rounded-xl shadow-2xl border border-slate-200 max-w-md w-full text-center">
          <div className="text-red-500 mb-4 text-5xl">⚠️</div>
          <h2 className="text-xl font-bold text-slate-900 mb-2 font-sans">No Data Received</h2>
          <p className="text-slate-500 text-sm mb-6 font-sans">
            It looks like you haven't filled out the registration form yet.
          </p>
          <button
            onClick={() => navigate("/")}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-all font-sans cursor-pointer shadow-md"
          >
            <ArrowLeft className="w-4 h-4" />
            Go to Registration
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center" style={{ backgroundColor: "#f8fafc" }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="max-w-md w-full bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden p-8 text-center"
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, type: "spring", stiffness: 150 }}
          className="inline-flex items-center justify-center w-16 h-16 bg-green-50 rounded-full mb-5 border border-green-200"
        >
          <CheckCircle className="w-10 h-10 text-green-600" />
        </motion.div>

        <h1 className="text-2xl font-bold tracking-tight text-slate-900 font-sans mb-2">
          Registered Successfully!
        </h1>
        <p className="text-slate-500 text-sm font-sans mb-8">
          Thank you, <span className="font-semibold text-slate-800">{formData.firstName} {formData.lastName}</span>. Your account registration is complete.
        </p>

        <div className="border-t border-slate-100 pt-6 space-y-6">
          {/* Privacy Footnote */}
          <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 text-left">
            <Shield className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
            <div className="text-xs font-sans text-slate-500 leading-relaxed">
              Your sensitive documentation data (PAN & Aadhaar) is processed locally on this preview route and encrypted securely in-memory.
            </div>
          </div>

          {/* Action Button */}
          <button
            onClick={() => navigate("/")}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors font-sans cursor-pointer shadow-md shadow-blue-100"
          >
            <ArrowLeft className="w-4 h-4" />
            Register Another Account
          </button>
        </div>
      </motion.div>
    </div>
  );
}
