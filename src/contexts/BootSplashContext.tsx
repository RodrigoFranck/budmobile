import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { InteractionManager, StyleSheet, View } from 'react-native';

import { LaunchSplash } from '@/components/SplashScreen';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { useAppProfileQuery } from '@/hooks/useAppProfileQuery';
import { useAiThirdPartyConsent } from '@/hooks/useAiThirdPartyConsent';
import { v3DarkColors } from '@/theme';
import {
  bootMark,
  bootMarkOnce,
  isBootSplashDismissed,
  markBootSplashDismissed,
  shouldShowBootSplash,
} from '@/utils/bootTiming';

type BootSplashContextType = {
  mainTabsReady: boolean;
  setMainTabsReady: (ready: boolean) => void;
};

const BootSplashContext = createContext<BootSplashContextType | undefined>(undefined);

export function BootSplashProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [mainTabsReady, setMainTabsReadyState] = useState(false);
  const setMainTabsReady = useCallback((ready: boolean) => {
    setMainTabsReadyState((current) => {
      if (current === ready) return current;
      if (ready) {
        bootMarkOnce('main_tabs_ready');
      }
      return ready;
    });
  }, []);

  useEffect(() => {
    if (user) return;
    setMainTabsReadyState(false);
  }, [user]);
  const value = useMemo(
    () => ({ mainTabsReady, setMainTabsReady }),
    [mainTabsReady, setMainTabsReady],
  );

  return <BootSplashContext.Provider value={value}>{children}</BootSplashContext.Provider>;
}

export function useBootSplash() {
  const context = useContext(BootSplashContext);
  if (!context) {
    throw new Error('useBootSplash must be used within a BootSplashProvider');
  }
  return context;
}

export function BootSplashLayer({ fontsLoaded }: { fontsLoaded: boolean }) {
  const { loaded: themeLoaded } = useTheme();
  const {
    loading,
    user,
    onboardingCompleted,
    onboardingStatusLoaded,
    passwordRecoveryPending,
  } = useAuth();
  const { mainTabsReady } = useBootSplash();
  const { hasConsent: aiThirdPartyConsented } = useAiThirdPartyConsent();
  const { isLoading: profileLoading, isFetched: profileFetched } = useAppProfileQuery();
  const aiConsentStatusLoaded = !user || (!profileLoading && profileFetched);
  const [minSplashElapsed, setMinSplashElapsed] = useState(false);
  const [interactionsDone, setInteractionsDone] = useState(false);
  const [forcedDismiss, setForcedDismiss] = useState(false);
  const splashStartMsRef = useRef(Date.now());
  const lastVisibleRef = useRef(true);
  const gateRef = useRef<Record<string, boolean>>({});

  useEffect(() => {
    bootMarkOnce('splash_mounted');
    const minDurationMs = 400;
    const remaining = Math.max(0, minDurationMs - (Date.now() - splashStartMsRef.current));
    const timer = setTimeout(() => setMinSplashElapsed(true), remaining);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let settled = false;
    const finish = (reason: 'idle' | 'timeout') => {
      if (settled) return;
      settled = true;
      setInteractionsDone(true);
      bootMarkOnce(reason === 'idle' ? 'interactions_idle' : 'interactions_timeout');
    };
    const task = InteractionManager.runAfterInteractions(() => finish('idle'));
    const timer = setTimeout(() => finish('timeout'), 1500);
    return () => {
      settled = true;
      task.cancel();
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isBootSplashDismissed()) return;
      bootMark('splash_force_dismiss', gateRef.current);
      setForcedDismiss(true);
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (fontsLoaded) bootMarkOnce('fonts_loaded');
  }, [fontsLoaded]);

  useEffect(() => {
    if (themeLoaded) bootMarkOnce('theme_loaded');
  }, [themeLoaded]);

  useEffect(() => {
    if (!loading) bootMarkOnce('auth_session_ready', { hasUser: Boolean(user) });
  }, [loading, user]);

  useEffect(() => {
    if (onboardingStatusLoaded) {
      bootMarkOnce('onboarding_status_ready', {
        completed: onboardingCompleted,
      });
    }
  }, [onboardingCompleted, onboardingStatusLoaded]);

  const waitOnboarding = Boolean(user && !onboardingStatusLoaded && !passwordRecoveryPending);
  const waitAiConsentStatus = Boolean(
    user &&
      onboardingStatusLoaded &&
      onboardingCompleted &&
      !passwordRecoveryPending &&
      !aiConsentStatusLoaded,
  );
  const showingMainTabs = Boolean(
    user &&
      onboardingStatusLoaded &&
      onboardingCompleted &&
      !passwordRecoveryPending &&
      aiConsentStatusLoaded &&
      aiThirdPartyConsented,
  );
  const bootstrapDone =
    fontsLoaded && themeLoaded && !loading && !waitOnboarding && !waitAiConsentStatus;
  // Home shell signals ready as soon as it mounts; secondary Home sections load after.
  // The consent gate is a destination of its own, so it must not wait on Home.
  const destinationReady = !showingMainTabs || mainTabsReady;
  const gatesReady = bootstrapDone && minSplashElapsed && interactionsDone && destinationReady;
  const visible = !forcedDismiss && shouldShowBootSplash() && !gatesReady;
  gateRef.current = {
    fontsLoaded,
    themeLoaded,
    authLoading: loading,
    waitOnboarding,
    waitAiConsentStatus,
    minSplashElapsed,
    interactionsDone,
    mainTabsReady,
    showingMainTabs,
    bootstrapDone,
    destinationReady,
  };

  useEffect(() => {
    if (visible === lastVisibleRef.current) return;
    lastVisibleRef.current = visible;
    if (visible) {
      bootMark('splash_visible', {
        fontsLoaded,
        themeLoaded,
        authLoading: loading,
        waitOnboarding,
        mainTabsReady,
        showingMainTabs,
      });
      return;
    }
    markBootSplashDismissed({
      fontsLoaded,
      themeLoaded,
      authLoading: loading,
      waitOnboarding,
      mainTabsReady,
      showingMainTabs,
    });
  }, [
    fontsLoaded,
    loading,
    mainTabsReady,
    showingMainTabs,
    themeLoaded,
    visible,
    waitOnboarding,
  ]);

  useEffect(() => {
    if (!visible || isBootSplashDismissed()) return;
    bootMark('splash_gate', {
      fontsLoaded,
      themeLoaded,
      authLoading: loading,
      waitOnboarding,
      minSplashElapsed,
      interactionsDone,
      mainTabsReady,
      showingMainTabs,
      bootstrapDone,
      destinationReady,
    });
  }, [
    bootstrapDone,
    destinationReady,
    fontsLoaded,
    interactionsDone,
    loading,
    mainTabsReady,
    minSplashElapsed,
    showingMainTabs,
    themeLoaded,
    visible,
    waitOnboarding,
  ]);

  if (!visible) return null;

  return (
    <View style={styles.cover} pointerEvents="auto">
      <LaunchSplash showSubtitle={fontsLoaded} />
    </View>
  );
}

const styles = StyleSheet.create({
  cover: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: v3DarkColors.bg,
    zIndex: 100000,
    elevation: 100000,
  },
});
