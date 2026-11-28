import { Link } from "react-router-dom";
import AdvancedSEO from "@/components/AdvancedSEO";
import Breadcrumb from "@/components/Breadcrumb";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { getPopulatedCategories } from "@/lib/category-presentation";
import { tools } from "@/data/tools";

const Categories = () => {
  const categories = getPopulatedCategories();

  return (
    <div className="min-h-screen">
      <AdvancedSEO
        title="AI Tool Categories | ToolsML"
        description={`Browse ${categories.length} AI tool categories and ${tools.length} currently listed tools.`}
        url="/categories"
        pageType="homepage"
      />
      <Header />

      <main id="main-content" tabIndex={-1} className="pt-20">
        <section className="hero-gradient py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumb items={[
              { label: "Home", href: "/" },
              { label: "Categories" },
            ]} />
            <div className="mt-8 text-center">
              <h1 className="hero-title">AI Tool Categories</h1>
              <p className="hero-subtitle">
                Browse {tools.length} listed tools across {categories.length} categories.
              </p>
            </div>
          </div>
        </section>

        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <li key={category.value}>
                    <Link
                      to={`/category/${category.value}`}
                      className="group flex h-full gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${category.color}`}>
                        <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block text-lg font-semibold text-foreground group-hover:text-primary">
                          {category.label}
                        </span>
                        <span className="mt-1 block text-sm text-muted-foreground">
                          {category.description}
                        </span>
                        <span className="mt-3 block text-sm font-medium text-primary">
                          {category.toolCount} {category.toolCount === 1 ? "tool" : "tools"}
                        </span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Categories;
