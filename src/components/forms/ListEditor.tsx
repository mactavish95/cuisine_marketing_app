import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface ListEditorProps {
  items: string[];
  onAdd: (item: string) => void;
  onRemove: (index: number) => void;
  placeholder: string;
  icon?: string;
}

export default function ListEditor({
  items,
  onAdd,
  onRemove,
  placeholder,
  icon = 'check-circle-outline',
}: ListEditorProps) {
  const [input, setInput] = useState('');

  const addCurrent = () => {
    const trimmed = input.trim();
    if (!trimmed) {
      return;
    }
    onAdd(trimmed);
    setInput('');
  };

  return (
    <View style={styles.wrap}>
      {items.map((item, index) => (
        <View key={`${item}-${index}`} style={styles.itemRow}>
          <MaterialCommunityIcons name={icon as any} size={14} color="#FF9800" />
          <Text style={styles.itemText}>{item}</Text>
          <TouchableOpacity onPress={() => onRemove(index)}>
            <MaterialCommunityIcons name="close" size={14} color="#666" />
          </TouchableOpacity>
        </View>
      ))}

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder={placeholder}
          placeholderTextColor="#555"
          onSubmitEditing={addCurrent}
          returnKeyType="done"
        />
        <TouchableOpacity style={styles.addBtn} onPress={addCurrent}>
          <MaterialCommunityIcons name="plus" size={18} color="#FFFFFF" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: '#12122A',
    borderRadius: 10,
    padding: 10,
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#1E1E35',
    borderRadius: 6,
    padding: 8,
    marginBottom: 6,
  },
  itemText: {
    color: '#CCCCCC',
    fontSize: 12,
    flex: 1,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: '#1E1E35',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#2D2D44',
    color: '#FFFFFF',
    fontSize: 14,
    padding: 10,
  },
  addBtn: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: '#E8472A',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
