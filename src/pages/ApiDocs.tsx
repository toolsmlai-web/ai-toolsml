import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AdvancedSEO from "@/components/AdvancedSEO";
import { Button } from "@/components/ui/button";

const ApiDocs = () => (
  <div className="min-h-screen">
    <AdvancedSEO
      title="API Availability | ToolsML"
      description="Find out whether ToolsML has a verified public API and contact us about data access."
      keywords="ToolsML API, AI tools API, developer integration"
      url="/api-docs"
      pageType="homepage"
    />
    <Header />

    <main id="main-content" tabIndex={-1} className="pt-20">
      <section className="hero-gradient py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="hero-title">ToolsML API</h1>
          <p className="hero-subtitle mt-4">
            We have not verified a supported public API endpoint.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="search-container p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Looking for programmatic access?
            </h2>
            <p className="text-muted-foreground mb-6">
              The endpoint, authentication, rate limits, and SDK examples previously
              shown on this page could not be verified in this project. We have removed
              those details so they are not mistaken for a working service. Contact us
              to ask about current data-access options.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild className="btn-gradient">
                <Link to="/contact">Contact ToolsML</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/browse">Browse the directory</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default ApiDocs;
