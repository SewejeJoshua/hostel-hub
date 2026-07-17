import { useState } from "react";
import { GraduationCap, Building2 } from "lucide-react";
import { StudentSignupForm } from "./StudentSignupForm";
import { AgentSignupForm } from "./AgentSignupForm";

type UserRole = "student" | "agent";

export default function Signup() {
  const [role, setRole] = useState<UserRole>("student");

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 py-12 px-4">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Create Your HostelHub Account
          </h1>

          <p className="mt-3 text-lg text-slate-600">
            Choose how you'd like to use HostelHub.
          </p>
        </div>

        {/* Account Type Selector */}
        <div className="mb-8 grid gap-5 md:grid-cols-2">
          {/* Student */}
          <button
            type="button"
            onClick={() => setRole("student")}
            className={`group rounded-3xl border-2 p-6 text-left transition-all duration-300 ${
              role === "student"
                ? "border-blue-600 bg-blue-50 shadow-lg"
                : "border-slate-200 bg-white hover:border-blue-300 hover:shadow-md"
            }`}
          >
            <div
              className={`mb-5 flex h-16 w-16 items-center justify-center rounded-2xl transition ${
                role === "student"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 group-hover:bg-blue-100"
              }`}
            >
              <GraduationCap size={30} />
            </div>

            <h2 className="mb-2 text-2xl font-bold text-slate-900">
              Student
            </h2>

            <p className="text-slate-600">
              Search, compare and book verified hostels close to your campus.
            </p>
          </button>

          {/* Agent */}
          <button
            type="button"
            onClick={() => setRole("agent")}
            className={`group rounded-3xl border-2 p-6 text-left transition-all duration-300 ${
              role === "agent"
                ? "border-blue-600 bg-blue-50 shadow-lg"
                : "border-slate-200 bg-white hover:border-blue-300 hover:shadow-md"
            }`}
          >
            <div
              className={`mb-5 flex h-16 w-16 items-center justify-center rounded-2xl transition ${
                role === "agent"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 group-hover:bg-blue-100"
              }`}
            >
              <Building2 size={30} />
            </div>

            <h2 className="mb-2 text-2xl font-bold text-slate-900">
              Agent
            </h2>

            <p className="text-slate-600">
              List hostels, manage properties and connect with students.
            </p>
          </button>
        </div>

        {/* Form Container */}
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
          {role === "student" ? (
            <StudentSignupForm />
          ) : (
            <AgentSignupForm />
          )}
        </div>
      </div>
    </section>
  );
}