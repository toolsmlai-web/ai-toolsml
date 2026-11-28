import { ExternalLink } from 'lucide-react';
import { Tool } from '@/data/tools';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface PricingProps {
  tool: Tool;
}

export const ToolPricing = ({ tool }: PricingProps) => (
  <section className="py-12">
    <div className="mb-8">
      <h2 className="text-3xl font-bold text-foreground mb-3">
        {tool.title} Pricing Information
      </h2>
      <p className="text-muted-foreground text-lg">
        Pricing and plan details can change. Check the provider's website for current prices,
        feature limits, and terms.
      </p>
    </div>

    <Card>
      <CardHeader>
        <CardTitle>Listed pricing model</CardTitle>
        <CardDescription>
          This directory entry does not include verified, itemized plan prices.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Badge variant="secondary">{tool.pricing}</Badge>
        <Button asChild>
          <a href={tool.website} target="_blank" rel="noopener noreferrer">
            Visit provider website (opens in a new tab)
            <ExternalLink aria-hidden="true" className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </CardContent>
    </Card>
  </section>
);

export default ToolPricing;
