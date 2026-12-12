import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type ConsentCategory = 'necessary' | 'maps' | 'analytics' | 'marketing';

export interface CookiePreferences {
  necessary: true;
  maps: boolean;
  analytics: boolean;
  marketing: boolean;
}

export interface StoredConsent {
  version: string;
  consentId: string;
  timestamp: string;
  expiresAt: string;
  action: 'accept_all' | 'reject_all' | 'custom' | 'close_default';
  preferences: CookiePreferences;
}

interface CookieConsentContextValue {
  consent: StoredConsent | null;
  preferences: CookiePreferences;
  bannerVisible: boolean;
  modalOpen: boolean;
  hasConsent: (category: ConsentCategory) => boolean;
  acceptAll: () => void;
  rejectAll: () => void;
  closeWithDefaults: () => void;
  saveCustom: (prefs: Omit<CookiePreferences, 'necessary'>) => void;
  acceptMapsOnly: () => void;
  revokeMaps: () => void;
  openPreferences: () => void;
  closePreferences: () => void;
}

export const CONSENT_STORAGE_KEY = 'dg_spaces_cookie_consent_v1';
export const CONSENT_POLICY_VERSION = '2026.1';
const CONSENT_TTL_DAYS = 180; // 6 mesi — Linee Guida Garante Privacy 10 giugno 2021

const DEFAULT_PREFERENCES: CookiePreferences = {
  necessary: true,
  maps: false,
  analytics: false,
  marketing: false,
};

function generateConsentId(): string {
  const randomPart = Math.random().toString(36).slice(2, 8).toUpperCase();
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  return `DG-${datePart}-${randomPart}`;
}

function readStoredConsent(): StoredConsent | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredConsent;
    if (!parsed || parsed.version !== CONSENT_POLICY_VERSION || !parsed.expiresAt) {
      return null;
    }
    if (new Date(parsed.expiresAt).getTime() <= Date.now()) {
      window.localStorage.removeItem(CONSENT_STORAGE_KEY);
      return null;
    }
    return {
      ...parsed,
      preferences: {
        necessary: true,
        maps: Boolean(parsed.preferences?.maps),
        analytics: Boolean(parsed.preferences?.analytics),
        marketing: Boolean(parsed.preferences?.marketing),
      },
    };
  } catch {
    return null;
  }
}

function persistConsent(
  action: StoredConsent['action'],
  prefs: Omit<CookiePreferences, 'necessary'>,
): StoredConsent {
  const now = new Date();
  const expires = new Date(now.getTime() + CONSENT_TTL_DAYS * 24 * 60 * 60 * 1000);
  const record: StoredConsent = {
    version: CONSENT_POLICY_VERSION,
    consentId: generateConsentId(),
    timestamp: now.toISOString(),
    expiresAt: expires.toISOString(),
    action,
    preferences: {
      necessary: true,
      maps: Boolean(prefs.maps),
      analytics: Boolean(prefs.analytics),
      marketing: Boolean(prefs.marketing),
    },
  };
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Ignore storage quota / private-mode errors gracefully
  }
  return record;
}

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null);

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<StoredConsent | null>(() => readStoredConsent());
  const [modalOpen, setModalOpen] = useState(false);

  const preferences = consent?.preferences ?? DEFAULT_PREFERENCES;
  const bannerVisible = consent === null && !modalOpen;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && modalOpen) {
        setModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  const acceptAll = useCallback(() => {
    const saved = persistConsent('accept_all', {
      maps: true,
      analytics: true,
      marketing: true,
    });
    setConsent(saved);
    setModalOpen(false);
  }, []);

  const rejectAll = useCallback(() => {
    const saved = persistConsent('reject_all', {
      maps: false,
      analytics: false,
      marketing: false,
    });
    setConsent(saved);
    setModalOpen(false);
  }, []);

  const closeWithDefaults = useCallback(() => {
    // Garante Privacy: la chiusura tramite "X" mantiene solo i cookie tecnici necessari
    const saved = persistConsent('close_default', {
      maps: false,
      analytics: false,
      marketing: false,
    });
    setConsent(saved);
    setModalOpen(false);
  }, []);

  const saveCustom = useCallback((prefs: Omit<CookiePreferences, 'necessary'>) => {
    const saved = persistConsent('custom', prefs);
    setConsent(saved);
    setModalOpen(false);
  }, []);

  const acceptMapsOnly = useCallback(() => {
    const saved = persistConsent('custom', {
      maps: true,
      analytics: preferences.analytics,
      marketing: preferences.marketing,
    });
    setConsent(saved);
  }, [preferences.analytics, preferences.marketing]);

  const revokeMaps = useCallback(() => {
    const saved = persistConsent('custom', {
      maps: false,
      analytics: preferences.analytics,
      marketing: preferences.marketing,
    });
    setConsent(saved);
  }, [preferences.analytics, preferences.marketing]);

  const hasConsent = useCallback(
    (category: ConsentCategory) => {
      if (category === 'necessary') return true;
      return Boolean(preferences[category]);
    },
    [preferences],
  );

  const openPreferences = useCallback(() => setModalOpen(true), []);
  const closePreferences = useCallback(() => setModalOpen(false), []);

  const value = useMemo<CookieConsentContextValue>(
    () => ({
      consent,
      preferences,
      bannerVisible,
      modalOpen,
      hasConsent,
      acceptAll,
      rejectAll,
      closeWithDefaults,
      saveCustom,
      acceptMapsOnly,
      revokeMaps,
      openPreferences,
      closePreferences,
    }),
    [
      consent,
      preferences,
      bannerVisible,
      modalOpen,
      hasConsent,
      acceptAll,
      rejectAll,
      closeWithDefaults,
      saveCustom,
      acceptMapsOnly,
      revokeMaps,
      openPreferences,
      closePreferences,
    ],
  );

  return <CookieConsentContext.Provider value={value}>{children}</CookieConsentContext.Provider>;
}

export function useCookieConsent(): CookieConsentContextValue {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) {
    throw new Error('useCookieConsent must be used within CookieConsentProvider');
  }
  return ctx;
}
