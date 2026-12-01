import React from 'react';
import { Linkedin, Instagram, Facebook } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/content';

interface SocialLinksProps {
  className?: string;
  showLabel?: boolean;
}

export const SocialLinks: React.FC<SocialLinksProps> = ({
  className = '',
  showLabel = false
}) => {
  const configuredProfiles = SOCIAL_LINKS.filter(
    (profile) => profile.url && profile.url.trim() !== '' && profile.url.trim() !== '#'
  );

  if (configuredProfiles.length === 0) {
    return null;
  }

  const getIcon = (id: 'linkedin' | 'instagram' | 'facebook') => {
    switch (id) {
      case 'linkedin':
        return <Linkedin className="w-4 h-4" />;
      case 'instagram':
        return <Instagram className="w-4 h-4" />;
      case 'facebook':
        return <Facebook className="w-4 h-4" />;
    }
  };

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {configuredProfiles.map((profile) => (
        <a
          key={profile.id}
          href={profile.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${profile.label} profile for usrepairs.us`}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-[#A1AABD] hover:text-[#39D5FF] hover:border-[#39D5FF]/40 transition-colors text-xs font-medium"
        >
          {getIcon(profile.id)}
          {showLabel && <span>{profile.label}</span>}
        </a>
      ))}
    </div>
  );
};
