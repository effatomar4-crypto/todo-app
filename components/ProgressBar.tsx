type Props = {
  total: number;
  completed: number;
};

export default function ProgressBar({
  total,
  completed,
}: Props) {
  const progress =
    total === 0
      ? 0
      : (completed / total) * 100;

  return (
    <div className="bg-white text-black rounded-2xl shadow-lg p-6 mb-8">

      <div className="flex justify-between mb-3">
        <h2 className="font-semibold text-black">
          Overall Progress
        </h2>

        <span>
          {Math.round(progress)}%
        </span>
      </div>

      <div className="h-3 bg-gray-200 rounded-full overflow-hidden">

        <div
          className="h-full bg-linear-to-r from-indigo-600 to-purple-600 transition-all"
          style={{
            width: `${progress}%`,
          }}
        />

      </div>

    </div>
  );
}