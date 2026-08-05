"use client";

export default function Notifications() {
  return (
    <div className="rounded-3xl bg-white p-8 shadow-lg border border-gray-200">

      <h2 className="mb-6 text-2xl font-bold">
        Notifications
      </h2>

      <div className="space-y-5">

        <div className="rounded-2xl bg-cyan-50 p-5 border border-cyan-100">
          <h3 className="font-semibold">
            Welcome!
          </h3>

          <p className="mt-2 text-gray-600">
            Welcome to the Afrishore Digital Solutions Lab.
          </p>
        </div>

        <div className="rounded-2xl bg-gray-50 p-5">
          <h3 className="font-semibold">
            Innovation Challenges
          </h3>

          <p className="mt-2 text-gray-600">
            No active challenges available.
          </p>
        </div>

        <div className="rounded-2xl bg-gray-50 p-5">
          <h3 className="font-semibold">
            System Status
          </h3>

          <p className="mt-2 text-gray-600">
            All systems operational.
          </p>
        </div>

      </div>

    </div>
  );
}