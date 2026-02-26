import React from 'react';
import {View, Text, Pressable, StyleSheet} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useDogTheme} from '../../theme/useDogTheme';

export interface DomainMenuItem {
  key: string;
  label: string;
  icon: string;
}

interface DomainBottomMenuProps {
  items: DomainMenuItem[];
  activeKey: string;
  onPress?: (key: string) => void;
}

export function DomainBottomMenu({items, activeKey, onPress}: DomainBottomMenuProps) {
  const theme = useDogTheme();

  return (
    <View style={styles.wrap}>
      {items.map(item => {
        const active = item.key === activeKey;
        const color = active ? theme.colors.primaryGreen : '#94A3B8';

        return (
          <Pressable key={item.key} onPress={() => onPress?.(item.key)} style={styles.item}>
            <MaterialCommunityIcons name={item.icon} size={22} color={color} />
            <Text style={[styles.label, {color}]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 10,
    paddingTop: 10,
    paddingBottom: 14,
    justifyContent: 'space-between'
  },
  item: {
    flex: 1,
    alignItems: 'center',
    gap: 4
  },
  label: {
    fontSize: 12,
    fontFamily: 'Poppins-Medium'
  }
});
