import { useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

type AgentFormData = {
  fullName: string;
  businessName: string;
  email: string;
  phone: string;
  officeAddress: string;
  password: string;
  confirmPassword: string;
};

export function AgentSignupForm() {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState<AgentFormData>({
    fullName: "",
    businessName: "",
    email: "",
    phone: "",
    officeAddress: "",
    password: "",
    confirmPassword: "",
  });

  const updateField = (
    field: keyof AgentFormData,
    value: string
  ) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      // API READY PAYLOAD
      const payload = {
        full_name: form.fullName,
        business_name: form.businessName,
        email: form.email,
        phone: form.phone,
        office_address: form.officeAddress,
        password: form.password,
      };

      console.log(payload);

      /*
      await axios.post(
        "/api/agent/signup/",
        payload
      );
      */

      alert("Agent registration successful!");
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold">
          Agent Registration
        </h2>

        <p className="mt-2 text-slate-500">
          Create an agent account to list and manage hostel
          properties on HostelHub.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid gap-6 md:grid-cols-2"
      >
        {/* Full Name */}
        <div>
          <label className="mb-2 block font-medium">
            Full Name
          </label>

          <input
            required
            type="text"
            placeholder="John Doe"
            value={form.fullName}
            onChange={(e) =>
              updateField("fullName", e.target.value)
            }
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
          />
        </div>

        {/* Business Name */}
        <div>
          <label className="mb-2 block font-medium">
            Business Name
          </label>

          <input
            required
            type="text"
            placeholder="Prime Hostels Ltd."
            value={form.businessName}
            onChange={(e) =>
              updateField(
                "businessName",
                e.target.value
              )
            }
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
          />
        </div>

        {/* Email */}
        <div>
          <label className="mb-2 block font-medium">
            Email Address
          </label>

          <input
            required
            type="email"
            placeholder="agent@example.com"
            value={form.email}
            onChange={(e) =>
              updateField("email", e.target.value)
            }
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="mb-2 block font-medium">
            Phone Number
          </label>

          <input
            required
            type="tel"
            placeholder="08012345678"
            value={form.phone}
            onChange={(e) =>
              updateField("phone", e.target.value)
            }
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
          />
        </div>

        {/* Office Address */}
        <div className="md:col-span-2">
          <label className="mb-2 block font-medium">
            Office Address
          </label>

          <textarea
            required
            rows={4}
            placeholder="Enter your business or office address..."
            value={form.officeAddress}
            onChange={(e) =>
              updateField(
                "officeAddress",
                e.target.value
              )
            }
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600 resize-none"
          />
        </div>

        {/* Password */}
        <div>
          <label className="mb-2 block font-medium">
            Password
          </label>

          <div className="relative">
            <input
              required
              type={
                showPassword ? "text" : "password"
              }
              placeholder="********"
              value={form.password}
              onChange={(e) =>
                updateField(
                  "password",
                  e.target.value
                )
              }
              className="w-full rounded-xl border border-slate-300 px-4 py-3 pr-12 outline-none transition focus:border-blue-600"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500"
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>
        </div>

        {/* Confirm Password */}
        <div>
          <label className="mb-2 block font-medium">
            Confirm Password
          </label>

          <input
            required
            type={
              showPassword ? "text" : "password"
            }
            placeholder="********"
            value={form.confirmPassword}
            onChange={(e) =>
              updateField(
                "confirmPassword",
                e.target.value
              )
            }
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
          />
        </div>

        {/* Terms */}
        <div className="md:col-span-2 flex items-start gap-3">
          <input
            type="checkbox"
            required
            className="mt-1 h-4 w-4"
          />

          <p className="text-sm text-slate-600">
            I agree to the{" "}
            <Link
              to="/terms"
              className="font-semibold text-blue-600 hover:underline"
            >
              Terms & Conditions
            </Link>{" "}
            and{" "}
            <Link
              to="/privacy"
              className="font-semibold text-blue-600 hover:underline"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>

        {/* Submit */}
        <div className="md:col-span-2">
          <Button
            type="submit"
            disabled={loading}
            className="h-12 w-full text-base font-semibold"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Creating Account...
              </>
            ) : (
              "Create Agent Account"
            )}
          </Button>
        </div>

        {/* Footer */}
        <div className="md:col-span-2 text-center">
          <p className="text-slate-600">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-blue-600 hover:underline"
            >
              Sign In
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}