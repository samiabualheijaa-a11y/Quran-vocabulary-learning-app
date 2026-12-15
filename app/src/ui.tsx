import { createAudioPlayer, AudioPlayer } from 'expo-audio';
import React, { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withSequence, withTiming, withSpring, FadeIn, ZoomIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';
import { AUDIO } from './audioMap';
import { AvatarParts } from './store';
import { FONT, Palette, TAP } from './theme';

// ---------- word audio: one shared player ----------
let player: AudioPlayer | null = null;
let current: string | null = null;
const subs = new Set<(f: string | null) => void>();
const emit = (f: string | null) => { current = f; subs.forEach(s => s(f)); };

export function playWord(file: string) {
  try {
    if (!player) {
      player = createAudioPlayer(null);
      player.addListener('playbackStatusUpdate', s => { if (s.didJustFinish) emit(null); });
    }
    player.replace(AUDIO[file]);
    player.play();
    emit(file);
    setTimeout(() => { if (current === file) emit(null); }, 4000); // safety reset if no finish event arrives
  } catch {
    emit(null);
  }
}

export function usePlaying() {
  const [f, setF] = useState<string | null>(current);
  useEffect(() => { subs.add(setF); return () => { subs.delete(setF); }; }, []);
  return f;
}

// ---------- building blocks ----------
export function Screen({ pal, children, scroll = true }: { pal: Palette; children: React.ReactNode; scroll?: boolean }) {
  const ins = useSafeAreaInsets();
  const body = <View style={{ width: '100%', maxWidth: 720, alignSelf: 'center', padding: 20, gap: 16 }}>{children}</View>;
  return (
    <View style={{ flex: 1, backgroundColor: pal.bg, paddingTop: ins.top, paddingBottom: ins.bottom }}>
      <DraftBanner pal={pal} />
      {scroll ? <ScrollView contentContainerStyle={{ flexGrow: 1 }}>{body}</ScrollView> : body}
    </View>
  );
}

export function DraftBanner({ pal }: { pal: Palette }) {
  return (
    <View style={{ backgroundColor: pal.ink, paddingVertical: 6, paddingHorizontal: 12 }}>
      <Text style={{ color: '#fff', fontFamily: FONT.ui, fontSize: 13, textAlign: 'center' }}>
        Prototype · word list is a draft awaiting scholar review
      </Text>
    </View>
  );
}

export function T({ pal, size = 17, bold, color, center, children, style }: { pal: Palette; size?: number; bold?: boolean; color?: string; center?: boolean; children: React.ReactNode; style?: object }) {
  return <Text style={[{ color: color ?? pal.ink, fontSize: size, fontFamily: bold ? FONT.bold : FONT.ui, textAlign: center ? 'center' : 'auto' }, style]}>{children}</Text>;
}

export function Btn({ pal, label, onPress, kind = 'primary', icon, disabled, style, a11y }: { pal: Palette; label: string; onPress: () => void; kind?: 'primary' | 'secondary' | 'ghost' | 'accent'; icon?: string; disabled?: boolean; style?: ViewStyle; a11y?: string }) {
  const bg = { primary: pal.primary, secondary: pal.secondary, accent: pal.accent, ghost: pal.card }[kind];
  const fg = kind === 'ghost' || kind === 'accent' ? pal.ink : '#FFFFFF';
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={a11y ?? label} disabled={disabled} onPress={onPress}
      style={({ pressed }) => [{ minHeight: TAP, borderRadius: 20, backgroundColor: bg, paddingHorizontal: 20, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8, opacity: disabled ? 0.45 : pressed ? 0.85 : 1, borderWidth: kind === 'ghost' ? 2 : 0, borderColor: pal.primary }, style]}>
      {icon ? <Text style={{ fontSize: 20, color: fg }}>{icon}</Text> : null}
      <Text style={{ color: fg, fontFamily: FONT.bold, fontSize: 18 }}>{label}</Text>
    </Pressable>
  );
}

