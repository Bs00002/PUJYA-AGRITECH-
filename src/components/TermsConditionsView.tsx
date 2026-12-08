import React from 'react';
import { ArrowLeft, FileText, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

interface TermsConditionsViewProps {
  onNavigateHome: () => void;
  onNavigateContact?: () => void;
  onNavigatePrivacy?: () => void;
}

interface TermsSection {
  number: string;
  title: string;
  content: React.ReactNode;
}

export const TermsConditionsView: React.FC<TermsConditionsViewProps> = ({
  onNavigateHome,
  onNavigateContact,
  onNavigatePrivacy,
}) => {
  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigateHome();
  };

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigateContact) {
      onNavigateContact();
    }
  };

  const handlePrivacyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigatePrivacy) {
      onNavigatePrivacy();
    }
  };

  const sections: TermsSection[] = [
    {
      number: '1',
      title: 'Acceptance of Terms',
      content: (
        <p>
          By accessing or using{' '}
          <a
            href="https://www.pujyaagritech.com/"
            className="text-[#006B8F] hover:text-[#2F7445] underline underline-offset-2 font-medium"
          >
            https://www.pujyaagritech.com/
          </a>{' '}
          (the &ldquo;Website&rdquo;), operated by <strong>Pujya Agritech</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;), you agree to be bound by these Terms &amp; Conditions. If you do not agree with any part of these terms, please discontinue using the Website.
        </p>
      ),
    },
    {
      number: '2',
      title: 'Website Purpose',
      content: (
        <div className="space-y-3">
          <p>
            This Website is an informational and lead-generation platform for Pujya Agritech&apos;s agricultural infrastructure and protected cultivation business. Visitors may browse company information, completed project showcases, greenhouse and shade net solutions, and technical resources, or submit project enquiries.
          </p>
          <p>
            This Website does <strong>not</strong> offer online shopping, a shopping cart, online ordering, or online payment processing.
          </p>
        </div>
      ),
    },
    {
      number: '3',
      title: 'Product and Service Information',
      content: (
        <div className="space-y-3">
          <p>
            Descriptions, specifications, photographs, videos, and brochures of greenhouses, polyhouses, shade net houses, poly tunnels, irrigation systems, and structural materials presented on this Website are provided for general reference.
          </p>
          <p>
            Actual structural designs, material specifications, and project scopes depend on site conditions, crop requirements, and formal written quotations agreed upon separately with Pujya Agritech.
          </p>
        </div>
      ),
    },
    {
      number: '4',
      title: 'Technical Information and Estimates',
      content: (
        <div className="space-y-3">
          <p>
            Any cost calculators, area estimates, agronomic articles, or subsidy-related guidance, including references to NHB or MIDH schemes, on this Website are indicative only.
          </p>
          <p>
            Final project pricing, engineering drawings, and government subsidy eligibility depend on site assessment, prevailing material costs, official scheme guidelines, and applicable written agreements. Visitors should verify subsidy information with the relevant government authorities.
          </p>
        </div>
      ),
    },
    {
      number: '5',
      title: 'Project Enquiries and Consultations',
      content: (
        <div className="space-y-3">
          <p>
            Submitting a contact form, project consultation request, or brochure download form does not create a binding contract, project commitment, or service obligation between you and Pujya Agritech.
          </p>
          <p>
            Any project quotation, technical specification, timeline, warranty, or other commercial commitment will be valid only when confirmed in writing by an authorized representative of Pujya Agritech.
          </p>
          <p>
            All commercial engagements are governed by separate written proposals, quotations, or contracts agreed upon by the relevant parties.
          </p>
        </div>
      ),
    },
    {
      number: '6',
      title: 'Intellectual Property and Website Content',
      content: (
        <div className="space-y-3">
          <p>
            Website content, including text, logos, branding, graphics, project photographs, videos, technical diagrams, and downloadable brochures, is owned by Pujya Agritech or used with permission, as applicable, and is protected under applicable intellectual property laws.
          </p>
          <p>
            You may view and download materials solely for personal, non-commercial evaluation of our services. You may not reproduce, republish, distribute, or modify Website content for commercial purposes without prior written consent from the respective rights holder.
          </p>
        </div>
      ),
    },
    {
      number: '7',
      title: 'Third-Party Links',
      content: (
        <div className="space-y-3">
          <p>
            This Website contains links to external platforms and services, including WhatsApp (<code className="text-xs bg-[#F5F8F5] px-1.5 py-0.5 rounded border border-[#E4EAE5]">wa.me</code>), Google Maps, Instagram, Facebook, and IndiaMART. These links are provided for convenience.
          </p>
          <p>
            Pujya Agritech does not control and is not responsible for the content, availability, terms, privacy policies, or practices of third-party websites and platforms. Your use of those services is subject to their respective terms and policies.
          </p>
        </div>
      ),
    },
    {
      number: '8',
      title: 'AI Assistant and Informational Disclaimer',
      content: (
        <div className="space-y-3">
          <p>
            The on-site AI Agronomy &amp; Polyhouse Assistant provides automated, general informational responses based on user prompts.
          </p>
          <p>
            It is not a substitute for advice from a qualified engineer, agronomist, financial advisor, or legal professional. Its responses do not constitute official quotations, engineering certifications, professional guarantees, or binding commitments.
          </p>
          <p>
            Please consult the relevant professionals and Pujya Agritech&apos;s engineering team before making project, technical, or investment decisions based on information provided by the AI Assistant.
          </p>
        </div>
      ),
    },
    {
      number: '9',
      title: 'Website Availability',
      content: (
        <div className="space-y-3">
          <p>
            We aim to keep this Website accurate and accessible, but we do not guarantee uninterrupted, error-free, or continuous availability.
          </p>
          <p>
            We may modify, suspend, or discontinue any part of the Website, its content, or its tools at any time, subject to applicable law.
          </p>
        </div>
      ),
    },
    {
      number: '10',
      title: 'Limitation of Liability',
      content: (
        <div className="space-y-3">
          <p>
            To the fullest extent permitted by applicable law, Pujya Agritech shall not be liable for losses or damages arising from the use of, or inability to use, this Website, or reliance on general technical information, estimates, or AI-generated responses published on the Website.
          </p>
          <p>
            Nothing in these Terms &amp; Conditions excludes or limits liability where such exclusion or limitation is not permitted under applicable law.
          </p>
        </div>
      ),
    },
    {
      number: '11',
      title: 'Changes to Terms',
      content: (
        <div className="space-y-3">
          <p>
            We may revise these Terms &amp; Conditions from time to time by updating this page and revising the &ldquo;Last Updated&rdquo; date.
          </p>
          <p>
            Continued use of the Website after revised terms are published constitutes acceptance of the updated Terms &amp; Conditions, to the extent permitted by applicable law.
          </p>
        </div>
      ),
    },
    {
      number: '12',
      title: 'Governing Law and Jurisdiction',
      content: (
        <div className="space-y-3">
          <p>
            These Terms &amp; Conditions are governed by and construed in accordance with the laws of India.
          </p>
          <p>
            Subject to applicable law, disputes arising out of or relating to the use of this Website shall be subject to the jurisdiction of the competent courts in Ahmedabad, Gujarat, India.
          </p>
        </div>
      ),
    },
    {
      number: '13',
      title: 'Contact Information',
      content: (
        <div className="space-y-4">
          <p>
            For questions regarding these Terms &amp; Conditions or to request formal project documentation, please contact Pujya Agritech:
          </p>
          <div className="bg-[#F5F8F5] border border-[#E4EAE5] rounded-xl p-5 space-y-3 text-sm text-[#10232B]">
            <p className="font-bold text-base">Pujya Agritech</p>
            <div className="flex items-start gap-2.5 text-[#4A5D68]">
              <MapPin className="w-4 h-4 text-[#2F7445] shrink-0 mt-1" />
              <span>
                Mahavir Estate, Near Kothari Char Rasta, Santej, Kalol-Gandhinagar, Gujarat - 382721, India
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-[#4A5D68]">
              <Mail className="w-4 h-4 text-[#2F7445] shrink-0" />
              <a
                href="mailto:info@pujyaagritech.com"
                className="text-[#006B8F] hover:text-[#2F7445] font-medium transition-colors"
              >
                info@pujyaagritech.com
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-[#4A5D68]">
              <Phone className="w-4 h-4 text-[#2F7445] shrink-0" />
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                <a href="tel:+919974431960" className="text-[#006B8F] hover:text-[#2F7445] font-medium transition-colors">
                  +91 99744 31960
                </a>
                <span className="text-[#E4EAE5]">|</span>
                <a href="tel:+919081412412" className="text-[#006B8F] hover:text-[#2F7445] font-medium transition-colors">
                  +91 90814 12412
                </a>
              </div>
            </div>
          </div>
          {onNavigatePrivacy && (
            <p className="text-sm text-[#4A5D68]">
              You can also review our{' '}
              <a
                href="/privacy-policy"
                onClick={handlePrivacyClick}
                className="text-[#006B8F] hover:text-[#2F7445] underline underline-offset-2 font-medium"
              >
                Privacy Policy
              </a>
              .
            </p>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="bg-[#FBF9F5] min-h-screen text-[#10232B] font-sans pb-20">
      {/* HERO HEADER */}
      <section className="bg-[#10232B] text-white py-14 sm:py-20 border-b border-[#E4EAE5]">
        <div className="max-w-[1280px] w-[92%] mx-auto space-y-5">
          <div>
            <a
              href="/"
              onClick={handleHomeClick}
              className="inline-flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-[#AEE583] hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Homepage</span>
            </a>
          </div>

          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#2F7445]/20 border border-[#2F7445]/40 text-[#93D9A5] text-[11px] font-mono tracking-widest uppercase rounded">
              <FileText className="w-3.5 h-3.5" />
              <span>WEBSITE TERMS OF USE</span>
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Terms &amp; Conditions
            </h1>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl">
              Terms governing access to and use of Pujya Agritech&apos;s informational and project enquiry website.
            </p>
            <p className="text-xs font-mono uppercase tracking-wider text-[#AEE583]/90 pt-1">
              Last Updated: December 8, 2026
            </p>
          </div>
        </div>
      </section>

      {/* TERMS CONTENT */}
      <div className="max-w-4xl w-[92%] mx-auto pt-12 sm:pt-16 space-y-6">
        {sections.map((section) => (
          <section
            key={section.number}
            className="bg-white border border-[#E4EAE5] rounded-2xl p-6 sm:p-8 shadow-xs space-y-3"
          >
            <h2 className="text-lg sm:text-xl font-bold text-[#10232B] flex items-baseline gap-2.5">
              <span className="text-[#2F7445] font-mono text-base sm:text-lg shrink-0">
                {section.number}.
              </span>
              <span>{section.title}</span>
            </h2>
            <div className="text-sm sm:text-base text-[#4A5D68] leading-relaxed">
              {section.content}
            </div>
          </section>
        ))}

        {/* BOTTOM NAVIGATION CARD */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-[#E4EAE5] rounded-2xl p-6 sm:p-8 shadow-xs">
          <a
            href="/"
            onClick={handleHomeClick}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#006B8F] hover:text-[#2F7445] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Homepage</span>
          </a>

          {onNavigateContact && (
            <a
              href="/contact"
              onClick={handleContactClick}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#2F7445] hover:bg-[#255d37] text-white font-semibold text-xs sm:text-sm tracking-wide uppercase transition-colors shadow-xs"
            >
              <span>Contact Pujya Agritech</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};

export default TermsConditionsView;
