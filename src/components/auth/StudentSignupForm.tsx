import { useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

type StudentFormData = {
  fullName: string;
  email: string;
  phone: string;
  school: string;
  password: string;
  confirmPassword: string;
};

export function StudentSignupForm() {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState<StudentFormData>({
    fullName: "",
    email: "",
    phone: "",
    school: "",
    password: "",
    confirmPassword: "",
  });

  const updateField = (
    field: keyof StudentFormData,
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
        email: form.email,
        phone: form.phone,
        school: form.school,
        password: form.password,
      };

      console.log(payload);

      /*
      await axios.post(
        "/api/student/signup/",
        payload
      );
      */

      alert("Student registration successful!");
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold">
          Student Registration
        </h2>

        <p className="text-slate-500 mt-2">
          Fill in your details to create your student account.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid md:grid-cols-2 gap-6"
      >
        {/* Full Name */}
        <div>
          <label className="block mb-2 font-medium">
            Full Name
          </label>

          <input
            required
            type="text"
            value={form.fullName}
            onChange={(e) =>
              updateField("fullName", e.target.value)
            }
            placeholder="John Doe"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block mb-2 font-medium">
            Email Address
          </label>

          <input
            required
            type="email"
            value={form.email}
            onChange={(e) =>
              updateField("email", e.target.value)
            }
            placeholder="john@example.com"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="block mb-2 font-medium">
            Phone Number
          </label>

          <input
            required
            type="tel"
            value={form.phone}
            onChange={(e) =>
              updateField("phone", e.target.value)
            }
            placeholder="08012345678"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
          />
        </div>

        {/* School */}
        <div>
          <label className="block mb-2 font-medium">
            School / Institution
          </label>

          <input
            required
            type="text"
            value={form.school}
            onChange={(e) =>
              updateField("school", e.target.value)
            }
            placeholder="University of Lagos"
            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600"
          />
        </div>

        {/* Password */}
        <div>
          <label className="block mb-2 font-medium">
            Password
          </label>

          <div className="relative">
            <input
              required
              type={showPassword ? "text" : "password"}
              value={form.password}
              onChange={(e) =>
                updateField("password", e.target.value)
              }
              placeholder="********"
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
          <label className="block mb-2 font-medium">
            Confirm Password
          </label>

          <input
            required
            type={showPassword ? "text" : "password"}
            value={form.confirmPassword}
            onChange={(e) =>
              updateField(
                "confirmPassword",
                e.target.value
              )
            }
            placeholder="********"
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
              className="font-medium text-blue-600 hover:underline"
            >
              Terms & Conditions
            </Link>{" "}
            and{" "}
            <Link
              to="/privacy"
              className="font-medium text-blue-600 hover:underline"
            >
              Privacy Policy
            </Link>.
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
              "Create Student Account"
            )}
          </Button>
        </div>

        {/* Login */}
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