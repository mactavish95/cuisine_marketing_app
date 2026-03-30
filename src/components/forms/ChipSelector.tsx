import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export interface ChipSelectorItem {
  id: string;
  label: string;
  icon?: string;
  color?: string;
}

interface ChipSelectorProps {
  items: ChipSelectorItem[];
  selected: string | string[];
  onSelect: (id: string | string[]) => void;
  multiSelect?: boolean;
}

export default function ChipSelector({
  items,
  selected,
  onSelect,
  multiSelect = false,
}: ChipSelectorProps) {
  const selectedArray = Array.isArray(selected) ? selected : [selected];

  const handlePress = (id: string) => {
    if (!multiSelect) {
      onSelect(id);
      return;
    }
    const next = selectedArray.includes(id)
      ? selectedArray.filter(v => v !== id)
      : [...selectedArray, id];
    onSelect(next);
  };

  return (
    <View style={styles.grid}>
      {items.map(item => {
        const isActive = selectedArray.includes(item.id);
        const color = item.color ?? '#E8472A';
        return (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.chip,
              isActive && { borderColor: color, backgroundColor: `${color}22` },
            ]}
            onPress={() => handlePress(item.id)}
          >
            {item.icon ? (
              <MaterialCommunityIcons
                name={item.icon as any}
                size={14}
                color={isActive ? color : '#9E9E9E'}
              />
            ) : null}
            <Text style={[styles.chipText, isActive && { color }]}>{item.label}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#12122A',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2D2D44',
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  chipText: {
    color: '#9E9E9E',
    fontSize: 12,
    fontWeight: '600',
  },
});
