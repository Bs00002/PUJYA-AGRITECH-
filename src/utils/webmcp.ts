/**
 * WebMCP Browser-Agent Tool Registration (read-only public tools).
 * Safely registers tools when navigator.modelContext is available.
 */
interface ModelContextTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args?: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface NavigatorWithModelContext extends Navigator {
  modelContext?: {
    registerTool?: (tool: ModelContextTool) => void;
  };
}

export function registerWebMCPTools(): void {
  if (typeof navigator === 'undefined') return;
  const nav = navigator as NavigatorWithModelContext;
  const register = nav.modelContext?.registerTool;
  if (typeof register !== 'function') return;

  const tools: ModelContextTool[] = [
    {
      name: 'get_company_info',
      description: 'Get official company details for Pujya Agritech (Pujya Sales Corporation).',
      inputSchema: { type: 'object', properties: {}, additionalProperties: false },
      execute: () => ({
        name: 'Pujya Agritech',
        alternateName: 'Pujya Sales Corporation',
        founded: 2017,
        headquarters: 'Ahmedabad & Gandhinagar, Gujarat, India',
        serviceArea: 'Pan-India',
        website: 'https://pujyaagritech.com',
      }),
    },
    {
      name: 'list_solutions',
      description: 'List protected cultivation solutions and product categories offered by Pujya Agritech.',
      inputSchema: { type: 'object', properties: {}, additionalProperties: false },
      execute: () => ({
        solutions: [
          { name: 'Naturally Ventilated Polyhouse (NVPH)', url: 'https://pujyaagritech.com/products?category=poly-houses' },
          { name: 'Fan & Pad Climate-Controlled Greenhouse', url: 'https://pujyaagritech.com/products?category=green-houses' },
          { name: 'Shade Net Houses', url: 'https://pujyaagritech.com/products?category=shade-net-houses' },
          { name: 'Poly Tunnels', url: 'https://pujyaagritech.com/products?category=poly-tunnels' },
          { name: 'Protected Cultivation Structures', url: 'https://pujyaagritech.com/products?category=structures' },
          { name: 'Greenhouse Materials & Accessories', url: 'https://pujyaagritech.com/products?category=materials' },
        ],
      }),
    },
    {
      name: 'get_contact_info',
      description: 'Get official phone, WhatsApp, email, and project consultation URLs.',
      inputSchema: { type: 'object', properties: {}, additionalProperties: false },
      execute: () => ({
        phones: ['+91 99744 31960', '+91 90814 12412'],
        whatsapp: 'https://wa.me/919974431960',
        email: 'info@pujyaagritech.com',
        contactPage: 'https://pujyaagritech.com/contact',
      }),
    },
  ];

  for (const tool of tools) {
    try {
      register.call(nav.modelContext, tool);
    } catch {
      // Ignore if tool is already registered or browser rejects registration
    }
  }
}
