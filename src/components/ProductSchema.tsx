import { Helmet } from 'react-helmet-async';
import { Tool } from '@/data/tools';
import { generateOGImage } from '@/lib/seo-utils';

interface ProductSchemaProps {
  tool: Tool;
}

/**
 * Product Schema component for tool detail pages with dynamic structured data
 * Provides comprehensive structured data for individual tools with rich metadata
 */
const ProductSchema = ({ tool }: ProductSchemaProps) => {
  const baseUrl = "https://toolsml.com";
  const toolUrl = `${baseUrl}/tool/${tool.id}`;
  const toolImage = generateOGImage(tool.title, tool.category);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": toolUrl,
    "name": tool.title,
    "description": tool.longDescription,
    "image": toolImage,
    "url": toolUrl,
    "applicationCategory": "BusinessApplication",
    "applicationSubCategory": `AI ${tool.category} Tools`,
    "operatingSystem": "Web",
    "author": {
      "@type": "Organization",
      "name": tool.company
    },
    "keywords": tool.tags.join(', '),
    "featureList": tool.features
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(productSchema)}
      </script>
    </Helmet>
  );
};

export default ProductSchema;