import React from 'react';
import { ArrowLeft, ShieldCheck, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

interface PrivacyPolicyViewProps {
  onNavigateHome: () => void;
  onNavigateContact?: () => void;
}

interface PolicySection {
  number: string;
  title: string;
  content: React.ReactNode;
}

export const PrivacyPolicyView: React.FC<PrivacyPolicyViewProps> = ({
  onNavigateHome,
  onNavigateContact,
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

  const sections: PolicySection[] = [
    {
      number: '1',
      title: 'Overview & Scope',
      content: (
        <div className="space-y-3">
          <p>
            This Privacy Policy explains how <strong>Pujya Agritech</strong> (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) handles information when you visit{' '}
            <a
              href="https://www.pujyaagritech.com/"
              className="text-[#006B8F] hover:text-[#2F7445] underline underline-offset-2 font-medium"
            >
              https://www.pujyaagritech.com/
            </a>
            .
          </p>
          <p>
            Pujya Agritech is an agricultural infrastructure and protected cultivation business. This website is strictly an informational and lead-generation platform where visitors can explore company information, completed projects, greenhouse and shade net solutions, and technical resources. There is <strong>no</strong> online shopping, cart, checkout, online ordering, or payment system on this website.
          </p>
        </div>
      ),
    },
    {
      number: '2',
      title: 'Information You Provide Through Forms & Enquiries',
      content: (
        <div className="space-y-3">
          <p>
            You can browse the website without submitting personal details. When you choose to submit an enquiry or download a brochure, we collect only the details you enter into the relevant form:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-[#4A5D68]">
            <li>
              <strong className="text-[#10232B]">Contact Us Form:</strong> Full name, phone number, optional email address, selected project requirement, and your message.
            </li>
            <li>
              <strong className="text-[#10232B]">Project Consultation Form:</strong> Full name, 10-digit Indian mobile number, and interested product or project category.
            </li>
            <li>
              <strong className="text-[#10232B]">Brochure Download Form:</strong> Full name and 10-digit Indian mobile number requested before downloading the company brochure PDF.
            </li>
            <li>
              <strong className="text-[#10232B]">AI Agronomy &amp; Polyhouse Assistant:</strong> Your question text and optional project context (such as crop, location, and structure type).
            </li>
          </ul>
        </div>
      ),
    },
    {
      number: '3',
      title: 'How We Use Submitted Information',
      content: (
        <div className="space-y-3">
          <p>Information submitted through our website forms is used solely for business communication and technical support, including:</p>
          <ul className="list-disc pl-5 space-y-2 text-[#4A5D68]">
            <li>Responding to project consultation, site assessment, and product enquiries.</li>
            <li>Providing technical specifications, cost estimates, and NHB/MIDH project guidance.</li>
            <li>Providing access to requested company brochures and technical documentation.</li>
            <li>Generating automated responses in the on-site AI Agronomy &amp; Polyhouse Assistant.</li>
          </ul>
        </div>
      ),
    },
    {
      number: '4',
      title: 'WhatsApp, Phone, Email & External Links',
      content: (
        <div className="space-y-3">
          <p>
            Several buttons and forms on this website (including the Project Consultation modal, Brochure Download modal, floating contact sidebar, and project detail pages) provide direct links to contact Pujya Agritech via WhatsApp (<code className="text-xs bg-[#F5F8F5] px-1.5 py-0.5 rounded border border-[#E4EAE5]">wa.me</code>), telephone (<code className="text-xs bg-[#F5F8F5] px-1.5 py-0.5 rounded border border-[#E4EAE5]">tel:</code>), or email (<code className="text-xs bg-[#F5F8F5] px-1.5 py-0.5 rounded border border-[#E4EAE5]">mailto:</code>).
          </p>
          <p>
            When you submit the Project Consultation or Brochure Download form, the website also opens a pre-filled WhatsApp message in a new tab so you can connect directly with our team. The website also contains links to external pages such as Google Maps (for factory/office directions), Instagram, Facebook, and IndiaMART. Once you leave our website or interact on those external platforms, your activity is governed by their respective privacy policies.
          </p>
        </div>
      ),
    },
    {
      number: '5',
      title: 'AI Assistant Processing',
      content: (
        <div className="space-y-3">
          <p>
            Queries entered into the AI Agronomy &amp; Polyhouse Assistant are sent to our server endpoint (<code className="text-xs bg-[#F5F8F5] px-1.5 py-0.5 rounded border border-[#E4EAE5]">/api/ai-consult</code>), which uses the Google Gemini API (when configured) to generate informational responses about protected cultivation structures and practices. Please avoid sharing sensitive personal, financial, or confidential information in AI assistant messages.
          </p>
        </div>
      ),
    },
    {
      number: '6',
      title: 'Cookies, Browser Storage & Third-Party Services',
      content: (
        <div className="space-y-3">
          <ul className="list-disc pl-5 space-y-2 text-[#4A5D68]">
            <li>
              <strong className="text-[#10232B]">No Advertising or Analytics Trackers:</strong> This website does not embed Google Analytics, Meta Pixel, or third-party behavioral advertising trackers.
            </li>
            <li>
              <strong className="text-[#10232B]">Administrative Session Cookie:</strong> Our server uses an <code className="text-xs bg-[#F5F8F5] px-1.5 py-0.5 rounded border border-[#E4EAE5]">httpOnly</code>, <code className="text-xs bg-[#F5F8F5] px-1.5 py-0.5 rounded border border-[#E4EAE5]">sameSite=strict</code> session cookie (<code className="text-xs bg-[#F5F8F5] px-1.5 py-0.5 rounded border border-[#E4EAE5]">pujya_admin_session</code>) strictly for authenticated CMS administrators. Public visitors are not issued tracking or advertising cookies.
            </li>
            <li>
              <strong className="text-[#10232B]">Browser Local Storage:</strong> The web application uses browser <code className="text-xs bg-[#F5F8F5] px-1.5 py-0.5 rounded border border-[#E4EAE5]">localStorage</code> to persist website content settings and enquiry entries locally within the browser.
            </li>
            <li>
              <strong className="text-[#10232B]">Google Fonts:</strong> The website loads the <em>Inter</em> font family from Google Fonts (<code className="text-xs bg-[#F5F8F5] px-1.5 py-0.5 rounded border border-[#E4EAE5]">fonts.googleapis.com</code> / <code className="text-xs bg-[#F5F8F5] px-1.5 py-0.5 rounded border border-[#E4EAE5]">fonts.gstatic.com</code>). Standard technical request data (such as IP address and browser headers) may be processed by Google Fonts when delivering font files.
            </li>
          </ul>
        </div>
      ),
    },
    {
      number: '7',
      title: 'Data Storage & Security Practices',
      content: (
        <div className="space-y-3">
          <p>
            Quote and consultation submissions sent to our server endpoint (<code className="text-xs bg-[#F5F8F5] px-1.5 py-0.5 rounded border border-[#E4EAE5]">/api/quotes</code>) are sanitized on the server and held in server memory during runtime, alongside local browser storage used by the site&apos;s administrative context. Our server applies standard web security controls including input sanitization, request rate limiting, and Helmet security headers.
          </p>
          <p>
            While we take reasonable precautions to protect submitted enquiry details, no internet transmission is completely immune to risk. Please contact us directly by phone if you prefer not to submit details online.
          </p>
        </div>
      ),
    },
    {
      number: '8',
      title: 'Your Choices & Enquiry Requests',
      content: (
        <div className="space-y-3">
          <p>
            Submitting any form on this website is completely voluntary. You may contact us directly by phone or email instead of using web forms. If you have submitted an enquiry and would like to update, correct, or request removal of your contact details from our records, please email us at{' '}
            <a
              href="mailto:info@pujyaagritech.com"
              className="text-[#006B8F] hover:text-[#2F7445] underline underline-offset-2 font-medium"
            >
              info@pujyaagritech.com
            </a>
            .
          </p>
        </div>
      ),
    },
    {
      number: '9',
      title: 'Contact Information & Policy Updates',
      content: (
        <div className="space-y-4">
          <p>
            We may update this Privacy Policy from time to time to reflect changes in our website features or applicable practices. Any updates will be posted on this page with a revised &ldquo;Last Updated&rdquo; date.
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
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>WEBSITE PRIVACY &amp; TRANSPARENCY</span>
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Privacy Policy
            </h1>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl">
              How Pujya Agritech handles enquiries, consultation requests, and technical information on our informational website.
            </p>
            <p className="text-xs font-mono uppercase tracking-wider text-[#AEE583]/90 pt-1">
              Last Updated: December 8, 2026
            </p>
          </div>
        </div>
      </section>

      {/* POLICY CONTENT */}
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

export default PrivacyPolicyView;
