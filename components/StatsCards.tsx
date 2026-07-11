type Props = {
  total: number;
  completed: number;
};

export default function StatsCards({
  total,
  completed,
}: Props) {
  const pending = total - completed;

  const progress =
    total === 0
      ? 0
      : Math.round((completed / total) * 100);

  const cards = [
    {
      title: "Tasks",
      value: total,
    },
    {
      title: "Completed",
      value: completed,
    },
    {
      title: "Pending",
      value: pending,
    },
    {
      title: "Progress",
      value: `${progress}%`,
    },
  ];

  return (
    <div className="grid md:grid-cols-4 gap-5 mb-8">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-2xl shadow-lg p-6"
        >
          <p className="text-black">
            {card.title}
          </p>

          <h2 className="text-4xl text-black font-bold mt-3">
            {card.value}
          </h2>
        </div>
      ))}
    </div>
  );
}