import {
  Building2,
  Calendar,
  FolderOpen,
  User,
} from "lucide-react";

type IdeaMetaProps = {
  department: string | null;
  category: string;
  created_at: string | null;
  created_by?: string | null;
};

export default function IdeaMeta({
  department,
  category,
  created_at,
  created_by,
}: IdeaMetaProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">

      <div className="rounded-3xl border bg-white p-6 shadow-sm">

        <div className="flex items-center gap-3">

          <Building2
            size={22}
            className="text-[#00B5C8]"
          />

          <div>

            <p className="text-sm text-gray-500">
              Department
            </p>

            <h3 className="font-semibold">
              {department || "Not Assigned"}
            </h3>

          </div>

        </div>

      </div>

      <div className="rounded-3xl border bg-white p-6 shadow-sm">

        <div className="flex items-center gap-3">

          <FolderOpen
            size={22}
            className="text-[#00B5C8]"
          />

          <div>

            <p className="text-sm text-gray-500">
              Category
            </p>

            <h3 className="font-semibold">
              {category}
            </h3>

          </div>

        </div>

      </div>

      <div className="rounded-3xl border bg-white p-6 shadow-sm">

        <div className="flex items-center gap-3">

          <Calendar
            size={22}
            className="text-[#00B5C8]"
          />

          <div>

            <p className="text-sm text-gray-500">
              Date Submitted
            </p>

            <h3 className="font-semibold">
              {created_at
                ? new Date(
                    created_at
                  ).toLocaleDateString()
                : "Unknown"}
            </h3>

          </div>

        </div>

      </div>

      <div className="rounded-3xl border bg-white p-6 shadow-sm">

        <div className="flex items-center gap-3">

          <User
            size={22}
            className="text-[#00B5C8]"
          />

          <div>

            <p className="text-sm text-gray-500">
              Submitted By
            </p>

            <h3 className="font-semibold">
              {created_by || "Employee"}
            </h3>

          </div>

        </div>

      </div>

    </div>
  );
}