/** Round speaker button. Pulses while playing; the word itself is never animated. */
export function PlayButton({ pal, file, label, enabled = true }: { pal: Palette; file: string; label: string; enabled?: boolean }) {
  const playing = usePlaying() === file;
  const reduce = useReducedMotion();
  const s = useSharedValue(1);
  useEffect(() => {
    s.value = playing && !reduce ? withRepeat(withSequence(withTiming(1.12, { duration: 300 }), withTiming(1, { duration: 300 })), -1) : withTiming(1);
  }, [playing, reduce]);
  const st = useAnimatedStyle(() => ({ transform: [{ scale: s.value }] }));
  return (
    <Animated.View style={st}>
      <Pressable accessibilityRole="button" accessibilityLabel={enabled ? `Play ${label}` : `Recitation is muted (${label})`} onPress={() => enabled && playWord(file)}
        style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: enabled ? pal.primary : pal.muted, alignItems: 'center', justifyContent: 'center' }}>
        <Svg width={30} height={30} viewBox="0 0 24 24">
          <Path d="M3 9v6h4l5 4V5L7 9H3z" fill="#fff" />
          {enabled ? <Path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" stroke="#fff" strokeWidth={2} fill="none" strokeLinecap="round" /> : <Path d="M16 9l5 6M21 9l-5 6" stroke="#fff" strokeWidth={2} strokeLinecap="round" />}
        </Svg>
      </Pressable>
    </Animated.View>
  );
}

/** Arabic Quran word: large, RTL, never animated. Highlighted while its audio plays. */
export function ArabicWord({ pal, text, file, size = 56 }: { pal: Palette; text: string; file?: string; size?: number }) {
  const playing = usePlaying() === file && !!file;
  return (
    <View style={{ borderRadius: 16, paddingHorizontal: 12, backgroundColor: playing ? pal.accent + '55' : 'transparent' }}>
      <Text style={{ fontFamily: FONT.quran, fontSize: size, lineHeight: size * 1.9, color: pal.ink, writingDirection: 'rtl', textAlign: 'center' }}>{text}</Text>
    </View>
  );
}

// ---------- Noor, the lantern mascot (original) ----------
export function Noor({ pal, size = 120, mood = 'happy' }: { pal: Palette; size?: number; mood?: 'happy' | 'cheer' | 'think' }) {
  const reduce = useReducedMotion();
  const y = useSharedValue(0);
  useEffect(() => { if (!reduce) y.value = withRepeat(withSequence(withTiming(-6, { duration: 900 }), withTiming(0, { duration: 900 })), -1); }, [reduce]);
  const st = useAnimatedStyle(() => ({ transform: [{ translateY: y.value }] }));
  const glow = mood === 'cheer' ? 1 : 0.55;
  return (
    <Animated.View style={st} accessibilityLabel="Noor the lantern" accessible>
      <Svg width={size} height={size * 1.2} viewBox="0 0 100 120">
        <Ellipse cx={50} cy={66} rx={46} ry={44} fill={pal.accent} opacity={glow * 0.35} />
        <Path d="M38 16 Q50 2 62 16" stroke={pal.ink} strokeWidth={4} fill="none" strokeLinecap="round" />
        <Rect x={34} y={16} width={32} height={10} rx={4} fill={pal.secondary} />
        <Rect x={22} y={26} width={56} height={66} rx={26} fill={pal.accent} stroke={pal.secondary} strokeWidth={4} />
        <Path d="M50 30 V88 M36 34 Q30 60 36 86 M64 34 Q70 60 64 86" stroke={pal.secondary} strokeWidth={2} opacity={0.35} fill="none" />
        {mood === 'think'
          ? <><Circle cx={40} cy={54} r={4} fill={pal.ink} /><Circle cx={60} cy={54} r={4} fill={pal.ink} /><Path d="M43 70 H57" stroke={pal.ink} strokeWidth={3} strokeLinecap="round" /></>
          : <><Path d="M35 54 Q40 48 45 54" stroke={pal.ink} strokeWidth={3.5} fill="none" strokeLinecap="round" /><Path d="M55 54 Q60 48 65 54" stroke={pal.ink} strokeWidth={3.5} fill="none" strokeLinecap="round" /><Path d={mood === 'cheer' ? 'M40 66 Q50 80 60 66 Z' : 'M41 67 Q50 75 59 67'} stroke={pal.ink} strokeWidth={3} fill={mood === 'cheer' ? pal.secondary : 'none'} strokeLinecap="round" /></>}
        <Circle cx={33} cy={64} r={4} fill={pal.secondary} opacity={0.35} /><Circle cx={67} cy={64} r={4} fill={pal.secondary} opacity={0.35} />
        <Rect x={30} y={92} width={40} height={8} rx={4} fill={pal.secondary} />
        <Rect x={36} y={100} width={8} height={12} rx={4} fill={pal.ink} /><Rect x={56} y={100} width={8} height={12} rx={4} fill={pal.ink} />
      </Svg>
    </Animated.View>
  );
}

