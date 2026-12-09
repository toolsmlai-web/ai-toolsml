import { Helmet } from 'react-helmet-async';
import { Tool } from '@/data/tools';

interface ItemListSchemaProps {
  items: Tool[];
  listName: string;
  listDescription: string;
  maxItems?: number;
}

/**
 * ItemList Schema component for collections of tools
 * Enhances SEO for tool listings on homepage, categories, and search results
 */
const ItemListSchema = ({ 
  items, 
  listName, 
  listDescription, 
  maxItems = 10 
}: ItemListSchemaProps) => {
  const displayItems = items.slice(0, maxItems);
  const baseUrl = "https://toolsml.com";
  
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": listName,
    "description": listDescription,
    "numberOfItems": displayItems.length,
    "itemListOrder": "https://schema.org/ItemListOrderDescending",
    "itemListElement": displayItems.map((tool, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "url": `${baseUrl}/tool/${tool.id}`,
      "item": {
        "@type": "SoftwareApplication",
        "@id": `${baseUrl}/tool/${tool.id}`,
        "name": tool.title,
        "description": tool.description,
        "url": `${baseUrl}/tool/${tool.id}`,
        "applicationCategory": "AI Tool",
        "applicationSubCategory": tool.category,
        "operatingSystem": "Web",
        "author": {
          "@type": "Organization",
          "name": tool.company
        },
        "keywords": tool.tags.join(", ")
      }
    }))
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(itemListSchema)}
      </script>
    </Helmet>
  );
};

export default ItemListSchema;