import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Pressable, Animated } from 'react-native';
import { useGameStore } from '../store/useGameStore';
import { ScreenWrapper } from '../components/ScreenWrapper';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { useAppTheme } from '../context/ThemeContext';
import { MAPS } from '../constants/maps';

interface MapSelectionScreenProps {
  onSelectMap: () => void;
  onBack: () => void;
}

export const MapSelectionScreen: React.FC<MapSelectionScreenProps> = ({ onSelectMap, onBack }) => {
  const { gameSettings, updateSettings } = useGameStore();
  const { appTheme } = useAppTheme();
  const roleColors = appTheme.colors.roles.LOBBY;
  const [selectedMapId, setSelectedMapId] = useState(gameSettings.selectedMap || MAPS[0].id);

  const handleSelectMap = (mapId: string) => {
    setSelectedMapId(mapId);
    updateSettings({ selectedMap: mapId });
  };

  const selectedMap = MAPS.find((m) => m.id === selectedMapId);

  return (
    <ScreenWrapper role="LOBBY" style={styles.container}>
      <View style={styles.header}>
        <Pressable
          onPress={onBack}
          style={[
            styles.backButton,
            {
              backgroundColor: roleColors.surface,
              borderColor: roleColors.highlight,
              borderBottomColor: roleColors.bevel,
              borderRightColor: roleColors.bevel,
            },
          ]}
        >
          <Text style={[styles.backIcon, { color: roleColors.text }]}>←</Text>
        </Pressable>
        <View style={styles.headerTitleBlock}>
          <Text style={[styles.logo, { color: roleColors.text }]}>SELECT HEIST LOCATION</Text>
          <Text style={[styles.subtitle, { color: roleColors.textMuted }]}>
            Each location has unique clues and atmosphere
          </Text>
        </View>
      </View>

      <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.scrollContent}>
        <View style={styles.mapGrid}>
          {MAPS.map((map) => (
            <Pressable
              key={map.id}
              onPress={() => handleSelectMap(map.id)}
              style={[
                styles.mapCard,
                {
                  backgroundColor:
                    selectedMapId === map.id ? roleColors.highlight : roleColors.surface,
                  borderColor:
                    selectedMapId === map.id ? roleColors.primary : roleColors.divider,
                  borderWidth: selectedMapId === map.id ? 3 : 1,
                },
              ]}
            >
              <Text style={[styles.mapEmoji, { fontSize: 32 }]}>{map.emoji}</Text>
              <Text style={[styles.mapName, { color: roleColors.text }]}>{map.name}</Text>
              <Text style={[styles.mapDesc, { color: roleColors.textSecondary }]}>
                {map.description.substring(0, 40)}...
              </Text>
              {selectedMapId === map.id && (
                <View
                  style={[
                    styles.checkmark,
                    { backgroundColor: roleColors.primary },
                  ]}
                >
                  <Text style={{ color: roleColors.surface, fontSize: 16, fontWeight: 'bold' }}>✓</Text>
                </View>
              )}
            </Pressable>
          ))}
        </View>

        {selectedMap && (
          <Card role="LOBBY" style={styles.detailCard}>
            <Text style={[styles.detailTitle, { color: roleColors.text }]}>
              {selectedMap.emoji} {selectedMap.name}
            </Text>
            <Text style={[styles.detailDesc, { color: roleColors.textSecondary }]}>
              {selectedMap.description}
            </Text>
            <Text style={[styles.locationsLabel, { color: roleColors.text, marginTop: 12 }]}>
              📍 Locations:
            </Text>
            <View style={styles.locationsList}>
              {selectedMap.locations.map((loc, idx) => (
                <Text key={idx} style={[styles.locationItem, { color: roleColors.textMuted }]}>
                  • {loc}
                </Text>
              ))}
            </View>
          </Card>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <Button
          title="CONFIRM LOCATION"
          variant="accent"
          onPress={onSelectMap}
          style={styles.confirmBtn}
        />
      </View>
    </ScreenWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
    gap: 12,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 2,
  },
  backIcon: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerTitleBlock: {
    flex: 1,
  },
  logo: {
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  subtitle: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  mapGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 16,
  },
  mapCard: {
    width: '48%',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 140,
  },
  mapEmoji: {
    marginBottom: 8,
  },
  mapName: {
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 4,
  },
  mapDesc: {
    fontSize: 9,
    textAlign: 'center',
    lineHeight: 12,
  },
  checkmark: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailCard: {
    marginBottom: 16,
  },
  detailTitle: {
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 8,
  },
  detailDesc: {
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 12,
  },
  locationsLabel: {
    fontSize: 12,
    fontWeight: '700',
  },
  locationsList: {
    marginTop: 6,
  },
  locationItem: {
    fontSize: 11,
    lineHeight: 16,
  },
  footer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  confirmBtn: {
    height: 50,
  },
});
