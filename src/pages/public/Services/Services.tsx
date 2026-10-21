import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  Search,
  Clock,
  Download,
  X,
  CheckCircle2,
  AlertCircle,
  Coins,
  HeartPulse,
  Landmark,
  ShieldCheck,
  ChevronRight,
  FileText,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import useInOutAnimation from "@/hooks/useInOutAnimation";

// Interfaces
export interface DownloadableForm {
  title: string;
  fileSize: string;
  fileType: string;
  downloadUrl: string;
}

export interface ServiceStep {
  stepNo: number;
  title: string;
  description: string;
  officeOrWindow: string;
  duration: string;
}
export interface Reqs {
  title: string;
  reqs: string[];
}
export interface Requirements {
  category: string;
  requirement: Reqs[];
}

export interface LGUService {
  id: string;
  title: string;
  description: string;
  targetClients: string;
  processingTime: string;
  fees: string;
  requirements: Requirements[];
  steps: ServiceStep[];
  downloadableForms: DownloadableForm[];
}

export interface Department {
  id: string;
  name: string;
  code: string;
  description: string;
  icon: any;
  services: LGUService[];
}

export default function LupiServicesSection() {
  const animate = useInOutAnimation();

  // State
  const [selectedDepartment, setSelectedDepartment] =
    useState<Department | null>(null);
  const [selectedService, setSelectedService] = useState<LGUService | null>(
    null,
  );
  const [searchTerm, setSearchTerm] = useState("");

  // Sample Data tailored for LGU Lupi, Camarines Sur
  const departmentsData: Department[] = [
    {
      id: "dept-2",
      name: "Municipal Civil Registrar",
      code: "MCR",
      description:
        "Responsible for recording and preserving vital events such as births, marriages, and deaths occurring within Lupi.",
      icon: Landmark,
      services: [
        {
          id: "s-201",
          title: "Issuance of Birth Certificate (Certified True Copy)",
          description:
            "Request official annotated or certified true copies of registered birth certificates.",
          targetClients: "General Public",
          processingTime: "30 Minutes",
          fees: "₱150.00 per copy + ₱30.00 Documentary Stamp Tax",
          requirements: [
            {
              category: "Timely Registration of Birth",
              requirement: [
                {
                  title: "For legitimate children",
                  reqs: ["Certificate of Marriage of Parents"],
                },
                {
                  title: "For illegitimate children",
                  reqs: [
                    "Affidavit of Admission of Paternity (AAP)",
                    "Affidavit to Use the Surname of the Father (AUSF)",
                    "Government issued ID",
                    "Community Tax Certificate",
                  ],
                },
              ],
            },
            {
              category: "Delayed Registration of Birth",
              requirement: [
                {
                  title: "For legitimate children",
                  reqs: [
                    "PSA Negative Certification of Birth",
                    "Baptismal Certificate",
                    "Voter’s Certification",
                  ],
                },
                {
                  title: "For illegitimate children",
                  reqs: [
                    "Affidavit of Admission of Paternity (AAP)",
                    "Affidavit to Use the Surname of the Father (AUSF)",
                    "Affidavit for Delayed Registration of Birth",
                    "Government issued ID",
                    "Community Tax Certificate",
                  ],
                },
              ],
            },
          ],
          steps: [
            {
              stepNo: 1,
              title: "Filing Request",
              description:
                "Fill out request form and submit at Civil Registry window.",
              officeOrWindow: "MCR Window 1",
              duration: "10 minutes",
            },
            {
              stepNo: 2,
              title: "Verification & Payment",
              description: "Database lookup and fee payment at collector.",
              officeOrWindow: "Treasury Counter",
              duration: "10 minutes",
            },
            {
              stepNo: 3,
              title: "Document Release",
              description: "Receive certified copy with municipal seal.",
              officeOrWindow: "MCR Releasing Counter",
              duration: "10 minutes",
            },
          ],
          downloadableForms: [
            {
              title: "Civil Registry Request Form",
              fileSize: "145 KB",
              fileType: "PDF",
              downloadUrl: "#",
            },
          ],
        },
        {
          id: "s-202",
          title: "Application for Marriage License",
          description:
            "Processing requirements and license issuance for couples intending to marry in Lupi.",
          targetClients: "Contracting Parties",
          processingTime: "10 Days Posting + 1 Day Processing",
          fees: "₱300.00 Marriage License Fee",
          requirements: [
            {
              category: "Timely Registration of Marriage",
              requirement: [
                {
                  title: "With Marriage License",
                  reqs: [
                    "Accomplished Certificate of Marriage",
                    "Certificate of Registration and Authority to Solemnize Marriage (CRASM) of the Solemnizing Officer",
                  ],
                },
                {
                  title: "Marriage Exempt from License Requirement",
                  reqs: [
                    "Accomplished Certificate of Marriage",
                    "Certificate of Registration and Authority to Solemnize Marriage (CRASM) of the Solemnizing Officer",
                    "Affidavit of Cohabitation",
                    "Affidavit of Solemnizing Officer",
                  ],
                },
              ],
            },
            {
              category: "Delayed Registration of Marriage",
              requirement: [
                {
                  title: "With Marriage License",
                  reqs: [
                    "PSA Negative Certification of Marriage",
                    "Accomplished Certificate of Marriage",
                    "Certificate of Registration and Authority to Solemnize Marriage (CRASM) of the Solemnizing Officer",
                    "Affidavit for Delayed Registration of Marriage",
                    "Government issued ID",
                    "Community Tax Certificate (Cedula)",
                  ],
                },
                {
                  title: "Marriage Exempt from License Requirement",
                  reqs: [
                    "PSA Negative Result Certification of Marriage",
                    "Accomplished Certificate of Marriage",
                    "Certificate of Registration and Authority to Solemnize Marriage (CRASM)of the Solemnizing Officer",
                    "Affidavit of Solemnizing Officer",
                    "Affidavit for Delayed Registration of Marriage",
                    "Government issued ID",
                    "Community Tax Certificate (Cedula)",
                  ],
                },
              ],
            },
          ],
          steps: [
            {
              stepNo: 1,
              title: "Document Screening",
              description: "Submit all prerequisites for completeness review.",
              officeOrWindow: "MCR Desk 3",
              duration: "30 minutes",
            },
            {
              stepNo: 2,
              title: "Notice Posting",
              description:
                "10 consecutive days posting of marriage application notice.",
              officeOrWindow: "Municipal Bulletin Board",
              duration: "10 Days",
            },
            {
              stepNo: 3,
              title: "License Claiming",
              description: "Claim signed Marriage License after 10-day period.",
              officeOrWindow: "MCR Window 2",
              duration: "15 minutes",
            },
          ],
          downloadableForms: [
            {
              title: "Marriage License Application Form",
              fileSize: "310 KB",
              fileType: "PDF",
              downloadUrl: "#",
            },
          ],
        },
        {
          id: "s-203",
          title: "Registration of Live Birth",
          description:
            "Registration of births occurring within the municipality to establish and officially record the child's civil status and identity.",
          targetClients: "Parents / Guardians / Informants",
          processingTime: "30 Minutes",
          fees: "Based on applicable municipal fees",
          requirements: [
            {
              category: "Timely Registration of Birth",
              requirement: [
                {
                  title: "For legitimate children",
                  reqs: [
                    "Accomplished Certificate of Live Birth",
                    "Certificate of Marriage of Parents",
                    "Valid Government-issued ID of parents",
                  ],
                },
                {
                  title: "For illegitimate children",
                  reqs: [
                    "Accomplished Certificate of Live Birth",
                    "Affidavit of Admission of Paternity (AAP), if applicable",
                    "Affidavit to Use the Surname of the Father (AUSF), if applicable",
                    "Valid Government-issued ID of mother",
                    "Valid Government-issued ID of father, if acknowledging paternity",
                  ],
                },
              ],
            },
            {
              category: "Delayed Registration of Birth",
              requirement: [
                {
                  title: "General Requirements",
                  reqs: [
                    "PSA Negative Certification of Birth",
                    "Accomplished Certificate of Live Birth",
                    "Baptismal Certificate, if applicable",
                    "School records or other supporting documents",
                    "Valid Government-issued ID",
                    "Affidavit for Delayed Registration of Birth",
                  ],
                },
              ],
            },
          ],
          steps: [
            {
              stepNo: 1,
              title: "Submission of Documents",
              description:
                "Submit the accomplished Certificate of Live Birth and supporting documents for evaluation.",
              officeOrWindow: "MCR Registration Desk",
              duration: "10 minutes",
            },
            {
              stepNo: 2,
              title: "Verification & Registration",
              description:
                "Civil registry personnel verify the submitted information and register the birth.",
              officeOrWindow: "MCR Registration Desk",
              duration: "10 minutes",
            },
            {
              stepNo: 3,
              title: "Release of Document",
              description:
                "Receive the registered copy or applicable certification after processing.",
              officeOrWindow: "MCR Releasing Counter",
              duration: "10 minutes",
            },
          ],
          downloadableForms: [
            {
              title: "Certificate of Live Birth Form",
              fileSize: "180 KB",
              fileType: "PDF",
              downloadUrl: "#",
            },
          ],
        },

        {
          id: "s-204",
          title: "Registration of Death",
          description:
            "Registration and recording of deaths occurring within the municipality in accordance with civil registration requirements.",
          targetClients:
            "Immediate Family / Informants / Authorized Representatives",
          processingTime: "30 Minutes",
          fees: "Based on applicable municipal fees",
          requirements: [
            {
              category: "Timely Registration of Death",
              requirement: [
                {
                  title: "General Requirements",
                  reqs: [
                    "Accomplished Certificate of Death",
                    "Medical Certificate or Certification of Death",
                    "Valid Government-issued ID of informant",
                  ],
                },
              ],
            },
            {
              category: "Delayed Registration of Death",
              requirement: [
                {
                  title: "General Requirements",
                  reqs: [
                    "PSA Negative Certification of Death",
                    "Accomplished Certificate of Death",
                    "Affidavit for Delayed Registration of Death",
                    "Supporting documents establishing the fact of death",
                    "Valid Government-issued ID of informant",
                  ],
                },
              ],
            },
          ],
          steps: [
            {
              stepNo: 1,
              title: "Submission of Death Certificate",
              description:
                "Submit the accomplished Certificate of Death and required supporting documents.",
              officeOrWindow: "MCR Registration Desk",
              duration: "10 minutes",
            },
            {
              stepNo: 2,
              title: "Verification & Registration",
              description:
                "Civil registry personnel verify the details and record the death in the civil registry.",
              officeOrWindow: "MCR Registration Desk",
              duration: "10 minutes",
            },
            {
              stepNo: 3,
              title: "Release",
              description:
                "Receive the registered death certificate or applicable certification.",
              officeOrWindow: "MCR Releasing Counter",
              duration: "10 minutes",
            },
          ],
          downloadableForms: [
            {
              title: "Certificate of Death Form",
              fileSize: "175 KB",
              fileType: "PDF",
              downloadUrl: "#",
            },
          ],
        },

        {
          id: "s-205",
          title: "Registration of Marriage",
          description:
            "Registration and recording of marriages solemnized within the municipality and submission of supporting civil registry documents.",
          targetClients: "Married Couples / Solemnizing Officers",
          processingTime: "30 Minutes",
          fees: "Based on applicable municipal fees",
          requirements: [
            {
              category: "Marriage Registration",
              requirement: [
                {
                  title: "With Marriage License",
                  reqs: [
                    "Accomplished Certificate of Marriage",
                    "Marriage License",
                    "Valid Government-issued ID, if required",
                    "Certificate of Registration and Authority to Solemnize Marriage (CRASM) of the Solemnizing Officer",
                  ],
                },
                {
                  title: "Marriage Exempt from License Requirement",
                  reqs: [
                    "Accomplished Certificate of Marriage",
                    "Affidavit of Cohabitation, if applicable",
                    "Affidavit of Solemnizing Officer, if applicable",
                    "Certificate of Registration and Authority to Solemnize Marriage (CRASM)",
                  ],
                },
              ],
            },
          ],
          steps: [
            {
              stepNo: 1,
              title: "Submission of Certificate",
              description:
                "Submit the duly accomplished Certificate of Marriage and supporting documents.",
              officeOrWindow: "MCR Registration Desk",
              duration: "10 minutes",
            },
            {
              stepNo: 2,
              title: "Document Verification",
              description:
                "Civil registry personnel review the submitted marriage documents.",
              officeOrWindow: "MCR Desk 2",
              duration: "10 minutes",
            },
            {
              stepNo: 3,
              title: "Registration & Filing",
              description:
                "The marriage record is registered and filed with the Municipal Civil Registrar.",
              officeOrWindow: "MCR Records Section",
              duration: "10 minutes",
            },
          ],
          downloadableForms: [
            {
              title: "Certificate of Marriage Form",
              fileSize: "165 KB",
              fileType: "PDF",
              downloadUrl: "#",
            },
          ],
        },

        {
          id: "s-206",
          title: "Correction of Clerical or Typographical Error",
          description:
            "Processing of applications for correction of clerical or typographical errors appearing in civil registry documents, subject to applicable laws and regulations.",
          targetClients: "Record Owner / Authorized Representative",
          processingTime: "Depends on Case",
          fees: "Based on applicable municipal fees",
          requirements: [
            {
              category: "General Requirements",
              requirement: [
                {
                  title: "Application Requirements",
                  reqs: [
                    "Accomplished Petition for Correction",
                    "Copy of the civil registry document to be corrected",
                    "PSA copy, if applicable",
                    "Valid Government-issued ID",
                    "Supporting documents proving the correct information",
                  ],
                },
              ],
            },
          ],
          steps: [
            {
              stepNo: 1,
              title: "Filing of Petition",
              description:
                "Submit the petition and supporting documents to the Municipal Civil Registrar.",
              officeOrWindow: "MCR Legal/Registration Desk",
              duration: "30 minutes",
            },
            {
              stepNo: 2,
              title: "Evaluation",
              description:
                "The Civil Registrar evaluates the petition and supporting documents.",
              officeOrWindow: "MCR Evaluation Desk",
              duration: "Varies",
            },
            {
              stepNo: 3,
              title: "Processing & Annotation",
              description:
                "Upon approval, the appropriate correction or annotation is processed.",
              officeOrWindow: "MCR Records Section",
              duration: "Depends on Case",
            },
          ],
          downloadableForms: [
            {
              title: "Petition for Correction of Clerical Error",
              fileSize: "220 KB",
              fileType: "PDF",
              downloadUrl: "#",
            },
          ],
        },

        {
          id: "s-207",
          title: "Legitimation of Children by Subsequent Marriage",
          description:
            "Processing of documents for the legitimation of children whose parents subsequently marry and who meet the requirements provided by law.",
          targetClients: "Parents / Child / Authorized Representative",
          processingTime: "1–2 Hours",
          fees: "Based on applicable municipal fees",
          requirements: [
            {
              category: "Legitimation Requirements",
              requirement: [
                {
                  title: "General Requirements",
                  reqs: [
                    "Certificate of Live Birth of the child",
                    "Certificate of Marriage of parents",
                    "Valid Government-issued IDs of parents",
                    "Affidavit of Legitimation, if required",
                    "Other supporting documents as may be required by the Civil Registrar",
                  ],
                },
              ],
            },
          ],
          steps: [
            {
              stepNo: 1,
              title: "Document Submission",
              description: "Submit the required documents for evaluation.",
              officeOrWindow: "MCR Registration Desk",
              duration: "20 minutes",
            },
            {
              stepNo: 2,
              title: "Evaluation",
              description:
                "Civil registry personnel verify the eligibility and completeness of the documents.",
              officeOrWindow: "MCR Evaluation Desk",
              duration: "30 minutes",
            },
            {
              stepNo: 3,
              title: "Annotation",
              description:
                "Approved legitimation is recorded and the appropriate annotation is processed.",
              officeOrWindow: "MCR Records Section",
              duration: "Varies",
            },
          ],
          downloadableForms: [
            {
              title: "Application for Legitimation",
              fileSize: "190 KB",
              fileType: "PDF",
              downloadUrl: "#",
            },
          ],
        },

        {
          id: "s-208",
          title: "Annotation of Civil Registry Records",
          description:
            "Processing of requests for annotation of civil registry records based on approved court orders, administrative proceedings, or other legally recognized documents.",
          targetClients: "Record Owner / Authorized Representative",
          processingTime: "Depends on Case",
          fees: "Based on applicable municipal fees",
          requirements: [
            {
              category: "Annotation Requirements",
              requirement: [
                {
                  title: "General Requirements",
                  reqs: [
                    "Certified copy of the civil registry document",
                    "Court Order, Administrative Order, or other supporting legal document, when applicable",
                    "Valid Government-issued ID",
                    "Other supporting documents required for the specific annotation",
                  ],
                },
              ],
            },
          ],
          steps: [
            {
              stepNo: 1,
              title: "Submission of Documents",
              description:
                "Submit the civil registry document and legal or supporting documents.",
              officeOrWindow: "MCR Records Section",
              duration: "30 minutes",
            },
            {
              stepNo: 2,
              title: "Document Evaluation",
              description:
                "The submitted documents are reviewed for completeness and validity.",
              officeOrWindow: "MCR Evaluation Desk",
              duration: "Varies",
            },
            {
              stepNo: 3,
              title: "Processing of Annotation",
              description:
                "The approved annotation is recorded in the applicable civil registry record.",
              officeOrWindow: "MCR Records Section",
              duration: "Depends on Case",
            },
          ],
          downloadableForms: [
            {
              title: "Civil Registry Annotation Request Form",
              fileSize: "160 KB",
              fileType: "PDF",
              downloadUrl: "#",
            },
          ],
        },

        {
          id: "s-209",
          title: "Request for Civil Registry Certification",
          description:
            "Issuance of certifications and certified copies of available civil registry records maintained by the Municipal Civil Registrar.",
          targetClients: "General Public / Authorized Representatives",
          processingTime: "30 Minutes",
          fees: "Based on applicable municipal fees",
          requirements: [
            {
              category: "Certification Request",
              requirement: [
                {
                  title: "General Requirements",
                  reqs: [
                    "Accomplished Civil Registry Request Form",
                    "Valid Government-issued ID",
                    "Authorization Letter and valid IDs of both parties, if requested by a representative",
                  ],
                },
              ],
            },
          ],
          steps: [
            {
              stepNo: 1,
              title: "Request Filing",
              description:
                "Fill out the civil registry request form and submit it to the designated window.",
              officeOrWindow: "MCR Window 1",
              duration: "10 minutes",
            },
            {
              stepNo: 2,
              title: "Record Verification",
              description:
                "Personnel search and verify the availability of the requested record.",
              officeOrWindow: "MCR Records Section",
              duration: "10 minutes",
            },
            {
              stepNo: 3,
              title: "Release of Certification",
              description:
                "Receive the requested certification or certified copy.",
              officeOrWindow: "MCR Releasing Counter",
              duration: "10 minutes",
            },
          ],
          downloadableForms: [
            {
              title: "Civil Registry Certification Request Form",
              fileSize: "145 KB",
              fileType: "PDF",
              downloadUrl: "#",
            },
          ],
        },

        {
          id: "s-210",
          title: "Endorsement of Civil Registry Documents to PSA",
          description:
            "Processing and endorsement of civil registry documents and records to the Philippine Statistics Authority (PSA) when required.",
          targetClients: "Record Owners / Authorized Representatives",
          processingTime: "Depends on Case",
          fees: "Based on applicable municipal fees",
          requirements: [
            {
              category: "Endorsement Requirements",
              requirement: [
                {
                  title: "General Requirements",
                  reqs: [
                    "Civil registry document or available local record",
                    "PSA Negative Certification, if applicable",
                    "Valid Government-issued ID",
                    "Supporting documents establishing the correct civil registry information",
                  ],
                },
              ],
            },
          ],
          steps: [
            {
              stepNo: 1,
              title: "Document Submission",
              description:
                "Submit the local civil registry record and required supporting documents.",
              officeOrWindow: "MCR Records Section",
              duration: "30 minutes",
            },
            {
              stepNo: 2,
              title: "Evaluation",
              description:
                "Civil registry personnel evaluate the documents for endorsement.",
              officeOrWindow: "MCR Evaluation Desk",
              duration: "Varies",
            },
            {
              stepNo: 3,
              title: "Endorsement",
              description:
                "The appropriate documents are prepared and endorsed to PSA when applicable.",
              officeOrWindow: "MCR Records Section",
              duration: "Depends on Case",
            },
          ],
          downloadableForms: [
            {
              title: "PSA Endorsement Request Form",
              fileSize: "155 KB",
              fileType: "PDF",
              downloadUrl: "#",
            },
          ],
        },
      ],
    },
    {
      id: "dept-3",
      name: "Municipal Social Welfare and Development Office",
      code: "MSDWDO",
      description:
        "Responsible for recording and preserving vital events such as births, marriages, and deaths occurring within Lupi.",
      icon: Landmark,
      services: [
        {
          id: "s-201",
          title: "Aid to Individual in Crisis Situation (AICS)",
          description:
            "Request official annotated or certified true copies of registered birth certificates.",
          targetClients: "General Public",
          processingTime: "30 Minutes",
          fees: "₱150.00 per copy + ₱30.00 Documentary Stamp Tax",
          requirements: [
            {
              category: "Timely Registration of Birth",
              requirement: [
                {
                  title: "Checlist of Requirements",
                  reqs: ["Certificate of Indigency", "Community Tax Certificate", ""],
                },
                {
                  title: "For Shelter Assistance",
                  reqs: ["Police Blotter"]
                },
                {
                  title: "For Medical Assistance",
                  reqs: ["Medical Abstract", "Medical Prescription"]
                }
               
              ],
            },
            
          ],
          steps: [
            {
              stepNo: 1,
              title: "Inquire",
              description:
                "Approach desk officer and inquire about the program",
              officeOrWindow: "MCR Window 1",
              duration: "5 minutes",
            },
            {
              stepNo: 2,
              title: "Verification & Payment",
              description: "Database lookup and fee payment at collector.",
              officeOrWindow: "Treasury Counter",
              duration: "10 minutes",
            },
            {
              stepNo: 3,
              title: "Document Release",
              description: "Receive certified copy with municipal seal.",
              officeOrWindow: "MCR Releasing Counter",
              duration: "10 minutes",
            },
          ],
          downloadableForms: [
            {
              title: "Civil Registry Request Form",
              fileSize: "145 KB",
              fileType: "PDF",
              downloadUrl: "#",
            },
          ],
        },
      ],
    },
     {
      id: "dept-4",
      name: "Human Resource Management Office",
      code: "HRMO",
      description:
        "Responsible for recording and preserving vital events such as births, marriages, and deaths occurring within Lupi.",
      icon: Landmark,
      services: [
        {
          id: "s-201",
          title: "Issuance of Service Record ",
          description:
            " A document requested by Municipal Officials/Employees.",
          targetClients: "Any official/employee who needs the document",
          processingTime: "1 day and i minute",
          fees: "None",
          requirements: [
            {
              category: "",
              requirement: [
                {
                  title: "Checlist of Requirements",
                  reqs: ["Request letter"],
                },
                
               
              ],
            },
            
          ],
          steps: [
            {
              stepNo: 1,
              title: "Inquire",
              description:
                "1.	Present the required request",
              officeOrWindow: "HRMO Office",
              duration: "1 day",
            },
            {
              stepNo: 2,
              title: "Release of document",
              description: "Wait for the document",
              officeOrWindow: "HRMO Office",
              duration: "1 minute",
            },
           
          ],
          downloadableForms: [
            {
              title: "Request Form",
              fileSize: "145 KB",
              fileType: "PDF",
              downloadUrl: "#",
            },
          ],
        },
        {
          id: "s-201",
          title: "Issuance of NOSI (Notice of Step Increment)",
          description:
            "A document requested by Municipal Officials/Employees.",
          targetClients: "Any official/employee who needs the document",
          processingTime: "11 minutes",
          fees: "None",
          requirements: [
            {
              category: "",
              requirement: [
                {
                  title: "Checlist of Requirements",
                  reqs: ["Request letter"],
                },
                
               
              ],
            },
            
          ],
          steps: [
            {
              stepNo: 1,
              title: "Inquire",
              description:
                "1.	Present the required request",
              officeOrWindow: "HRMO Office",
              duration: "10 min",
            },
            {
              stepNo: 2,
              title: "Recieved the document",
              description: "Release the document",
              officeOrWindow: "HRMO Office",
              duration: "1 minute",
            },
           
          ],
          downloadableForms: [
            {
              title: "Request Form",
              fileSize: "145 KB",
              fileType: "PDF",
              downloadUrl: "#",
            },
          ],
        },
      ],
    },
  ];

  // Search Logic
  const filteredDepartments = useMemo(() => {
    const searchLower = searchTerm.trim().toLowerCase();
    if (!searchLower) return departmentsData;

    return departmentsData
      .map((dept) => {
        const matchesDept =
          dept.name.toLowerCase().includes(searchLower) ||
          dept.description.toLowerCase().includes(searchLower);

        const matchingServices = dept.services.filter(
          (s) =>
            s.title.toLowerCase().includes(searchLower) ||
            s.description.toLowerCase().includes(searchLower),
        );

        if (matchesDept || matchingServices.length > 0) {
          return {
            ...dept,
            // If search matches specific services, keep only matching ones for focused table view
            services:
              matchingServices.length > 0 ? matchingServices : dept.services,
          };
        }
        return null;
      })
      .filter(Boolean) as Department[];
  }, [searchTerm]);

  return (
    <section
      id="services"
      className="relative w-full min-h-screen py-20 sm:py-28 px-4 sm:px-8 bg-slate-50 text-slate-800 overflow-hidden flex flex-col items-center"
    >
      {/* Background Soft Lighting Gradients */}
      <div className="absolute top-10 left-1/4 w-160 h-120 bg-emerald-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-140 h-140 bg-teal-100/50 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        variants={animate.containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ amount: 0.1 }}
        className="relative z-10 max-w-7xl mx-auto w-full flex flex-col gap-10 sm:gap-12"
      >
        {/* ================= 1. HEADER SECTION ================= */}
        <motion.div
          variants={animate.itemVariants}
          className="text-center max-w-3xl mx-auto space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 lg:mt-0 md:mt-0 mt-5 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-semibold tracking-wider uppercase backdrop-blur-md">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Municipality of Lupi Public Services</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900">
            Offices &{" "}
            <span className="bg-linear-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent">
              Citizen's Charter
            </span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Select a municipal department to view its complete list of public
            services, step-by-step procedures, and downloadable application
            forms.
          </p>
        </motion.div>

        {/* ================= 2. SEARCH BAR ================= */}
        <motion.div
          variants={animate.itemVariants}
          className="relative max-w-2xl mx-auto w-full"
        >
          <div className="flex items-center p-2 rounded-3xl bg-white border border-slate-200/90 shadow-lg shadow-slate-200/40">
            <Search className="ml-4 w-5 h-5 text-slate-400 shrink-0" />
            <input
              type="text"
              placeholder="Search departments or specific services (e.g. Building Permit, Birth Certificate)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2.5 bg-transparent text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="mr-2 p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </motion.div>

        {/* ================= 3. DEPARTMENT CARDS OR SERVICES TABLE ================= */}
        {!selectedDepartment ? (
          /* GRID OF DEPARTMENTS */
          <motion.div
            variants={animate.containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filteredDepartments.length > 0 ? (
              filteredDepartments.map((dept) => {
                const IconComp = dept.icon;
                return (
                  <motion.div
                    key={dept.id}
                    variants={animate.itemVariants}
                    whileHover={{ y: -5 }}
                    transition={{ duration: 0.2 }}
                    onClick={() => setSelectedDepartment(dept)}
                    className="group relative p-7 rounded-3xl bg-white border border-slate-200/90 shadow-md hover:shadow-xl hover:border-emerald-300 shadow-slate-200/50 transition-all cursor-pointer flex flex-col justify-between gap-6"
                  >
                    <div className="space-y-4">
                      {/* Top Badges & Icon */}
                      <div className="flex items-center justify-between">
                        <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                          <IconComp className="w-6 h-6" />
                        </div>
                        <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold border border-slate-200/80">
                          {dept.code}
                        </span>
                      </div>

                      {/* Title & Description */}
                      <div>
                        <h3 className="text-xl font-black text-slate-900 group-hover:text-emerald-600 transition-colors">
                          {dept.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-3 leading-relaxed">
                          {dept.description}
                        </p>
                      </div>
                    </div>

                    {/* Footer Info */}
                    <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-2">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100">
                        <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                        <span>{dept.services.length} Service(s) Available</span>
                      </div>

                      <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all">
                        Explore Table
                        <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <div className="col-span-full p-12 text-center text-slate-400 bg-white rounded-3xl border border-slate-200">
                No Lupi departments or services found matching "{searchTerm}".
              </div>
            )}
          </motion.div>
        ) : (
          /* DEPARTMENT SERVICES TABLE VIEW */
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Table Navigation Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 text-white shadow-lg">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSelectedDepartment(null)}
                  className="p-2.5 rounded-2xl bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white transition-all cursor-pointer"
                  title="Back to Departments"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                  <h3 className="text-lg sm:text-xl font-black">
                    {selectedDepartment.name}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Services Listing & Citizen's Charter Guidelines
                  </p>
                </div>
              </div>

              <div className="px-4 py-2 rounded-2xl bg-slate-800 text-emerald-400 border border-slate-700 text-xs font-bold">
                {selectedDepartment.services.length} Listed Service(s)
              </div>
            </div>

            {/* Services Table */}
            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-extrabold text-slate-500 uppercase tracking-wider">
                      <th className="py-4 px-6">Service Title & Scope</th>
                      <th className="py-4 px-6">Target Clients</th>
                      <th className="py-4 px-6">Processing Time</th>
                      <th className="py-4 px-6 text-center">Action Guide</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                    {selectedDepartment.services.map((service) => (
                      <tr
                        key={service.id}
                        className="hover:bg-emerald-50/30 transition-colors"
                      >
                        <td className="py-4 px-6 max-w-xs sm:max-w-md">
                          <h4 className="font-extrabold text-slate-900 leading-snug">
                            {service.title}
                          </h4>
                          <p className="text-xs text-slate-500 mt-1 line-clamp-2">
                            {service.description}
                          </p>
                        </td>
                        <td className="py-4 px-6 text-slate-700 font-medium">
                          {service.targetClients}
                        </td>
                        <td className="py-4 px-6">
                          <span className="inline-flex items-center gap-1.5 font-bold text-emerald-800 bg-emerald-100/80 px-3 py-1 rounded-full text-xs">
                            <Clock className="w-3.5 h-3.5 text-emerald-600" />
                            {service.processingTime}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <button
                            onClick={() => setSelectedService(service)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-md shadow-emerald-600/20 transition-all cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>Guide & Forms</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* ================= 4. STEP-BY-STEP GUIDANCE & FORMS MODAL ================= */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/70 backdrop-blur-md overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90vh] rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-y-auto flex flex-col"
            >
              {/* Modal Sticky Header */}
              <div className="sticky top-0 z-20 px-6 py-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-black text-sm sm:text-base leading-tight">
                      Service Step-by-Step Guide
                    </h3>
                    <p className="text-xs text-slate-400">
                      Municipality of Lupi Citizen's Charter
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedService(null)}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-8 text-slate-800">
                {/* 1. Service Title & Overview */}
                <div className="space-y-3">
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                    {selectedService.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {selectedService.description}
                  </p>
                </div>

                {/* 2. Key Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-[11px] font-bold text-slate-400 uppercase block">
                      Processing Time
                    </span>
                    <span className="text-sm font-extrabold text-slate-900">
                      {selectedService.processingTime}
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-[11px] font-bold text-slate-400 uppercase block">
                      Fees & Charges
                    </span>
                    <span className="text-sm font-extrabold text-emerald-700">
                      {selectedService.fees}
                    </span>
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1">
                    <span className="text-[11px] font-bold text-slate-400 uppercase block">
                      Target Clients
                    </span>
                    <span className="text-sm font-extrabold text-slate-900">
                      {selectedService.targetClients}
                    </span>
                  </div>
                </div>

                {/* 3. Document Requirements */}
                <div className="space-y-3">
                  <h4 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-emerald-600" />
                    Required Documents & Prerequisites
                  </h4>
                  {selectedService.requirements.map((req, idx) => (
                    <>
                      <h1 className="font-bold text-sm text-slate-900 flex items-center  gap-1">
                        <span>{req.category}</span>
                      </h1>
                      <div
                        key={idx}
                        className=" gap-2.5 p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200/80"
                      >
                        <div className="grid grid-cols-2 items-start justify-center gap-2.5 text-xs sm:text-sm text-slate-700">
                          {req.requirement.map((r, idx) => (
                            <div key={idx}>
                              <h1 className="font-semibold text-slate-600">
                                {r.title}
                              </h1>
                              {r.reqs.map((r, idx) => (
                                <ol
                                  key={idx}
                                  className="list-disc list-inside space-y-2"
                                >
                                  <li>{r}</li>
                                </ol>
                              ))}
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  ))}
                </div>

                {/* 4. Step-by-Step Guidance */}
                <div className="space-y-4">
                  <h4 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-emerald-600" />
                    Step-by-Step Application Procedure
                  </h4>

                  <div className="space-y-3">
                    {selectedService.steps.map((step) => (
                      <div
                        key={step.stepNo}
                        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-emerald-300 transition-colors"
                      >
                        <div className="flex items-start gap-3.5">
                          <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-sm">
                            0{step.stepNo}
                          </span>
                          <div>
                            <h5 className="font-extrabold text-sm text-slate-900">
                              {step.title}
                            </h5>
                            <p className="text-xs text-slate-600 mt-0.5">
                              {step.description}
                            </p>
                            <span className="inline-block mt-2 text-[11px] font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-lg">
                              Office: {step.officeOrWindow}
                            </span>
                          </div>
                        </div>

                        <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200/60 self-end sm:self-center">
                          {step.duration}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5. Downloadable Forms */}
                {selectedService.downloadableForms.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <h4 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                      <Download className="w-5 h-5 text-emerald-600" />
                      Downloadable Forms
                    </h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedService.downloadableForms.map((form, idx) => (
                        <a
                          key={idx}
                          href={form.downloadUrl}
                          className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 text-white hover:bg-slate-800 transition-all cursor-pointer group shadow-md"
                        >
                          <div className="space-y-1">
                            <p className="text-xs font-bold group-hover:text-emerald-400 transition-colors">
                              {form.title}
                            </p>
                            <span className="text-[10px] text-slate-400 font-medium">
                              {form.fileType} • {form.fileSize}
                            </span>
                          </div>
                          <div className="p-2 rounded-xl bg-slate-800 text-slate-300 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                            <Download className="w-4 h-4" />
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
