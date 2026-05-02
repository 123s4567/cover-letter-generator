import React, { useState } from 'react';
import { TerminalInput } from './TerminalInput';
import type { UserProfile } from '../hooks/useDatabase';

interface ProfileProps {
  profile: UserProfile;
  saveProfile: (profile: UserProfile) => void;
}

export const Profile: React.FC<ProfileProps> = ({ profile: initialProfile, saveProfile }) => {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    saveProfile(profile);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="w-full max-w-3xl flex flex-col gap-8 relative mx-auto mt-8 pb-12 px-4 animate-fade-in">
      <div className="flex justify-between items-end border-b border-white pb-4">
        <div>
          <h1 className="text-[48px] font-bold text-white leading-tight uppercase tracking-tight">Profile</h1>
          <p className="font-code text-[13px] text-secondary mt-2">&gt; USER_IDENTITY_CONFIG</p>
        </div>
      </div>
      
      <div className="bg-surface-container-low border border-zinc-700 p-6 flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <TerminalInput 
            label="FULL_NAME" 
            placeholder="_ENTER_YOUR_NAME" 
            value={profile.name} 
            onChange={(e) => setProfile({...profile, name: e.target.value})} 
          />
          <TerminalInput 
            label="EMAIL_ADDRESS" 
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
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{saved ? 'check' : 'save'}</span>
          {saved ? 'PROFILE_SAVED' : 'SAVE_CHANGES'}
          <div className="absolute inset-0 border-2 border-white translate-x-1 translate-y-1 -z-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-all"></div>
        </button>
      </div>
    </div>
  );
};
