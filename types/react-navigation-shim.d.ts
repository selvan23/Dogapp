declare module '@react-navigation/native' {
  import type React from 'react';
  export const NavigationContainer: React.ComponentType<{children?: React.ReactNode}>;
}

declare module '@react-navigation/native-stack' {
  import type React from 'react';
  export function createNativeStackNavigator<T extends object = object>(): {
    Navigator: React.ComponentType<{children?: React.ReactNode; screenOptions?: object}>;
    Screen: React.ComponentType<{name: keyof T | string; component: React.ComponentType<any>}>
  };
}

declare module '@react-navigation/bottom-tabs' {
  import type React from 'react';
  export function createBottomTabNavigator(): {
    Navigator: React.ComponentType<{children?: React.ReactNode; tabBar?: (props: any) => React.ReactNode; screenOptions?: object}>;
    Screen: React.ComponentType<{name: string; component: React.ComponentType<any>; options?: object}>;
  };
}
