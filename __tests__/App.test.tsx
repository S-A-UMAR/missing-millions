/**
 * @format
 */

// Mock native modules
jest.mock('@react-navigation/native', () => ({
  NavigationContainer: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  useNavigation: jest.fn(),
  useRoute: jest.fn(),
}));

jest.mock('@react-navigation/stack', () => ({
  createStackNavigator: () => ({
    Navigator: ({ children }: { children: React.ReactNode }) => <>{children}</>,
    Screen: () => null,
  }),
}));

jest.mock('react-native-gesture-handler', () => ({
  GestureHandlerRootView: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

jest.mock('../src/services/mmkv', () => ({
  storage: {
    getString: jest.fn(),
    set: jest.fn(),
    getBoolean: jest.fn(),
  },
  mmkvKeys: {},
}));

jest.mock('../src/services/db', () => ({
  initDB: jest.fn(),
  saveGameStat: jest.fn(),
  getStoryTemplates: jest.fn(),
}));

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';

test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});
