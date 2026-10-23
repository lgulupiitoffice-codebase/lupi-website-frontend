import Logo from "@/assets/lgulogo.png";
import type { Services } from "@/axios/services/service-api";
import { CircleCheck, Clock, Download, X, Building2, Tag, Layers, MapPin, User, Receipt, FileText } from "lucide-react";

type GuideModalProps = {
  service: Services;
  closeModal: () => void;
};

export default function GuideModal({ service, closeModal }: GuideModalProps) {
  return (
    <div className="relative z-80 w-full max-w-3xl max-h-[80vh] overflow-y-auto rounded-3xl bg-white border border-slate-200 text-slate-800 shadow-2xl p-4 sm:p-6 md:p-8 space-y-6 scrollbar-thin scrollbar-thumb-slate-300">
      
      {/* Close Button */}
      <button
        onClick={closeModal}
        className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 hover:bg-emerald-100 text-slate-500 hover:text-emerald-700 transition-all duration-300 border border-slate-200 cursor-pointer z-10"
        aria-label="Close modal"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Header / Logo Section */}
      <div className="flex items-center gap-3.5 pr-10">
        <img
          src={Logo}
          alt="Municipality of Lupi Logo"
          className="h-12 sm:h-14 w-auto object-contain filter drop-shadow-sm shrink-0"
        />

        <div className="flex flex-col text-left">
          <span className="text-base sm:text-lg font-black tracking-wider bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent uppercase">
            Municipality of Lupi
          </span>
          <span className="text-xs font-bold text-emerald-700 tracking-widest uppercase">
            Camarines Sur
          </span>
        </div>
      </div>

      {/* Service Title */}
      <div className="border-b border-slate-100 pb-4">
        <h1 className="font-extrabold text-xl sm:text-2xl text-slate-900 tracking-tight leading-snug">
          {service.serviceName}
        </h1>
      </div>

      {/* Metadata Section Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
          <Building2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="flex flex-col text-xs">
            <span className="text-slate-500 font-medium">Department</span>
            <span className="font-bold text-slate-900 text-sm mt-0.5">
              {service.departmentId.department}
            </span>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
          <Tag className="h-5 w-5 text-teal-600 shrink-0 mt-0.5" />
          <div className="flex flex-col text-xs">
            <span className="text-slate-500 font-medium">Classification</span>
            <span className="font-bold text-slate-900 text-sm mt-0.5">
              {service.classification}
            </span>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
          <Layers className="h-5 w-5 text-cyan-600 shrink-0 mt-0.5" />
          <div className="flex flex-col text-xs">
            <span className="text-slate-500 font-medium">Transaction Type</span>
            <span className="font-bold text-slate-900 text-sm mt-0.5">
              {service.transaction}
            </span>
          </div>
        </div>
      </div>

      {/* Requirements Section */}
      <div className="space-y-3">
        <h2 className="font-bold tracking-tight text-base sm:text-lg text-slate-900 flex items-center gap-2">
          <FileText className="h-5 w-5 text-emerald-600" />
          Requirements
        </h2>

        <div className="space-y-2.5">
          {service.requirements.map((r, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs sm:text-sm"
            >
              <div className="flex items-start gap-2.5 flex-1">
                <CircleCheck className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <span className="font-medium text-slate-800">
                  {r.requirement}
                </span>
              </div>

              <div className="flex items-center gap-1.5 text-emerald-800 bg-emerald-100/80 px-3 py-1.5 rounded-xl border border-emerald-200 self-start sm:self-auto shrink-0">
                <MapPin className="h-3.5 w-3.5 text-emerald-600" />
                <span className="font-semibold text-xs">Where to Secure:</span>
                <span className="text-xs">{r.whereToSecure}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Client Steps Section */}
      <div className="space-y-3">
        <h2 className="font-bold tracking-tight text-base sm:text-lg text-slate-900">
          Client Steps & Process
        </h2>

        <div className="space-y-4">
          {service.clientSteps.map((step, idx) => (
            <div
              key={idx}
              className="relative p-4 sm:p-5 rounded-2xl bg-sky-50/40 border border-sky-100 space-y-3"
            >
              {/* Step Header & Processing Time */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-sky-100">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider shadow-sm">
                  Step {idx + 1}
                </span>

                <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-xs">
                  <Clock className="w-3.5 h-3.5 text-teal-600" />
                  <span>Processing Time: <strong className="text-slate-900">{step.processingTime}</strong></span>
                </div>
              </div>

              {/* Step Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="space-y-1">
                  <span className="font-bold text-slate-400 text-xs uppercase tracking-wider">
                    Client Step
                  </span>
                  <p className="text-slate-800 font-medium">{step.step}</p>
                </div>

                <div className="space-y-1">
                  <span className="font-bold text-slate-400 text-xs uppercase tracking-wider">
                    Agency Action
                  </span>
                  <p className="text-slate-700">{step.agencyAction}</p>
                </div>

                <div className="space-y-1 flex items-start gap-2 pt-1">
                  <User className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-400 text-xs uppercase tracking-wider block">
                      Person Responsible
                    </span>
                    <p className="text-slate-800 font-medium">{step.personResponsible}</p>
                  </div>
                </div>

                <div className="space-y-1 flex items-start gap-2 pt-1">
                  <Receipt className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-400 text-xs uppercase tracking-wider block">
                      Fees
                    </span>
                    <p className="text-slate-800 font-medium">{step.fees}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Downloadable Forms Section */}
      {service.downloadableForms && service.downloadableForms.length > 0 && (
        <div className="space-y-3 pt-2">
          <h2 className="font-bold tracking-tight text-base sm:text-lg text-slate-900">
            Downloadable Forms
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {service.downloadableForms.map((d, idx) => (
              <a
                key={idx}
                href={d.documentUrl || undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 font-semibold bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm rounded-xl flex items-center justify-between gap-2 shadow-md hover:shadow-lg transition-all duration-300 cursor-pointer group"
              >
                <span className="truncate">{d.title}</span>
                <Download className="h-4 w-4 shrink-0 group-hover:translate-y-0.5 transition-transform" />
              </a>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}