// ---------- avatar built from pre-drawn parts ----------
export const SKINS = ['#F6D2B5', '#D9A47A', '#A86E47', '#6E4429'];
export const HEADS = ['Short hair', 'Curly hair', 'Hijab', 'Cap'];
export const OUTFITS = ['#00756A', '#3B3FB6', '#C2410C', '#7A3DB8', '#2E7D32'];
export const BGS = ['#FFC83D', '#BFE3FF', '#FFD6E0', '#CDEFD0'];

export function Avatar({ parts, size = 96 }: { parts: AvatarParts; size?: number }) {
  const skin = SKINS[parts.skin], outfit = OUTFITS[parts.outfit];
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Circle cx={50} cy={50} r={50} fill={BGS[parts.bg]} />
      <Path d="M18 100 Q20 70 50 68 Q80 70 82 100 Z" fill={outfit} />
      {parts.head === 2 && <Path d="M24 52 Q24 18 50 16 Q76 18 76 52 L80 80 Q50 92 20 80 Z" fill="#5B4B8A" />}
      <Ellipse cx={50} cy={48} rx={20} ry={23} fill={skin} />
      {parts.head === 0 && <Path d="M29 44 Q30 22 50 22 Q70 22 71 44 Q62 32 50 34 Q38 32 29 44 Z" fill="#2B1D14" />}
      {parts.head === 1 && <Path d="M28 46 Q22 24 40 22 Q50 14 60 22 Q78 24 72 46 Q66 30 50 32 Q34 30 28 46 Z" fill="#3A2416" />}
      {parts.head === 2 && <Path d="M30 40 Q32 26 50 25 Q68 26 70 40 Q60 30 50 31 Q40 30 30 40 Z" fill="#5B4B8A" />}
      {parts.head === 3 && <><Path d="M28 40 Q30 20 50 20 Q70 20 72 40 Z" fill="#C2410C" /><Rect x={50} y={36} width={30} height={6} rx={3} fill="#C2410C" /></>}
      <Circle cx={42} cy={48} r={3} fill="#1F2A44" /><Circle cx={58} cy={48} r={3} fill="#1F2A44" />
      <Path d="M43 58 Q50 64 57 58" stroke="#1F2A44" strokeWidth={2.5} fill="none" strokeLinecap="round" />
    </Svg>
  );
}

// ---------- celebration (stars), 1.2 s, skippable; fade only under reduce motion ----------
export function Celebrate({ pal, stars = 3 }: { pal: Palette; stars?: number }) {
  const reduce = useReducedMotion();
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 12 }} accessibilityLabel={`${stars} of 3 stars`} accessible>
      {[0, 1, 2].map(i => (
        <Animated.View key={i} entering={reduce ? FadeIn.duration(300) : ZoomIn.delay(i * 250).springify()}>
          <Svg width={56} height={56} viewBox="0 0 24 24">
            <Path d="M12 2l3 6.5 7 .8-5.2 4.8 1.4 7L12 17.6 5.8 21.1l1.4-7L2 9.3l7-.8z" fill={i < stars ? pal.accent : '#D9D9D9'} stroke={pal.ink} strokeWidth={1} />
          </Svg>
        </Animated.View>
      ))}
    </View>
  );
}

/** Bounce (correct) or shake (wrong) feedback for an answer option — the option moves, never the Arabic word. */
export function useFeedback() {
  const reduce = useReducedMotion();
  const x = useSharedValue(0), s = useSharedValue(1);
  const style = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }, { scale: s.value }] }));
  const bounce = () => { if (!reduce) s.value = withSequence(withSpring(1.08, { duration: 150 }), withSpring(1, { duration: 200 })); };
  const shake = () => { if (!reduce) x.value = withSequence(withTiming(-8, { duration: 60 }), withTiming(8, { duration: 60 }), withTiming(-6, { duration: 60 }), withTiming(0, { duration: 60 })); };
  return { style, bounce, shake };
}

export const card = (pal: Palette): ViewStyle => ({ backgroundColor: pal.card, borderRadius: 24, padding: 20, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 12, shadowOffset: { width: 0, height: 4 }, elevation: 3 });
export const styles = StyleSheet.create({ row: { flexDirection: 'row', alignItems: 'center', gap: 12 }, wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 } });
