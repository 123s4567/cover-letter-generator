import React, { useState } from 'react';
import { TerminalInput } from './TerminalInput';
import type { UserProfile } from '../hooks/useDatabase';

interface OnboardingProps {
  initialProfile: UserProfile;
  onSave: (profile: UserProfile) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ initialProfile, onSave }) => {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);

  const handleSave = () => {
    if (!profile.name || !profile.email) {
      alert('SYS_ERR: NAME AND EMAIL ARE REQUIRED.');
      return;
    }
    onSave(profile);
  };

  return (
    <div className="w-full max-w-3xl flex flex-col gap-8 relative mx-auto mt-8 pb-12 px-4 animate-fade-in">
      {/* Header Section */}
      <div className="flex justify-between items-end border-b border-white pb-4">
        <div>
          <h1 className="text-[48px] font-bold text-white leading-tight uppercase tracking-tight">Onboarding</h1>
          <p className="font-code text-[13px] text-secondary mt-2">&gt; INIT_LOCAL_USER_PROFILE</p>
        </div>
      </div>
      
      <div className="bg-surface-container-low border border-zinc-700 p-6 flex flex-col gap-4">
        <p className="font-code text-[13px] text-secondary uppercase mb-4">
          // THIS DATA IS STORED LOCALLY AND NEVER TRANSMITTED. IT CAN BE USED AS MERGE FIELDS IN YOUR TEMPLATES (e.g., {"{userName}"}).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TerminalInput 
            label="FULL_NAME (REQUIRED)" 
            placeholder="_ENTER_YOUR_NAME" 
            value={profile.name} 
            onChange={(e) => setProfile({...profile, name: e.target.value})} 
          />
          <TerminalInput 
            label="EMAIL_ADDRESS (REQUIRED)" 
            placeholder="_ENTER_YOUR_EMAIL" 
            value={profile.email} 
            onChange={(e) => setProfile({...profile, email: e.target.value})} 
          />
          <TerminalInput 
            label="PHONE_NUMBER" 
            placeholder="_ENTER_PHONE" 
            value={profile.phone} 
            onChange={(e) => setProfile({...profile, phone: e.target.value})} 
          />
          <TerminalInput 
            label="LINKEDIN_URL" 
            placeholder="HTTPS://LINKEDIN.COM/IN/..." 
            value={profile.linkedin} 
            onChange={(e) => setProfile({...profile, linkedin: e.target.value})} 
          />
          <TerminalInput 
            label="GITHUB_URL" 
            placeholder="HTTPS://GITHUB.COM/..." 
            value={profile.github} 
            onChange={(e) => setProfile({...profile, github: e.target.value})} 
            className="md:col-span-2"
          />
        </div>

        <button 
           onClick={handleSave}
           className="mt-8 w-full bg-white text-black text-[11px] px-8 py-4 uppercase font-bold hover:invert transition-none active:scale-95 flex items-center justify-center gap-2 group relative cursor-pointer"
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>save</span>
          INITIALIZE_PROFILE
          <div className="absolute inset-0 border-2 border-white translate-x-1 translate-y-1 -z-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-all"></div>
        </button>
      </div>
    </div>
  );
};
