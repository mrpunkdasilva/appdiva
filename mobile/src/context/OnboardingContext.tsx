import { createContext, useContext, useState, type ReactNode } from 'react';

export type ServiceModality = 'home' | 'studio' | 'both';

export interface OnboardingState {
  name: string;
  whatsapp: string;
  interests: string[];
  modality: ServiceModality;
  location: string;
}

interface OnboardingContextValue {
  state: OnboardingState;
  setName: (name: string) => void;
  setWhatsapp: (whatsapp: string) => void;
  toggleInterest: (interest: string) => void;
  setModality: (modality: ServiceModality) => void;
  setLocation: (location: string) => void;
}

const DEFAULT_STATE: OnboardingState = {
  name: 'Mariana',
  whatsapp: '(11) 99999-9999',
  interests: ['Cílios & Sobrancelhas', 'Unhas & Manicure', 'Bem-estar & Massagem'],
  modality: 'home',
  location: 'Pinheiros, São Paulo',
};

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

/**
 * Provides shared onboarding and user preference state across onboarding and home screens.
 */
export function OnboardingProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<OnboardingState>(DEFAULT_STATE);

  const setName = (name: string) => setState((prev) => ({ ...prev, name }));
  const setWhatsapp = (whatsapp: string) => setState((prev) => ({ ...prev, whatsapp }));
  const setModality = (modality: ServiceModality) => setState((prev) => ({ ...prev, modality }));
  const setLocation = (location: string) => setState((prev) => ({ ...prev, location }));

  const toggleInterest = (interest: string) => {
    setState((prev) => {
      const exists = prev.interests.includes(interest);
      const interests = exists
        ? prev.interests.filter((item) => item !== interest)
        : [...prev.interests, interest];
      return { ...prev, interests };
    });
  };

  return (
    <OnboardingContext.Provider
      value={{ state, setName, setWhatsapp, toggleInterest, setModality, setLocation }}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) {
    throw new Error('useOnboarding must be used within OnboardingProvider');
  }
  return ctx;
}
