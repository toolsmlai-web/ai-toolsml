import { getPopulatedCategories } from "@/lib/category-presentation";
import { tools } from "@/data/tools";

const stats = [
  { number: tools.length, label: "AI Tools Listed" },
  { number: getPopulatedCategories().length, label: "Active Categories" },
  {
    number: tools.filter((tool) => tool.pricing === "Free" || tool.pricing === "Freemium").length,
    label: "Free or Freemium Tools",
  },
  { number: new Set(tools.flatMap((tool) => tool.tags)).size, label: "Searchable Tags" },
];

const StatsSection = () => {
  return (
    <section className="stats-gradient py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            The Directory at a Glance
          </h2>
          <p className="text-xl text-white mb-16 max-w-2xl mx-auto">
            Explore the current directory and compare tools across features and pricing.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;