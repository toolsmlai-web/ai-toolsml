import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { getPopulatedCategories } from "@/lib/category-presentation";

const categories = getPopulatedCategories()
  .sort((a, b) => b.toolCount - a.toolCount)
  .slice(0, 8);

const CategoriesGrid = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-sm font-medium text-primary mb-3">
            Explore Categories
          </span>
          <h2 className="section-title mb-4">
            Browse by Use Case
          </h2>
          <p className="section-subtitle mx-auto">
            Find the perfect AI tool for your specific needs across these popular categories
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Link
                key={category.value}
                to={`/category/${category.value}`}
                className="group relative bg-card hover:bg-card rounded-2xl p-6 border border-border/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover overflow-hidden"
              >
                {/* Gradient overlay on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-300`} />
                
                <div className="relative flex flex-col space-y-4">
                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  
                  {/* Content */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors" style={{ fontFamily: 'Outfit, sans-serif' }}>
                        {category.label}
                      </h3>
                      <span className="text-xs font-medium text-muted-foreground bg-muted px-2 py-1 rounded-full">
                        {category.toolCount} tools
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {category.description}
                    </p>
                  </div>
                  
                  {/* Arrow */}
                  <div className="flex items-center gap-1 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-1">
                    Explore tools
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoriesGrid;
