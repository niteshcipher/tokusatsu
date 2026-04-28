import React from 'react';
import { 
  View, 
  StyleSheet, 
  StatusBar, 
  ImageBackground, 
  Dimensions 
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useStore } from '../../store/useStore';

export default function PageWrapper({ children }: { children: React.ReactNode }) {
  // Get the background image from your Zustand store
  const backgroundImage = useStore((state) => state.backgroundImage);
  const insets = useSafeAreaInsets();

  const renderContent = () => (
    <View 
      style={[
        styles.mainContent, 
        { 
          paddingTop: insets.top, 
          
        }
      ]}
    >
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <View style={styles.container}>
        {children}
      </View>
    </View>
  );

  // If there is no image selected, fall back to the solid deep black background
  if (!backgroundImage) {
    return (
      <View style={styles.fallbackBackground}>
        {renderContent()}
      </View>
    );
  }

  // If an image exists, render it with an overlay
  return (
    <ImageBackground 
      source={{ uri: backgroundImage }} 
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      {/* This overlay ensures readability. 
          The 'rgba(3, 7, 18, 0.8)' color matches your #030712 theme but at 80% opacity. 
      */}
      <View style={styles.overlay}>
        {renderContent()}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  fallbackBackground: {
    flex: 1,
    backgroundColor: '#030712',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(3, 7, 18, 0.73)', // Adjust to 0.7 if you want more image visibility
  },
  mainContent: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: '5%',
    width: '100%',
  },
});