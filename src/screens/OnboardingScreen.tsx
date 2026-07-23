import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, Dimensions, FlatList, Animated, TouchableOpacity } from 'react-native';
import Svg, { Circle, Rect, Path, Line } from 'react-native-svg';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useAppTheme } from '../context/ThemeContext';
import { AppTheme } from '../styles/theme';

const { width } = Dimensions.get('window');

interface Slide {
  id: string;
  title: string;
  description: string;
  illustration: () => React.ReactNode;
}

export const OnboardingScreen: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollX = useRef(new Animated.Value(0)).current;
  const slidesRef = useRef<FlatList>(null);
  const { appTheme, isDark } = useAppTheme();
  const styles = React.useMemo(() => getStyles(appTheme, isDark), [appTheme, isDark]);

  // Inline SVG clay illustrations
  const illustrations = {
    vault: () => (
      <Svg height="150" width="150" viewBox="0 0 100 100">
        {/* Soft Clay Safe Outer Body */}
        <Rect x="10" y="10" width="80" height="80" rx="18" fill="#a5b4fc" stroke="#6366f1" strokeWidth="4" />
        {/* Dark Bevel shadow inside safe door */}
        <Rect x="20" y="20" width="60" height="60" rx="10" fill="#312e81" />
        {/* Bouncing Gold Dial */}
        <Circle cx="50" cy="50" r="18" fill="#ffd700" stroke="#f59e0b" strokeWidth="3" />
        <Circle cx="50" cy="50" r="6" fill="#ffffff" />
        {/* Dial notches */}
        <Line x1="50" y1="35" x2="50" y2="40" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
        <Line x1="50" y1="60" x2="50" y2="65" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
        <Line x1="35" y1="50" x2="40" y2="50" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
        <Line x1="60" y1="50" x2="65" y2="50" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
      </Svg>
    ),
    roles: () => (
      <Svg height="150" width="150" viewBox="0 0 100 100">
        {/* Thief Clay character */}
        <Circle cx="30" cy="35" r="16" fill="#fca5a5" stroke="#ef4444" strokeWidth="3" />
        <Rect x="18" y="32" width="24" height="6" rx="2" fill="#1e1b4b" /> {/* Mask */}
        <Circle cx="26" cy="35" r="1.5" fill="#ffffff" />
        <Circle cx="34" cy="35" r="1.5" fill="#ffffff" />
        
        {/* Detective Clay character */}
        <Circle cx="70" cy="35" r="16" fill="#7dd3fc" stroke="#0ea5e9" strokeWidth="3" />
        {/* Detective Hat */}
        <Path d="M52 28 C 55 18, 85 18, 88 28 Z" fill="#0369a1" />
        <Rect x="50" y="26" width="40" height="4" rx="2" fill="#0c4a6e" />
        <Circle cx="64" cy="38" r="2" fill="#1e293b" />
        <Circle cx="74" cy="38" r="2" fill="#1e293b" />
        
        {/* Speech Bubble */}
        <Path d="M30 65 L35 75 L45 70 C55 75, 75 75, 80 65 C85 55, 65 50, 45 52 C30 55, 25 60, 30 65 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        <Circle cx="45" cy="62" r="2" fill="#94a3b8" />
        <Circle cx="55" cy="62" r="2" fill="#94a3b8" />
        <Circle cx="65" cy="62" r="2" fill="#94a3b8" />
      </Svg>
    ),
    briefing: () => (
      <Svg height="150" width="150" viewBox="0 0 100 100">
        {/* Clue Document */}
        <Rect x="20" y="10" width="60" height="75" rx="8" fill="#fff" stroke="#94a3b8" strokeWidth="3" />
        <Line x1="30" y1="25" x2="70" y2="25" stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />
        <Line x1="30" y1="38" x2="70" y2="38" stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />
        <Line x1="30" y1="51" x2="60" y2="51" stroke="#cbd5e1" strokeWidth="3.5" strokeLinecap="round" />
        
        {/* Clay Magnifying Glass */}
        <Circle cx="65" cy="65" r="16" fill="rgba(14, 165, 233, 0.15)" stroke="#0ea5e9" strokeWidth="4" />
        <Line x1="77" y1="77" x2="90" y2="90" stroke="#0369a1" strokeWidth="5.5" strokeLinecap="round" />
      </Svg>
    ),
    secretAction: () => (
      <Svg height="150" width="150" viewBox="0 0 100 100">
        {/* Timer Clock */}
        <Circle cx="50" cy="50" r="35" fill="#faf5ff" stroke="#a855f7" strokeWidth="4.5" />
        {/* Clock Hands */}
        <Line x1="50" y1="50" x2="50" y2="28" stroke="#7e22ce" strokeWidth="4" strokeLinecap="round" />
        <Line x1="50" y1="50" x2="68" y2="58" stroke="#a855f7" strokeWidth="3" strokeLinecap="round" />
        {/* Ring nodes */}
        <Circle cx="50" cy="15" r="4" fill="#a855f7" />
        <Circle cx="85" cy="50" r="4" fill="#a855f7" />
        <Circle cx="50" cy="85" r="4" fill="#a855f7" />
        <Circle cx="15" cy="50" r="4" fill="#a855f7" />
      </Svg>
    ),
    verdict: () => (
      <Svg height="150" width="150" viewBox="0 0 100 100">
        {/* Clay Trophy */}
        <Path d="M25 25 L75 25 L70 60 C65 72, 35 72, 30 60 Z" fill="#ffd700" stroke="#f59e0b" strokeWidth="3.5" />
        <Path d="M50 67 L50 82 M35 82 L65 82" stroke="#f59e0b" strokeWidth="4.5" strokeLinecap="round" />
        {/* Side Handles */}
        <Path d="M26 30 C 15 30, 15 45, 27 48" fill="none" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
        <Path d="M74 30 C 85 30, 85 45, 73 48" fill="none" stroke="#f59e0b" strokeWidth="3.5" strokeLinecap="round" />
        {/* Bouncing sparkles */}
        <Circle cx="50" cy="42" r="3" fill="#ffffff" />
        <Path d="M15 15 L22 18 M85 15 L78 18" stroke="#ffd700" strokeWidth="2.5" strokeLinecap="round" />
      </Svg>
    ),
  };

  const slides: Slide[] = [
    {
      id: '1',
      title: 'THE FIVE MILLION HEIST',
      description: 'A massive stash of confidential bonds has vanished from the high-security safe. One player in this room is the Thief. The rest are hot-seat investigators working together.',
      illustration: illustrations.vault,
    },
    {
      id: '2',
      title: 'MEET THE CLAY SUSPECTS',
      description: 'THIEF: Tries to steal & build an alibi.\nDETECTIVE: Collects evidence & questions suspects.\nWITNESS: Knows clues but must direct secretly.\nINNOCENT: Must spot contradictions.',
      illustration: illustrations.roles,
    },
    {
      id: '3',
      title: 'DEBATE THE CASE BRIEFINGS',
      description: 'Read the dynamic clues (safe logs, footprints, letters). Each round, suspects must explain why the evidence does or does not implicate them.',
      illustration: illustrations.briefing,
    },
    {
      id: '4',
      title: 'CLASSIFIED MOVES & WAITING TIMERS',
      description: 'The Thief takes a secret sabotage action. Meanwhile, Innocents complete a random screen-handling task to keep their roles secure.',
      illustration: illustrations.secretAction,
    },
    {
      id: '5',
      title: 'COURTROOM ACCUSATIONS',
      description: 'Accuse suspects in the secure voting box. If you catch the Thief, investigators win! If not, the Thief escapes with the loot. Ready to solve the case?',
      illustration: illustrations.verdict,
    },
  ];

  const updateCurrentIndex = (e: any) => {
    const contentOffsetX = e.nativeEvent.contentOffset.x;
    const index = Math.round(contentOffsetX / width);
    setCurrentIndex(index);
  };

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      slidesRef.current?.scrollToIndex({ index: currentIndex + 1 });
    } else {
      onFinish();
    }
  };

  return (
    <ScreenWrapper role="LOBBY" style={styles.container}>
      {/* Skip Button — absolutely positioned top-right */}
      <TouchableOpacity style={styles.skipButton} onPress={onFinish} activeOpacity={0.7}>
        <Text style={styles.skipText}>Skip ✕</Text>
      </TouchableOpacity>

      {/* Slide Carousels — full screen width */}
      <FlatList
        ref={slidesRef}
        data={slides}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        pagingEnabled
        bounces={false}
        onMomentumScrollEnd={updateCurrentIndex}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
          useNativeDriver: false,
        })}
        renderItem={({ item }) => (
          <View style={styles.slideWidth}>
            <View style={styles.illustrationContainer}>
              {item.illustration()}
            </View>
            <Card role="LOBBY" style={styles.slideCard}>
              <Text style={styles.slideTitle}>{item.title}</Text>
              <Text style={styles.slideDesc}>{item.description}</Text>
            </Card>
          </View>
        )}
      />

      {/* Footer Controls */}
      <View style={styles.footer}>
        {/* Indicator dots */}
        <View style={styles.indicatorContainer}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                currentIndex === index && styles.dotActive,
              ]}
            />
          ))}
        </View>

        {/* Action Button */}
        <Button
          title={currentIndex === slides.length - 1 ? '🚀 GET STARTED' : 'CONTINUE →'}
          variant="accent"
          onPress={handleNext}
          style={styles.actionButton}
        />
      </View>
    </ScreenWrapper>
  );
};

