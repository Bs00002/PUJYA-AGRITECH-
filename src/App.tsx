import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AdminProvider } from './context/AdminContext';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ProductsShowcase } from './components/ProductsShowcase';
import { ProjectShowcase } from './components/ProjectShowcase';
import { GalleryView } from './components/GalleryView';
import { BlogView } from './components/BlogView';
import { AboutUs } from './components/AboutUs';
import { ContactView } from './components/ContactView';
import { ContactModal } from './components/ContactModal';
import { PrivacyPolicyView } from './components/PrivacyPolicyView';
import { TermsConditionsView } from './components/TermsConditionsView';
import { AdminPanel } from './components/AdminPanel';
import { Footer } from './components/Footer';
import { SEOHead } from './components/SEOHead';
import { CheckCircle2 } from 'lucide-react';

const TAB_TO_PATH: Record<string, string> = {
  home: '/',
  products: '/products',
  projects: '/projects',
  gallery: '/gallery',
  blog: '/blog',
  about: '/about',
  contact: '/contact',
  'privacy-policy': '/privacy-policy',
  'terms-and-conditions': '/terms-and-conditions',
  admin: '/admin',
};

const PATH_TO_TAB: Record<string, string> = {
  '/': 'home',
  '/products': 'products',
  '/projects': 'projects',
  '/gallery': 'gallery',
  '/blog': 'blog',
  '/about': 'about',
  '/contact': 'contact',
  '/privacy-policy': 'privacy-policy',
  '/terms-and-conditions': 'terms-and-conditions',
  '/admin': 'admin',
};

// Global Organization & LocalBusiness JSON-LD Schema
const GLOBAL_ORGANIZATION_SCHEMA = {
  '@type': 'Organization',
  '@id': 'https://pujyaagritech.com/#organization',
  name: 'Pujya Agritech',
  url: 'https://pujyaagritech.com',
  logo: 'https://pujyaagritech.com/logo.png',
  description: 'Manufacturer and turnkey EPC partner for Greenhouses, Naturally Ventilated Poly Houses, Shade Net Houses, Drip Irrigation, and Protected Farming Infrastructure in India.',
  foundingDate: '2017',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Ahmedabad',
    addressRegion: 'Gujarat',
    addressCountry: 'IN',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: '+91 99744 31960',
      contactType: 'sales & project consultation',
      email: 'info@pujyaagritech.com',
      availableLanguage: ['English', 'Hindi', 'Gujarati'],
    },
    {
      '@type': 'ContactPoint',
      telephone: '+91 90814 12412',
      contactType: 'engineering & customer support',
      email: 'info@pujyaagritech.com',
      availableLanguage: ['English', 'Hindi', 'Gujarati'],
    },
  ],
  sameAs: [
    'https://www.instagram.com/pujyaagritech/',
  ],
};

const GLOBAL_LOCAL_BUSINESS_SCHEMA = {
  '@type': 'LocalBusiness',
  '@id': 'https://pujyaagritech.com/#localbusiness',
  name: 'Pujya Agritech',
  image: 'https://pujyaagritech.com/who-we-are-bg.jpeg',
  telephone: ['+91 99744 31960', '+91 90814 12412'],
  email: 'info@pujyaagritech.com',
  priceRange: '₹₹₹',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Ahmedabad',
    addressRegion: 'Gujarat',
    addressCountry: 'IN',
  },
};

