"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase-client";

const departments = [
  "Operations",
  "Customer Service",
  "Information Technology",
  "Human Resources",
  "Finance",
  "Sales & Marketing",
  "Compliance",
  "Learning & Development",
  "Executive",
];

const categories = [
  "Artificial Intelligence",
  "BPO Automation",
  "Customer Experience",
  "Employee Wellbeing",
  "Digital Product",
  "Compliance",
  "Training",
  "Operations",
];

export default function IdeaForm() {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    department: "",
    category: "",
    problem: "",
    solution: "",
    benefits: "",
  });

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        alert("You must be logged in to submit an idea.");
        setLoading(false);
        return;
      }

      const { error } = await supabase.from("ideas").insert([
        {
          title: form.title,
          department: form.department,
          category: form.category,
          problem: form.problem,
          solution: form.solution,
          benefits: form.benefits,
          status: "Submitted",
          created_by: user.id,
        },
      ]);

      if (error) {
        console.error(error);
        alert(error.message);
        return;
      }

      alert("🎉 Your innovation has been submitted successfully!");

      setForm({
        title: "",
        department: "",
        category: "",
        problem: "",
        solution: "",
        benefits: "",
      });
    } catch (err) {
      console.error(err);
      alert("Something went wrong while submitting the idea.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg">

      <h2 className="mb-2 text-3xl font-bold text-gray-900">
        Submit an Innovation
      </h2>

      <p className="mb-8 text-gray-500">
        Every great solution starts with a great idea.
      </p>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        {/* Idea Title */}

        <div>
          <label className="mb-2 block font-semibold text-gray-700">
            Idea Title
          </label>

          <input
            type="text"
            required
            value={form.title}
            onChange={(e) =>
              setForm({
                ...form,
                title: e.target.value,
              })
            }
            placeholder="Enter your innovation title"
            className="w-full rounded-xl border border-gray-300 p-4 focus:border-[#00B5C8] focus:outline-none"
          />
        </div>

        {/* Department */}

        <div>
          <label className="mb-2 block font-semibold text-gray-700">
            Department
          </label>

          <select
            required
            value={form.department}
            onChange={(e) =>
              setForm({
                ...form,
                department: e.target.value,
              })
            }
            className="w-full rounded-xl border border-gray-300 p-4 focus:border-[#00B5C8] focus:outline-none"
          >
            <option value="">
              Select Department
            </option>

            {departments.map((department) => (
              <option
                key={department}
                value={department}
              >
                {department}
              </option>
            ))}
          </select>
        </div>

        {/* Category */}

        <div>
          <label className="mb-2 block font-semibold text-gray-700">
            Category
          </label>

          <select
            required
            value={form.category}
            onChange={(e) =>
              setForm({
                ...form,
                category: e.target.value,
              })
            }
            className="w-full rounded-xl border border-gray-300 p-4 focus:border-[#00B5C8] focus:outline-none"
          >
            <option value="">
              Select Category
            </option>

            {categories.map((category) => (
              <option
                key={category}
                value={category}
              >
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Business Problem */}

        <div>
          <label className="mb-2 block font-semibold text-gray-700">
            Business Problem
          </label>

          <textarea
            required
            rows={4}
            value={form.problem}
            onChange={(e) =>
              setForm({
                ...form,
                problem: e.target.value,
              })
            }
            placeholder="Describe the business problem..."
            className="w-full rounded-xl border border-gray-300 p-4 focus:border-[#00B5C8] focus:outline-none"
          />
        </div>

        {/* Proposed Solution */}

        <div>
          <label className="mb-2 block font-semibold text-gray-700">
            Proposed Solution
          </label>

          <textarea
            required
            rows={5}
            value={form.solution}
            onChange={(e) =>
              setForm({
                ...form,
                solution: e.target.value,
              })
            }
            placeholder="Describe your proposed solution..."
            className="w-full rounded-xl border border-gray-300 p-4 focus:border-[#00B5C8] focus:outline-none"
          />
        </div>

        {/* Benefits */}

        <div>
          <label className="mb-2 block font-semibold text-gray-700">
            Expected Benefits
          </label>

          <textarea
            required
            rows={4}
            value={form.benefits}
            onChange={(e) =>
              setForm({
                ...form,
                benefits: e.target.value,
              })
            }
            placeholder="Cost savings, productivity improvements, customer experience..."
            className="w-full rounded-xl border border-gray-300 p-4 focus:border-[#00B5C8] focus:outline-none"
          />
        </div>

        {/* Submit */}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-[#00B5C8] py-4 text-lg font-semibold text-white transition-all duration-300 hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading
            ? "Submitting..."
            : "Submit Innovation"}
        </button>
      </form>
    </div>
  );
}