import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { LanguageProvider } from './context/LanguageContext';
import BottomTabs from './navigation/BottomTabs';

const App = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <LanguageProvider>
        <StatusBar style="light" />
        <BottomTabs />
      </LanguageProvider>
    </GestureHandlerRootView>
  );
};

export default App;

