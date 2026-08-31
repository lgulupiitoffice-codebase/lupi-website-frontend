import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  Users,
  Search,
  Pencil,
  Trash2,
  X,
  Save,
  Mail,
  Briefcase,
  UserPlus,
} from "lucide-react";

// Types
export interface Employee {
  id: string;
  name: string;
  role: string;
  email: string;
  departmentId: string;
  status: "Active" | "On Leave" | "Inactive";
}

export interface Department {
  id: string;
  name: string;
  description: string;
  leadName: string;
  accentColor: string;
}

// Initial Sample Data
const INITIAL_DEPARTMENTS: Department[] = [
  {
    id: "dept-1",
    name: "Executive & Legal",
    description:
      "Policy formulation, legal oversight, and strategic administration.",
    leadName: "Hon. Gabriel Mendoza",
    accentColor: "from-emerald-500 to-teal-700",
  },
  {
    id: "dept-2",
    name: "Finance & Treasury",
    description:
      "Budget management, revenue generation, and financial auditing.",
    leadName: "Maria Santos",
    accentColor: "from-blue-500 to-indigo-700",
  },
  {
    id: "dept-3",
    name: "Health & Human Services",
    description:
      "Community healthcare, sanitation programs, and social welfare.",
    leadName: "Dr. Elena Agoncillo",
    accentColor: "from-rose-500 to-pink-700",
  },
  {
    id: "dept-4",
    name: "Public Works & Infrastructure",
    description:
      "Municipal projects, roads, public facilities, and urban planning.",
    leadName: "Engr. Roberto Reyes",
    accentColor: "from-amber-500 to-orange-700",
  },
];

const INITIAL_EMPLOYEES: Employee[] = [
  {
    id: "emp-1",
    name: "Hon. Gabriel Mendoza",
    role: "Department Lead / Legal Officer",
    email: "g.mendoza@lupi.gov.ph",
    departmentId: "dept-1",
    status: "Active",
  },
  {
    id: "emp-2",
    name: "Clara Recto",
    role: "Administrative Assistant",
    email: "c.recto@lupi.gov.ph",
    departmentId: "dept-1",
    status: "Active",
  },
  {
    id: "emp-3",
    name: "Maria Santos",
    role: "Municipal Treasurer",
    email: "m.santos@lupi.gov.ph",
    departmentId: "dept-2",
    status: "Active",
  },
  {
    id: "emp-4",
    name: "Juan Dela Cruz",
    role: "Revenue Officer",
    email: "j.delacruz@lupi.gov.ph",
    departmentId: "dept-2",
    status: "On Leave",
  },
  {
    id: "emp-5",
    name: "Dr. Elena Agoncillo",
    role: "Chief Health Officer",
    email: "e.agoncillo@lupi.gov.ph",
    departmentId: "dept-3",
    status: "Active",
  },
  {
    id: "emp-6",
    name: "Engr. Roberto Reyes",
    role: "City Engineer",
    email: "r.reyes@lupi.gov.ph",
    departmentId: "dept-4",
    status: "Active",
  },
];

const EMPTY_EMPLOYEE: Omit<Employee, "id" | "departmentId"> = {
  name: "",
  role: "",
  email: "",
  status: "Active",
};

