import React from 'react';
import {View, Text, Pressable, StyleSheet} from 'react-native';
interface TabItem {
  key: string;
  label: string;
}

interface DogBottomTabBarProps {
  tabs: TabItem[];
  activeKey: string;
  onTabPress: (key: string) => void;
}

export function DogBottomTabBar({tabs, activeKey, onTabPress}: DogBottomTabBarProps) {
  return (
    <View style={styles.wrap}>
      {tabs.map(tab => {
        const isFocused = tab.key === activeKey;
        return (
          <Pressable key={tab.key} onPress={() => onTabPress(tab.key)} style={styles.item}>
            <Text style={[styles.label, isFocused ? styles.labelFocused : undefined]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 12,
    paddingVertical: 10
  },
  item: {flex: 1, alignItems: 'center'},
  label: {fontFamily: 'Poppins-Medium', color: '#94A3B8', fontSize: 12},
  labelFocused: {color: '#19E61E', fontFamily: 'Poppins-Bold'}
});
