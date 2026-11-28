import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AdvancedSEO from "@/components/AdvancedSEO";
import Breadcrumb from "@/components/Breadcrumb";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Megaphone } from "lucide-react";

const promotionFormats = [
  {
    title: "Featured listing",
    description: "Ask whether a highlighted directory placement is available.",
  },
  {
    title: "Sponsored content",
    description: "Discuss a potential sponsored article or product feature.",
  },
  {
    title: "Partnership",
    description: "Contact us to discuss a promotional idea or custom collaboration.",
  },
];

const Advertise = () => (
  <div className="min-h-screen">
    <AdvancedSEO
      title="Advertising & Partnerships | ToolsML"
      description="Contact ToolsML to ask about promotional partnerships, current audience information, availability, and pricing."
      keywords="ToolsML advertising, AI tools promotion, sponsorship, partnerships"
      url="/advertise"
      pageType="homepage"
    />
    <Header />

    <main id="main-content" tabIndex={-1} className="pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <Breadcrumb items={[{ label: "Advertise with Us" }]} />
      </div>

      <section className="hero-gradient py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Megaphone className="w-12 h-12 mx-auto mb-4 text-primary-foreground" aria-hidden="true" />
          <h1 className="hero-title">Advertising & Partnerships</h1>
          <p className="hero-subtitle mt-4">
            Contact us to ask about promotional opportunities on ToolsML.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Discuss a promotion
            </h2>
            <p className="text-muted-foreground">
              Promotion formats, audience figures, placement availability, pricing,
              and deliverables are confirmed individually before any commitment.
              We do not publish verified audience or campaign-performance metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {promotionFormats.map((format) => (
              <Card key={format.title}>
                <CardHeader>
                  <CardTitle>{format.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{format.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Button asChild className="btn-gradient">
              <Link to="/contact">Contact our team</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default Advertise;
