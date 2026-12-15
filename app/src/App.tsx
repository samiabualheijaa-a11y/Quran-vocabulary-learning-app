import { AmiriQuran_400Regular } from '@expo-google-fonts/amiri-quran/400Regular';
import { Nunito_600SemiBold } from '@expo-google-fonts/nunito/600SemiBold';
import { Nunito_800ExtraBold } from '@expo-google-fonts/nunito/800ExtraBold';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Certificate, Lesson, Quiz } from './learn';
import { Home, JourneyMap, MyProfile, Parent, Setup, Welcome } from './main';
import { Route } from './nav';
import { StoreProvider, useStore } from './store';
import { PALETTES } from './theme';

// ponytail: one route state instead of Expo Router so the web prototype works inside a sandboxed frame; the real build uses Expo Router (D4).
function Router() {
  const { state, ready } = useStore();
  const [route, go] = useState<Route>({ name: 'welcome' });
  const [pid, setPid] = useState<string | null>(null);
  const p = state.profiles.find(x => x.id === pid);
  if (!ready) return <ActivityIndicator style={{ flex: 1 }} />;
  const choose = (id: string) => { setPid(id); go({ name: 'home' }); };
  if (route.name === 'welcome') return <Welcome go={go} choose={choose} />;
  if (route.name === 'setup') return <Setup go={go} editId={route.editId} done={id => (route.editId ? go({ name: 'parent' }) : choose(id))} />;
  if (route.name === 'parent') return <Parent go={go} />;
  if (!p) return <Welcome go={go} choose={choose} />;
  const pal = PALETTES[p.theme] ?? PALETTES.sunrise;
  const s = state.settings;
  switch (route.name) {
    case 'home': return <Home pal={pal} p={p} go={go} switchUser={() => { setPid(null); go({ name: 'welcome' }); }} />;
    case 'map': return <JourneyMap pal={pal} p={p} go={go} />;
    case 'lesson': return <Lesson key={`${route.stage}-${route.lesson}`} pal={pal} p={p} settings={s} stage={route.stage} lesson={route.lesson} go={go} />;
    case 'quiz': return <Quiz key={`${route.mode}-${route.stage}-${route.lesson}-${route.ids.join()}`} pal={pal} p={p} settings={s} {...route} go={go} />;
    case 'cert': return <Certificate pal={pal} p={p} index={route.index} go={go} />;
    case 'profile': return <MyProfile pal={pal} p={p} go={go} />;
  }
}

export default function App() {
  const [loaded] = useFonts({ AmiriQuran_400Regular, Nunito_600SemiBold, Nunito_800ExtraBold });
  if (!loaded) return <View style={{ flex: 1, backgroundColor: PALETTES.sunrise.bg }}><ActivityIndicator style={{ flex: 1 }} /></View>;
  return (
    <SafeAreaProvider>
      <StoreProvider>
        <StatusBar style="dark" />
        <Router />
      </StoreProvider>
    </SafeAreaProvider>
  );
}
