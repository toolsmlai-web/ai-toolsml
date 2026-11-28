import { Link } from "react-router-dom";
import { Search, TrendingUp, Tags, Wrench } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { getPopulatedCategories } from "@/lib/category-presentation";
import { tools } from "@/data/tools";

const TrustSignals = () => {
  const freeTools = tools.filter((tool) => tool.pricing === "Free" || tool.pricing === "Freemium").length;
  const tagCount = new Set(tools.flatMap((tool) => tool.tags)).size;
  const trustMetrics = [
    {
      icon: Wrench,
      value: tools.length,
      label: "Tools Listed",
      description: "Browse the current directory"
    },
    {
      icon: Search,
      value: getPopulatedCategories().length,
      label: "Active Categories",
      description: "Explore tools by use case"
    },
    {
      icon: TrendingUp,
      value: freeTools,
      label: "Free or Freemium",
      description: "Listings with free access options"
    },
    {
      icon: Tags,
      value: tagCount,
      label: "Searchable Tags",
      description: "Use tags to discover related tools"
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {trustMetrics.map((metric, index) => {
            const IconComponent = metric.icon;
            return (
              <Card key={index} className="text-center hover:shadow-card transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center mx-auto mb-3">
                    <IconComponent className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-2xl font-bold text-foreground mb-1">
                    {metric.value}
                  </div>
                  <div className="text-sm font-semibold text-primary mb-2">
                    {metric.label}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {metric.description}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Methodology Section */}
        <div className="bg-muted/50 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            How ToolsML Curates AI Tools
          </h3>
          <p className="text-muted-foreground max-w-3xl mx-auto mb-6">
            Listings are organized to help you compare descriptions, features, pricing, and use
            cases. Product details can change, so check the provider's site for the latest
            information and contact us if you notice an error.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold hover:shadow-glow transition-all duration-300"
            >
              Our Methodology
            </Link>
            <Link
              to="/submit"
              className="inline-flex items-center gap-2 border border-border px-6 py-3 rounded-lg font-semibold hover:bg-accent transition-colors"
            >
              Submit a Tool
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSignals;