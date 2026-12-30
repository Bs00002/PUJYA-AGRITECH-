import React from 'react';
import { ArrowRight, MapPin, Building2 } from 'lucide-react';
import { VERIFIED_PROJECTS } from '../data/projects';

interface FeaturedProjectsSectionProps {
  onSelectProject?: (slug: string) => void;
  onViewAllProjects: () => void;
}

export const FeaturedProjectsSection: React.FC<FeaturedProjectsSectionProps> = ({
  onSelectProject,
  onViewAllProjects,
}) => {
  const featuredSlugs = [
    'vinayaka-farm',
    'shree-laxminarayan',
    'sargasan-gandhinagar',
    'jodhpur-rajasthan',
  ];

  const featuredProjects = featuredSlugs
    .map((slug) => VERIFIED_PROJECTS.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <section className="py-16 sm:py-20 bg-[#FAFBF9] border-b border-gray-200/80 font-sans">
      <div className="max-w-[1280px] w-[92%] mx-auto space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#006B8F]/10 text-[#006B8F] text-xs font-mono font-bold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5" />
              <span>EXECUTED TURNKEY CASE STUDIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#10232B] uppercase">
              FEATURED <span className="text-[#2F7445]">PROJECTS</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Real commercial greenhouses, polyhouses, and shade net installations engineered and delivered across Gujarat and Rajasthan.
            </p>
          </div>

          <button
            type="button"
            onClick={onViewAllProjects}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#006B8F] hover:bg-[#00526E] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-sm cursor-pointer w-fit shrink-0"
          >
            <span>VIEW ALL 7 PROJECTS</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featuredProjects.map((proj) => (
            <a
              key={proj.id}
              href={`/projects/${proj.slug}`}
              onClick={(e) => {
                e.preventDefault();
                if (onSelectProject) {
                  onSelectProject(proj.slug);
                } else {
                  onViewAllProjects();
                }
              }}
              className="group bg-white rounded-2xl border border-gray-200/90 overflow-hidden shadow-2xs hover:shadow-md hover:border-[#006B8F]/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] bg-gray-100 overflow-hidden border-b border-gray-100">
                  <img
                    src={proj.imageUrl}
                    alt={`${proj.title} protected cultivation project in ${proj.location}`}
                    width={480}
                    height={360}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex items-center gap-1 text-[11px] font-mono font-semibold text-[#006B8F] uppercase tracking-wider">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span className="truncate">{proj.location}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#10232B] group-hover:text-[#006B8F] transition-colors leading-snug line-clamp-1">
                    {proj.title}
                  </h3>
                  {(proj.structure || proj.areaSize) && (
                    <div className="flex flex-wrap gap-1.5">
                      {proj.structure && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#E6F1F4] text-[#006B8F]">
                          {proj.structure}
                        </span>
                      )}
                      {proj.areaSize && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-50 text-[#2F7445]">
                          {proj.areaSize}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <div className="px-4 pb-4 pt-1 flex items-center gap-1 text-[11px] font-mono font-bold text-[#2F7445] uppercase tracking-wider">
                <span>VIEW CASE STUDY</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjectsSection;