const getStyles = (theme: AppTheme, isDark: boolean) => {
  const roleColors = theme.colors.roles.LOBBY;
  return StyleSheet.create({
    container: {
      paddingTop: 0,
    },
    // ✅ Fixed: absolute positioned top-right skip button
    skipButton: {
      position: 'absolute',
      top: 16,
      right: 16,
      zIndex: 100,
      backgroundColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
      paddingHorizontal: 14,
      paddingVertical: 7,
      borderRadius: 20,
    },
    skipText: {
      fontSize: 13,
      fontWeight: '800',
      color: isDark ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.5)',
      letterSpacing: 0.3,
    },
    // ✅ Fixed: full screen width for proper paging
    slideWidth: {
      width: width,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: theme.spacing.md,
    },
    illustrationContainer: {
      height: 180,
      justifyContent: 'center',
      alignItems: 'center',
      marginVertical: theme.spacing.md,
    },
    slideCard: {
      width: '100%',
      minHeight: 220,
      alignItems: 'center',
      justifyContent: 'center',
    },
    slideTitle: {
      fontSize: 20,
      fontWeight: '900',
      color: roleColors.text,
      letterSpacing: 2,
      textAlign: 'center',
      marginBottom: theme.spacing.md,
    },
    slideDesc: {
      fontSize: 14,
      lineHeight: 22,
      fontWeight: '600',
      color: theme.colors.textSecondary,
      textAlign: 'center',
      paddingHorizontal: theme.spacing.xs,
    },
    footer: {
      marginTop: 'auto',
      alignItems: 'center',
    },
    indicatorContainer: {
      flexDirection: 'row',
      height: 12,
      justifyContent: 'center',
      marginVertical: theme.spacing.md,
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: isDark ? '#334155' : '#cbd5e1',
      marginHorizontal: 4,
    },
    dotActive: {
      width: 20,
      backgroundColor: theme.colors.accentCyan,
    },
    actionButton: {
      width: '100%',
      height: 56,
    },
  });
};
