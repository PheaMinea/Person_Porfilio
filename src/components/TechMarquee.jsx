import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { skillIconMap } from './TechIcons';

const TechMarquee = () => {
  const { t } = usePortfolio();

  const allSkills = t.skills.categories.flatMap((category) => category.skills);

  return (
    <section
      aria-label="Technologies marquee"
      className="relative py-5 sm:py-6 border-t border-zinc-200/80 dark:border-white/[0.06] bg-zinc-50/80 dark:bg-zinc-950/40 backdrop-blur-sm overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="marquee-track flex w-max items-center gap-10 sm:gap-12">
            {[0, 1].map((duplicateIndex) => (
              <div
                key={duplicateIndex}
                aria-hidden={duplicateIndex === 1}
                className="flex shrink-0 items-center gap-10 sm:gap-12"
              >
                {allSkills.map((skillName) => {
                  const SkillIcon = skillIconMap[skillName];
                  return (
                    <div
                      key={`${duplicateIndex}-${skillName}`}
                      className="inline-flex items-center gap-2.5 text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors duration-200 font-heading select-none"
                    >
                      {SkillIcon ? (
                        <SkillIcon className="w-4 h-4 shrink-0" />
                      ) : (
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 shrink-0" />
                      )}
                      <span className="whitespace-nowrap">{skillName}</span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechMarquee;
