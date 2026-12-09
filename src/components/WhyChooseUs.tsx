import { CheckCircle, Shield, Zap, Users, TrendingUp, Award } from "lucide-react";

const WhyChooseUs = () => {
  const benefits = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Browse a focused directory",
      description: "Explore AI tools across categories such as writing, design, coding, and productivity. Use search and filters to narrow the listings to your needs."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Check key details",
      description: "Listings summarize tool descriptions, features, and pricing models. Product details can change, so confirm current capabilities and prices directly with each provider."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Compare options",
      description: "Use the comparison feature to review selected tools side by side. Treat directory information as a starting point and verify important details with the provider."
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Browse by category",
      description: "Open a category page to explore tools grouped by their listed use area, then visit provider websites to assess whether a tool meets your requirements."
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Save favorites",
      description: "Save tools to a favorites list in your browser so you can return to them later."
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Suggest a listing",
      description: "Submit a tool or contact us with corrections to help keep the directory useful."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background to-primary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Why Choose ToolsML for Your AI Tool Discovery?
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Search, browse, compare, and save AI tool listings. Verify current product details with providers before making a decision.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-6 py-3">
            <CheckCircle className="w-5 h-5 text-primary" />
            <span className="text-foreground font-medium">
              Explore tools, then confirm current details with their providers.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
