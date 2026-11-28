import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AdvancedSEO from '@/components/AdvancedSEO';
import Breadcrumb from '@/components/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { getPopulatedCategories } from '@/lib/category-presentation';
import { tools } from '@/data/tools';

const About = () => {
  const categories = getPopulatedCategories();
  const directoryStats = [
    { value: tools.length, label: 'Tools Listed' },
    { value: categories.length, label: 'Active Categories' },
    {
      value: tools.filter((tool) => tool.pricing === 'Free' || tool.pricing === 'Freemium').length,
      label: 'Free or Freemium Tools',
    },
    { value: new Set(tools.flatMap((tool) => tool.tags)).size, label: 'Searchable Tags' },
  ];

  return (
    <div className="min-h-screen">
      <AdvancedSEO 
        title="About ToolsML - AI Tool Discovery Platform"
        description="Learn about ToolsML, a curated directory for discovering and comparing AI tools."
        url="/about"
        pageType="homepage"
      />
      <Header />
      
      <main id="main-content" tabIndex={-1} className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Breadcrumb items={[{ label: 'About ToolsML' }]} />
        </div>
        <section className="hero-gradient py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="text-6xl mb-4">🤖</div>
            <h1 className="hero-title">
              About ToolsML
            </h1>
            <p className="hero-subtitle">
              Your trusted guide to the world of AI tools
            </p>
          </div>
        </section>

        <section className="py-20 bg-background">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="prose prose-lg max-w-none">
              <div className="search-container mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  ToolsML is a directory of artificial intelligence tools organized by category.
                  Listings include descriptions, features, and pricing-model information where
                  available. Product details and prices may change, so verify them with the
                  provider before making a decision.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  ToolsML currently lists {tools.length} AI tools across {categories.length}{' '}
                  categories. Browse the directory to compare available descriptions, features,
                  and pricing details, and contact us if you spot information that needs updating.
                </p>
              </div>

              <div className="search-container mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-6">Listing Information</h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                  ToolsML organizes information about AI products to make listings easier to
                  browse and compare. We do not independently verify every provider claim,
                  feature, or price; use the linked provider website as the source for current
                  product information.
                </p>
              </div>

              <div className="search-container mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-6">Affiliate Disclosure</h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Some links may be affiliate links. If you purchase through one, ToolsML may earn
                  a commission at no additional cost to you. Verify product claims, pricing, and
                  terms directly with the provider.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="search-container">
                  <div className="text-4xl mb-4">🎯</div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Why We Started</h3>
                  <p className="text-muted-foreground">
                    The AI landscape changes rapidly. We created ToolsML to cut through the noise 
                    and help you find tools that actually solve real problems.
                  </p>
                </div>

                <div className="search-container">
                  <div className="text-4xl mb-4">🔍</div>
                  <h3 className="text-xl font-bold text-foreground mb-3">What We Do</h3>
                  <p className="text-muted-foreground">
                    We organize tool listings by category and provide available descriptions,
                    features, pricing models, and provider links.
                  </p>
                </div>

                <div className="search-container">
                  <div className="text-4xl mb-4">🌟</div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Our Values</h3>
                  <p className="text-muted-foreground">
                    We aim to present directory information clearly and direct visitors to
                    providers for current product details.
                  </p>
                </div>

                <div className="search-container">
                  <div className="text-4xl mb-4">🚀</div>
                  <h3 className="text-xl font-bold text-foreground mb-3">Our Vision</h3>
                  <p className="text-muted-foreground">
                    To become the most trusted resource for AI tool discovery, helping millions 
                    harness the power of artificial intelligence.
                  </p>
                </div>
              </div>

              <div className="search-container text-center">
                <h2 className="text-3xl font-bold text-foreground mb-6">Join Our Community</h2>
                <p className="text-muted-foreground text-lg mb-8">
                  Built an AI tool you'd like listed? Spotted a pricing change or a tool that's
                  no longer maintained? We rely on readers and makers to keep ToolsML accurate.
                  Submit a tool, send corrections, or just say hello — we read every message.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                  <Button asChild className="btn-gradient">
                    <Link to="/submit">Submit a Tool</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/contact">Contact Us</Link>
                  </Button>
                  <Button asChild variant="outline">
                    <Link to="/">Browse Tools</Link>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="stats-gradient py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-12">By the Numbers</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {directoryStats.map((stat) => (
                <div key={stat.label}>
                  <div className="stat-number">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default About;