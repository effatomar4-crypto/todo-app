import { CalendarDays } from "lucide-react";

type HeaderProps = {
  day: string;
  date: string;
};

export default function Header({
  day,
  date,
}: HeaderProps) {
  return (
    <div className="flex justify-between items-center mb-10">

      <div>
        <p className="text-indigo-600 font-semibold">
          👋 Good Morning
        </p>

        <h1 className="text-5xl font-bold mt-2 text-indigo-600">
          My Tasks
        </h1>

        <p className="text-gray-500 mt-3">
          Stay organized and finish your goals.
        </p>
      </div>

      {/* Date Card */}
      <div className="bg-white rounded-3xl shadow-xl px-6 py-4 flex items-center gap-4 border border-gray-100">

        <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center">
          <CalendarDays
            className="text-indigo-600"
            size={24}
          />
        </div>

        <div>
          <p className="text-sm text-gray-500">
            {day}
          </p>

          <h3 className="font-bold text-lg">
            {date}
          </h3>

          <p className="text-indigo-600 text-sm">
            Stay Productive 🚀
          </p>
        </div>

      </div>

    </div>
  );
}