export default function EmployeeDepartmentManagement() {
  const [departments] = useState<Department[]>(INITIAL_DEPARTMENTS);
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);

  // Modal & Selection State
  const [selectedDept, setSelectedDept] = useState<Department | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Editing State
  const [editingEmpId, setEditingEmpId] = useState<string | null>(null);
  const [editFormData, setEditFormData] =
    useState<Omit<Employee, "id" | "departmentId">>(EMPTY_EMPLOYEE);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // Filtered department employees
  const activeDeptEmployees = useMemo(() => {
    if (!selectedDept) return [];
    return employees.filter(
      (emp) =>
        emp.departmentId === selectedDept.id &&
        (emp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          emp.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
          emp.email.toLowerCase().includes(searchQuery.toLowerCase())),
    );
  }, [employees, selectedDept, searchQuery]);

  // Open Department Modal
  const handleOpenDeptModal = (dept: Department) => {
    setSelectedDept(dept);
    setSearchQuery("");
    setIsAddingNew(false);
    setEditingEmpId(null);
  };

  // Start Editing Employee
  const handleStartEdit = (emp: Employee) => {
    setIsAddingNew(false);
    setEditingEmpId(emp.id);
    setEditFormData({
      name: emp.name,
      role: emp.role,
      email: emp.email,
      status: emp.status,
    });
  };

  // Save Employee Changes
  const handleSaveEdit = (empId: string) => {
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === empId ? { ...emp, ...editFormData } : emp)),
    );
    setEditingEmpId(null);
  };

  // Add Employee Handler
  const handleSaveNew = () => {
    if (!selectedDept || !editFormData.name.trim()) return;

    const newEmp: Employee = {
      id: `emp-${Date.now()}`,
      departmentId: selectedDept.id,
      ...editFormData,
    };

    setEmployees((prev) => [...prev, newEmp]);
    setIsAddingNew(false);
    setEditFormData(EMPTY_EMPLOYEE);
  };

  // Delete Employee Handler
  const handleDeleteEmployee = (empId: string) => {
    setEmployees((prev) => prev.filter((emp) => emp.id !== empId));
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 py-12 px-4 sm:px-8 text-slate-800">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* HEADER */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100/80 border border-emerald-200 text-emerald-800 text-xs font-semibold">
            <Building2 className="w-3.5 h-3.5" />
            <span>Organization Directory</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Departments & Employee Directory
          </h1>
          <p className="text-sm text-slate-500 max-w-2xl">
            Select a department card below to view, add, or update employee
            records for that specific division.
          </p>
        </div>

        {/* DEPARTMENT CARDS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {departments.map((dept) => {
            const empCount = employees.filter(
              (e) => e.departmentId === dept.id,
            ).length;

            return (
              <motion.div
                key={dept.id}
                whileHover={{ y: -4, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleOpenDeptModal(dept)}
                className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-xs hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between group relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${dept.accentColor}`}
                />

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 rounded-2xl bg-slate-100 text-slate-700 group-hover:bg-emerald-50 group-hover:text-emerald-600 transition-colors">
                      <Building2 className="w-6 h-6" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 group-hover:bg-emerald-100 group-hover:text-emerald-800 text-slate-600 text-xs font-bold transition-colors">
                      <Users className="w-3.5 h-3.5" />
                      {empCount} {empCount === 1 ? "Member" : "Members"}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                      {dept.name}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                      {dept.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium">Head:</span>
                  <span className="font-semibold text-slate-700">
                    {dept.leadName}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* DEPARTMENT EMPLOYEES MODAL */}
      <AnimatePresence>
        {selectedDept && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-4xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col border border-slate-200"
            >
              <button
                onClick={() => setSelectedDept(null)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5 pr-10">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-bold text-slate-900">
                      {selectedDept.name}
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                      {
                        employees.filter(
                          (e) => e.departmentId === selectedDept.id,
                        ).length
                      }{" "}
                      Total
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Manage department personnel records and active status
                    assignments.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setEditingEmpId(null);
                    setEditFormData(EMPTY_EMPLOYEE);
                    setIsAddingNew(true);
                  }}
                  disabled={isAddingNew}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md shadow-emerald-600/20 disabled:opacity-50 cursor-pointer"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Add Employee</span>
                </button>
              </div>

              <div className="my-4">
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search by name, role, or email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                {/* NEW EMPLOYEE FORM */}
                {isAddingNew && (
                  <div className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                        New Employee Details
                      </span>
                      <button
                        onClick={() => setIsAddingNew(false)}
                        className="text-slate-400 hover:text-slate-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={editFormData.name}
                        onChange={(e) =>
                          setEditFormData({
                            ...editFormData,
                            name: e.target.value,
                          })
                        }
                        className="px-3 py-2 rounded-lg bg-white border border-slate-200 focus:border-emerald-500 outline-none"
                      />
                      <input
                        type="text"
                        placeholder="Role / Title"
                        value={editFormData.role}
                        onChange={(e) =>
                          setEditFormData({
                            ...editFormData,
                            role: e.target.value,
                          })
                        }
                        className="px-3 py-2 rounded-lg bg-white border border-slate-200 focus:border-emerald-500 outline-none"
                      />
                      <input
                        type="email"
                        placeholder="Email Address"
                        value={editFormData.email}
                        onChange={(e) =>
                          setEditFormData({
                            ...editFormData,
                            email: e.target.value,
                          })
                        }
                        className="px-3 py-2 rounded-lg bg-white border border-slate-200 focus:border-emerald-500 outline-none"
                      />
                      <select
                        value={editFormData.status}
                        onChange={(e) =>
                          setEditFormData({
                            ...editFormData,
                            status: e.target.value as Employee["status"],
                          })
                        }
                        className="px-3 py-2 rounded-lg bg-white border border-slate-200 focus:border-emerald-500 outline-none font-medium cursor-pointer"
                      >
                        <option value="Active">Active</option>
                        <option value="On Leave">On Leave</option>
                        <option value="Inactive">Inactive</option>
                      </select>
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        onClick={() => setIsAddingNew(false)}
                        className="px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold"
                      >
                        Cancel
                      </button>
                      <button
                        onClick={handleSaveNew}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>Save Record</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* EMPLOYEE LIST WITH EDIT BUTTON */}
                {activeDeptEmployees.length > 0 ? (
                  activeDeptEmployees.map((emp) => {
                    const isEditing = editingEmpId === emp.id;

                    return (
                      <div
                        key={emp.id}
                        className={`p-4 rounded-2xl border transition-all ${
                          isEditing
                            ? "bg-slate-50 border-emerald-500 ring-2 ring-emerald-500/10"
                            : "bg-white border-slate-200/80 hover:border-slate-300"
                        }`}
                      >
                        {isEditing ? (
                          /* INLINE EDIT FORM */
                          <div className="space-y-3">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                              <div>
                                <label className="block mb-1 text-[10px] font-bold text-slate-400 uppercase">
                                  Full Name
                                </label>
                                <input
                                  type="text"
                                  value={editFormData.name}
                                  onChange={(e) =>
                                    setEditFormData({
                                      ...editFormData,
                                      name: e.target.value,
                                    })
                                  }
                                  className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 focus:border-emerald-500 outline-none font-semibold"
                                />
                              </div>

                              <div>
                                <label className="block mb-1 text-[10px] font-bold text-slate-400 uppercase">
                                  Role / Position
                                </label>
                                <input
                                  type="text"
                                  value={editFormData.role}
                                  onChange={(e) =>
                                    setEditFormData({
                                      ...editFormData,
                                      role: e.target.value,
                                    })
                                  }
                                  className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 focus:border-emerald-500 outline-none font-semibold"
                                />
                              </div>

                              <div>
                                <label className="block mb-1 text-[10px] font-bold text-slate-400 uppercase">
                                  Email Address
                                </label>
                                <input
                                  type="email"
                                  value={editFormData.email}
                                  onChange={(e) =>
                                    setEditFormData({
                                      ...editFormData,
                                      email: e.target.value,
                                    })
                                  }
                                  className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 focus:border-emerald-500 outline-none font-semibold"
                                />
                              </div>

                              <div>
                                <label className="block mb-1 text-[10px] font-bold text-slate-400 uppercase">
                                  Status
                                </label>
                                <select
                                  value={editFormData.status}
                                  onChange={(e) =>
                                    setEditFormData({
                                      ...editFormData,
                                      status: e.target
                                        .value as Employee["status"],
                                    })
                                  }
                                  className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 focus:border-emerald-500 outline-none font-semibold cursor-pointer"
                                >
                                  <option value="Active">Active</option>
                                  <option value="On Leave">On Leave</option>
                                  <option value="Inactive">Inactive</option>
                                </select>
                              </div>
                            </div>

                            <div className="flex justify-end gap-2 pt-2 border-t border-slate-200">
                              <button
                                onClick={() => setEditingEmpId(null)}
                                className="px-3 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold"
                              >
                                Cancel
                              </button>
                              <button
                                onClick={() => handleSaveEdit(emp.id)}
                                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1 shadow-xs cursor-pointer"
                              >
                                <Save className="w-3.5 h-3.5" />
                                <span>Save Changes</span>
                              </button>
                            </div>
                          </div>
                        ) : (
                          /* READ-ONLY DISPLAY WITH EDIT BUTTON */
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div className="flex items-start gap-3.5">
                              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600 text-sm border border-slate-200 flex-shrink-0">
                                {emp.name.charAt(0)}
                              </div>

                              <div className="space-y-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <h4 className="font-bold text-slate-900 text-sm">
                                    {emp.name}
                                  </h4>
                                  <span
                                    className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                                      emp.status === "Active"
                                        ? "bg-emerald-100 text-emerald-800"
                                        : emp.status === "On Leave"
                                          ? "bg-amber-100 text-amber-800"
                                          : "bg-slate-100 text-slate-600"
                                    }`}
                                  >
                                    {emp.status}
                                  </span>
                                </div>

                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
                                  <span className="inline-flex items-center gap-1">
                                    <Briefcase className="w-3 h-3 text-slate-400" />
                                    {emp.role}
                                  </span>
                                  <span className="inline-flex items-center gap-1">
                                    <Mail className="w-3 h-3 text-slate-400" />
                                    {emp.email}
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* EDIT & DELETE BUTTONS */}
                            <div className="flex items-center gap-2 self-end sm:self-center">
                              <button
                                onClick={() => handleStartEdit(emp)}
                                className="p-2 rounded-lg bg-slate-100 hover:bg-emerald-600 text-slate-600 hover:text-white transition-colors cursor-pointer"
                                title="Edit Employee"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDeleteEmployee(emp.id)}
                                className="p-2 rounded-lg bg-slate-100 hover:bg-rose-600 text-slate-600 hover:text-white transition-colors cursor-pointer"
                                title="Delete Employee"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="py-12 text-center text-slate-400 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                    <Users className="w-8 h-8 mx-auto text-slate-300 mb-2" />
                    <p className="text-xs font-semibold">
                      No personnel records found for this query.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
