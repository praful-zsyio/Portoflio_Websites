import { motion } from 'framer-motion';

import { ContactFooterSection } from '../components/sections/ContactFooterSection';
import { CreatorSection } from '../components/sections/CreatorSection';
import { ExperienceJournalSection } from '../components/sections/ExperienceJournalSection';
import { ExplorationsSection } from '../components/sections/ExplorationsSection';
import { HeroSection } from '../components/sections/HeroSection';
import { SelectedWorksSection } from '../components/sections/SelectedWorksSection';
import { StatsSection } from '../components/sections/StatsSection';

export const HomePage = ({ portfolio, onReachOut, onSelectProject }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <HeroSection profile={portfolio.profile} onReachOut={onReachOut} />
      <CreatorSection
        profile={portfolio.profile}
        creatorChannels={portfolio.creator_channels || []}
      />
      <SelectedWorksSection
        projects={portfolio.projects}
        onSelectProject={onSelectProject}
      />
      <ExperienceJournalSection experiences={portfolio.experiences} />
      <ExplorationsSection skillCategories={portfolio.skill_categories} />
      <StatsSection
        metrics={portfolio.metrics}
        experiences={portfolio.experiences}
      />
      <ContactFooterSection profile={portfolio.profile} onReachOut={onReachOut} />
    </motion.div>
  );
};
