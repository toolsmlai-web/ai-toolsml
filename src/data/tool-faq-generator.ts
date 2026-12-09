import { Tool } from './tools';

/**
 * Generate comprehensive FAQ items for tool detail pages
 * Helps with SEO through FAQPage schema and provides user value
 */
export const generateToolFAQs = (tool: Tool) => {
  const faqs = [
    {
      question: `What is ${tool.title} and what does it do?`,
      answer: `${tool.title} is ${tool.description.toLowerCase()} Developed by ${tool.company}, this AI-powered tool helps users ${tool.category.toLowerCase() === 'writing' ? 'create, edit, and improve written content' : tool.category.toLowerCase() === 'design' ? 'design and generate visual content' : tool.category.toLowerCase() === 'video' ? 'create and edit video content' : tool.category.toLowerCase() === 'coding' ? 'write, debug, and optimize code' : 'enhance their productivity'}. ${tool.longDescription}`
    },
    {
      question: `How much does ${tool.title} cost?`,
      answer: `ToolsML currently lists ${tool.title} as ${tool.pricing.toLowerCase()}. Pricing and plans can change, so check the provider's website for current details.`
    },
    {
      question: `What are the key features of ${tool.title}?`,
      answer: `The ToolsML listing highlights: ${tool.features.slice(0, 5).join(', ')}. Confirm current features with the provider.`
    },
    {
      question: `Who should use ${tool.title}?`,
      answer: `${tool.title} may be relevant to ${
        tool.category.toLowerCase() === 'writing' 
          ? 'content creators, marketers, bloggers, copywriters, students, and anyone who needs to produce high-quality written content efficiently' 
          : tool.category.toLowerCase() === 'design' 
          ? 'graphic designers, marketing teams, social media managers, content creators, and businesses needing professional visual content' 
          : tool.category.toLowerCase() === 'video' 
          ? 'video editors, content creators, marketers, educators, and anyone producing video content for social media, marketing, or education' 
          : tool.category.toLowerCase() === 'coding' 
          ? 'software developers, programmers, data scientists, students learning to code, and technical teams looking to improve coding productivity' 
          : 'professionals and teams looking to enhance their productivity with AI-powered automation'
      }. Review the provider's current features and requirements to decide whether it fits your needs.`
    },
    {
      question: `What are the pros and cons of ${tool.title}?`,
      answer: `The ToolsML listing describes these potential advantages: ${tool.pros.join(', ')}. It also lists these limitations: ${tool.cons.join(', ')}. Check the provider's current documentation and assess the tool against your own needs.`
    },
    {
      question: `How does ${tool.title} compare to alternatives?`,
      answer: `Compare the listed features, pricing model, and provider information on each tool page. Current capabilities and prices should be confirmed with the providers.`
    },
    {
      question: `Is ${tool.title} worth it?`,
      answer: `Whether ${tool.title} is a good fit depends on your needs, workflow, and budget. Check the provider's current features and pricing before deciding.`
    }
  ];

  return faqs;
};

export default generateToolFAQs;