function MainLayout() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedProductSlug, setSelectedProductSlug] = useState<string | null>(null);
  const [selectedProductCategory, setSelectedProductCategory] = useState<string>('all-products');
  const [selectedProjectSlug, setSelectedProjectSlug] = useState<string | null>(null);
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);
  const [modalItemName, setModalItemName] = useState<string | undefined>(undefined);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sync Initial URL Path, Hash & Query to Tab State
  useEffect(() => {
    const parseUrlState = () => {
      const path = window.location.pathname.toLowerCase();
      const searchParams = new URLSearchParams(window.location.search);
      const categoryParam = searchParams.get('category') || searchParams.get('solution');

      let matchedTab = PATH_TO_TAB[path];
      if (!matchedTab) {
        if (path.startsWith('/products')) matchedTab = 'products';
        else if (path.startsWith('/projects')) matchedTab = 'projects';
        else if (path.startsWith('/gallery')) matchedTab = 'gallery';
        else if (path.startsWith('/blog')) matchedTab = 'blog';
        else if (path.startsWith('/about')) matchedTab = 'about';
        else if (path.startsWith('/contact')) matchedTab = 'contact';
        else if (path.startsWith('/privacy-policy')) matchedTab = 'privacy-policy';
        else if (path.startsWith('/terms-and-conditions')) matchedTab = 'terms-and-conditions';
        else if (path.startsWith('/admin')) matchedTab = 'admin';
        else matchedTab = 'home';
      }
      setActiveTab(matchedTab);

      const parts = path.split('/').filter(Boolean);
      const pathSlug = parts.length > 1 ? parts[1] : null;
      const hash = window.location.hash.replace('#', '');

      const knownCategories = [
        'all-products',
        'all',
        'products',
        'turnkey-project',
        'turnkey-projects',
        'green-houses',
        'poly-houses',
        'shade-net-houses',
        'poly-tunnels',
        'structures',
        'protected-cultivation-structures',
        'materials',
        'greenhouse-material',
        'green-house-materials',
        'covering-materials',
        'fitting-accessories',
        'trellising',
        'trellising-accessories',
        'poly-net-fastening',
        'poly-net-fastening-system',
        'hvac-cooling',
        'hvac-exhaust-cooling',
        'steel-wire-rope',
        'steel-wire-rope-net-house-components',
        'orchard-structure',
        'orchard-structure-components',
        'curtain-installation',
        'curtain-installation-structure-accessories',
      ];

      if (categoryParam && knownCategories.includes(categoryParam)) {
        const resolvedCategory = (categoryParam === 'steel-wire-rope' || categoryParam === 'steel-wire-rope-net-house-components')
          ? 'fitting-accessories'
          : categoryParam;
        setSelectedProductCategory(resolvedCategory);
        setSelectedProductSlug(null);
      } else if (hash && knownCategories.includes(hash)) {
        const resolvedCategory = (hash === 'steel-wire-rope' || hash === 'steel-wire-rope-net-house-components')
          ? 'fitting-accessories'
          : hash;
        setSelectedProductCategory(resolvedCategory);
        setSelectedProductSlug(null);
      } else {
        const slug = hash || pathSlug;
        if (slug && matchedTab === 'projects') {
          setSelectedProjectSlug(slug);
        } else if (slug && matchedTab === 'products') {
          setSelectedProductSlug(slug);
        } else {
          setSelectedProductSlug(null);
          setSelectedProjectSlug(null);
          if (matchedTab === 'products' && !categoryParam && !hash) {
            setSelectedProductCategory('all-products');
          }
        }
      }
    };

    parseUrlState();

    const handlePopState = () => {
      parseUrlState();
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setSelectedProductSlug(null);
    setSelectedProjectSlug(null);

    const targetPath = TAB_TO_PATH[tab] || '/';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSolution = (categoryKey: string) => {
    setSelectedProductCategory(categoryKey);
    setSelectedProductSlug(null);
    setActiveTab('products');
    window.history.pushState({}, '', `/products?category=${categoryKey}`);
    setTimeout(() => {
      const el = document.getElementById('catalogue-grid') || document.getElementById('main-content');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 80);
  };

  const handleOpenConsultation = (itemName?: string) => {
    setModalItemName(itemName);
    setIsConsultationModalOpen(true);
  };

  const handleSelectProduct = (slug: string) => {
    setSelectedProductSlug(slug);
    setActiveTab('products');
    window.history.pushState({}, '', `/products#${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectProject = (slug: string) => {
    setSelectedProjectSlug(slug);
    setActiveTab('projects');
    window.history.pushState({}, '', `/projects#${slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Generate Page-Specific SEO Metadata & Schemas
  const getSEOMetadata = () => {
    const canonicalPath = TAB_TO_PATH[activeTab] || '/';

    switch (activeTab) {
      case 'products': {
        const categoryLabels: Record<string, string> = {
          'green-houses': 'Green Houses',
          'poly-houses': 'Poly Houses',
          'shade-net-houses': 'Shade Net Houses',
          'poly-tunnels': 'Poly Tunnels',
          structures: 'Protected Cultivation Structures',
          materials: 'Green House Materials',
        };
        const catName = categoryLabels[selectedProductCategory];

        return {
          title: selectedProductSlug
            ? `${selectedProductSlug.replace(/-/g, ' ').toUpperCase()} | Pujya Agritech`
            : catName
            ? `${catName} Catalogue & Solutions | Pujya Agritech`
            : 'Greenhouse & Polyhouse Materials Catalogue | Pujya Agritech',
          description: 'Explore Pujya Agritech\'s high-grade Greenhouse Materials, Naturally Ventilated Poly Houses, Fan & Pad Cooling Systems, Shade Net Houses, Insect Nets, and Drip Irrigation Systems.',
          canonicalPath: selectedProductSlug ? `/products#${selectedProductSlug}` : '/products',
          jsonLd: [
            GLOBAL_ORGANIZATION_SCHEMA,
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pujyaagritech.com/' },
                { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://pujyaagritech.com/products' },
              ],
            },
          ],
        };
      }
      case 'projects':
        return {
          title: 'Turnkey Protected Cultivation Projects & Infrastructure | Pujya Agritech',
          description: 'View commercial Poly House, Greenhouse, Shade Net House, and Drip Irrigation turnkey EPC project execution case studies across India by Pujya Agritech.',
          canonicalPath: '/projects',
          jsonLd: [
            GLOBAL_ORGANIZATION_SCHEMA,
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pujyaagritech.com/' },
                { '@type': 'ListItem', position: 2, name: 'Projects', item: 'https://pujyaagritech.com/projects' },
              ],
            },
          ],
        };
      case 'gallery':
        return {
          title: 'Protected Cultivation Photography & Video Documentation | Pujya Agritech',
          description: 'Real-world photography, structural engineering execution videos, and protected farming project documentation from Pujya Agritech.',
          canonicalPath: '/gallery',
          jsonLd: [GLOBAL_ORGANIZATION_SCHEMA],
        };
      case 'blog':
        return {
          title: 'Protected Farming Technical Articles & Agronomy Insights | Pujya Agritech',
          description: 'Read technical greenhouse engineering guides, polyhouse construction advice, drip irrigation strategies, and protected cultivation agronomy insights.',
          canonicalPath: '/blog',
          jsonLd: [GLOBAL_ORGANIZATION_SCHEMA],
        };
      case 'about':
        return {
          title: 'About Us | Pujya Agritech — Protected Cultivation & Greenhouse Infrastructure',
          description: 'Pujya Agritech (Estd. 2017, Ahmedabad & Gandhinagar, Gujarat) is a premier turnkey EPC contractor and manufacturer of polyhouses, greenhouses, shade nets, and irrigation systems in India.',
          canonicalPath: '/about',
          jsonLd: [GLOBAL_ORGANIZATION_SCHEMA, GLOBAL_LOCAL_BUSINESS_SCHEMA],
        };
      case 'contact':
        return {
          title: 'Contact Pujya Agritech | Greenhouse Project Consultation & Quote',
          description: 'Get project cost estimates, NHB/MIDH subsidy guidance, and turnkey polyhouse consultation from Pujya Agritech. Phone: +91 99744 31960 / +91 90814 12412, Email: info@pujyaagritech.com.',
          canonicalPath: '/contact',
          jsonLd: [GLOBAL_ORGANIZATION_SCHEMA, GLOBAL_LOCAL_BUSINESS_SCHEMA],
        };
      case 'privacy-policy':
        return {
          title: 'Privacy Policy | Pujya Agritech',
          description: 'Read Pujya Agritech’s Privacy Policy explaining how we handle website enquiries, project consultation forms, WhatsApp links, AI assistant queries, and browser storage.',
          canonicalPath: '/privacy-policy',
          jsonLd: [
            GLOBAL_ORGANIZATION_SCHEMA,
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pujyaagritech.com/' },
                { '@type': 'ListItem', position: 2, name: 'Privacy Policy', item: 'https://pujyaagritech.com/privacy-policy' },
              ],
            },
          ],
        };
      case 'terms-and-conditions':
        return {
          title: 'Terms & Conditions | Pujya Agritech',
          description: 'Read Pujya Agritech’s Terms & Conditions governing use of our agricultural infrastructure and protected cultivation informational website, project enquiries, and technical resources.',
          canonicalPath: '/terms-and-conditions',
          jsonLd: [
            GLOBAL_ORGANIZATION_SCHEMA,
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://pujyaagritech.com/' },
                { '@type': 'ListItem', position: 2, name: 'Terms & Conditions', item: 'https://pujyaagritech.com/terms-and-conditions' },
              ],
            },
          ],
        };
      default:
        return {
          title: 'Pujya Agritech | Greenhouse, Polyhouse & Protected Cultivation Solutions',
          description: 'Explore Pujya Agritech for greenhouse and polyhouse infrastructure, protected cultivation materials, shade net solutions, agricultural accessories, and project consultation. BUILD • PLANT • GROW.',
          canonicalPath: '/',
          jsonLd: [
            GLOBAL_ORGANIZATION_SCHEMA,
            GLOBAL_LOCAL_BUSINESS_SCHEMA,
            {
              '@type': 'WebSite',
              '@id': 'https://pujyaagritech.com/#website',
              url: 'https://pujyaagritech.com',
              name: 'Pujya Agritech',
              description: 'Greenhouse, Polyhouse & Protected Cultivation Solutions',
            },
          ],
        };
    }
  };

  const currentSEO = getSEOMetadata();

  // If viewing admin panel, show full screen Admin Panel
  if (activeTab === 'admin') {
    return <AdminPanel onGoToSite={() => handleTabChange('home')} />;
  }

  return (
    <div className="min-h-screen bg-white text-[#10232B] font-sans flex flex-col selection:bg-[#2F7445] selection:text-white">
      {/* Dynamic Production SEO Metadata & JSON-LD Structured Data */}
      <SEOHead
        title={currentSEO.title}
        description={currentSEO.description}
        canonicalPath={currentSEO.canonicalPath}
        jsonLd={currentSEO.jsonLd}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#10232B] text-white p-4 rounded shadow-2xl border border-[#2F7445]/30 max-w-md flex items-center gap-3 animate-fade-in">
          <CheckCircle2 className="w-5 h-5 text-[#2F7445] shrink-0" />
          <div className="text-xs">
            <p className="font-medium text-white">{toastMessage}</p>
          </div>
        </div>
      )}

      {/* Main Header with Crawlable Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onSelectSolution={handleSelectSolution}
        onOpenConsultationModal={() => handleOpenConsultation()}
      />

      {/* Dynamic Page Content */}
      <main className="flex-grow" id="main-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {activeTab === 'home' && (
              <HomeView
                setActiveTab={handleTabChange}
                onOpenConsultationModal={(itemName) => handleOpenConsultation(itemName)}
                onSelectProduct={handleSelectProduct}
                onSelectProject={handleSelectProject}
              />
            )}

            {activeTab === 'about' && (
              <AboutUs
                onOpenConsultationModal={() => handleOpenConsultation('Corporate Profile Inquiry')}
              />
            )}

            {activeTab === 'products' && (
              <ProductsShowcase
                key={selectedProductSlug ? `prod-${selectedProductSlug}` : 'products-list'}
                onOpenQuote={(itemName) => handleOpenConsultation(itemName)}
                selectedSlug={selectedProductSlug}
                selectedCategory={selectedProductCategory}
                onSelectCategory={(cat) => {
                  setSelectedProductCategory(cat);
                  window.history.pushState({}, '', `/products?category=${cat}`);
                }}
                onSelectProduct={(slug) => handleSelectProduct(slug)}
                onClearSlug={() => {
                  setSelectedProductSlug(null);
                  window.history.pushState({}, '', `/products?category=${selectedProductCategory}`);
                }}
              />
            )}

            {activeTab === 'projects' && (
              <ProjectShowcase
                key={selectedProjectSlug || 'projects-list'}
                onSelectProjectForQuote={(itemName) => handleOpenConsultation(itemName || 'Project Inquiry')}
                selectedSlug={selectedProjectSlug}
                onSelectProject={(slug) => {
                  if (slug) handleSelectProject(slug);
                  else setSelectedProjectSlug(null);
                }}
                onClearSlug={() => setSelectedProjectSlug(null)}
              />
            )}

            {activeTab === 'gallery' && <GalleryView />}

            {activeTab === 'blog' && (
              <BlogView onOpenConsultationModal={(title) => handleOpenConsultation(title)} />
            )}

            {activeTab === 'contact' && (
              <ContactView onSubmitSuccess={(msg) => setToastMessage(msg)} />
            )}

            {activeTab === 'privacy-policy' && (
              <PrivacyPolicyView
                onNavigateHome={() => handleTabChange('home')}
                onNavigateContact={() => handleTabChange('contact')}
              />
            )}

            {activeTab === 'terms-and-conditions' && (
              <TermsConditionsView
                onNavigateHome={() => handleTabChange('home')}
                onNavigateContact={() => handleTabChange('contact')}
                onNavigatePrivacy={() => handleTabChange('privacy-policy')}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Premium Pujya Agritech Footer with Crawlable Links */}
      <Footer
        setActiveTab={handleTabChange}
        onSelectSolution={handleSelectSolution}
        onOpenConsultationModal={() => handleOpenConsultation()}
      />

      {/* Consultation Modal */}
      <ContactModal
        isOpen={isConsultationModalOpen}
        onClose={() => setIsConsultationModalOpen(false)}
        onSubmitSuccess={(msg) => setToastMessage(msg)}
        initialItemName={modalItemName}
      />
    </div>
  );
}

export default function App() {
  return (
    <AdminProvider>
      <MainLayout />
    </AdminProvider>
  );
}
