import { useState, useRef, useEffect } from 'react';
import type { SkillCategory } from '../../data/skills';
import SkillCard from './SkillCard';

interface SkillDirectoryProps {
  categories: SkillCategory[];
}

export default function SkillDirectory({ categories }: SkillDirectoryProps) {
  const [activeTab, setActiveTab] = useState(categories[0]?.id ?? '');
  const [animKey, setAnimKey] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);

  const active = categories.find(c => c.id === activeTab);

  const handleTabChange = (id: string) => {
    if (id === activeTab) return;
    setActiveTab(id);
    setAnimKey(prev => prev + 1);
  };

  // Reset animation on content change
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.style.opacity = '0';
      contentRef.current.style.transform = 'translateY(6px)';
      requestAnimationFrame(() => {
        if (contentRef.current) {
          contentRef.current.style.transition = 'opacity 200ms ease-out, transform 200ms cubic-bezier(0.22, 1, 0.36, 1)';
          contentRef.current.style.opacity = '1';
          contentRef.current.style.transform = 'translateY(0)';
        }
      });
    }
  }, [animKey]);

  return (
    <div>
      {/* Tabs — Progressive Disclosure (Principle 2) */}
      <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Kategori skill">
        {categories.map(cat => (
          <button
            key={cat.id}
            role="tab"
            aria-selected={activeTab === cat.id}
            aria-controls={`panel-${cat.id}`}
            onClick={() => handleTabChange(cat.id)}
            className={`rounded-full px-4 py-2 text-[10px] uppercase tracking-[0.2em] font-medium press-scale transition-all ${
              activeTab === cat.id
                ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 shadow-beautiful-sm'
                : 'bg-white/80 dark:bg-neutral-900/70 border border-neutral-200/70 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 hover:border-neutral-300 dark:hover:border-neutral-700'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Active category — One Thing at a Time (Principle 4) */}
      {active && (
        <div
          key={animKey}
          ref={contentRef}
          id={`panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={active.id}
        >
          <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed mb-6">
            {active.description}
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {active.skills.map(skill => (
              <SkillCard
                key={skill.title}
                title={skill.title}
                description={skill.description}
                prompt={skill.prompt}
                tags={skill.tags}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
