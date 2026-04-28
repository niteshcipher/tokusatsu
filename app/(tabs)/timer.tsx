import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, Dimensions } from 'react-native';
import { useTimer } from '../../hooks/useTimer';
import AppHeader from '../../components/ui/AppHeader'; 
import PageWrapper from '../../components/ui/PageWrpper'; // Import the wrapper
import { Play, Pause, Coffee, Brain, RotateCcw } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

export default function TimerScreen() {
  const { seconds, isActive, isBreak, toggle, startWork, startBreak, formatTime, restart } = useTimer();

  const accentColor = isBreak ? '#22c55e' : '#6366f1'; 

  return (
    <PageWrapper>
      <StatusBar barStyle="light-content" />
      
      <AppHeader />

      <View style={styles.container}>
        <View style={styles.pageHeader}>
          <Text style={styles.title}>NEURAL SYNC</Text>
          <Text style={[styles.subtitle, { color: accentColor }]}>
            STATUS: {isBreak ? 'RECHARGING' : 'DEEP FOCUS'}
          </Text>
        </View>

        {/* Timer Section */}
        <View style={styles.timerSection}>
          <View style={[styles.timerOuter, { borderColor: accentColor + '30' }]}>
            <View style={[styles.timerInner, { borderColor: accentColor }]}>
              <Text style={[styles.timerText, { color: 'white' }]}>{formatTime(seconds)}</Text>
              <Text style={[styles.modeLabel, { color: accentColor }]}>
                {isBreak ? 'BREAK PHASE' : 'WORK PHASE'}
              </Text>
            </View>
          </View>
        </View>

        {/* Bottom Controls Area */}
        <View style={styles.bottomArea}>
          <View style={styles.modeContainer}>
            <TouchableOpacity 
              style={[styles.modeBtn, !isBreak && styles.activeMode]} 
              onPress={startWork}
            >
              <Brain size={20} color={!isBreak ? '#6366f1' : '#475569'} />
              <Text style={[styles.modeBtnText, !isBreak && {color: '#6366f1'}]}>25M WORK</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.modeBtn, isBreak && styles.activeMode]} 
              onPress={startBreak}
            >
              <Coffee size={20} color={isBreak ? '#22c55e' : '#475569'} />
              <Text style={[styles.modeBtnText, isBreak && {color: '#22c55e'}]}>5M BREAK</Text>
            </TouchableOpacity>
          </View>

          {/* CONTROL GROUP: Restart and Play/Pause */}
          <View style={styles.controlsRow}>
            <TouchableOpacity 
              style={styles.secondaryButton} 
              onPress={restart}
              activeOpacity={0.6}
            >
              <RotateCcw size={28} color="#475569" />
            </TouchableOpacity>

            <TouchableOpacity 
              style={[styles.mainButton, { backgroundColor: isActive ? '#ef4444' : accentColor }]} 
              onPress={toggle}
              activeOpacity={0.8}
            >
              {isActive ? <Pause size={32} color="white" /> : <Play size={32} color="white" />}
            </TouchableOpacity>
            
            <View style={styles.spacer} />
          </View>
        </View>
      </View>
    </PageWrapper>
  );
}

const styles = StyleSheet.create({
  // Removed mainWrapper style since PageWrapper handles the background
  container: { 
    flex: 1, 
    paddingHorizontal: width * 0.01, // Adjusted for internal container
    paddingBottom: height * 0.02, 
  },
  pageHeader: { 
    width: '100%',
    marginTop: 20,
    marginBottom: 20,
  },
  title: { 
    color: 'white', 
    fontSize: width * 0.06, 
    fontWeight: '900', 
    letterSpacing: 3,
    textTransform: 'uppercase'
  },
  subtitle: { 
    fontSize: 12, 
    fontFamily: 'SpaceMono', 
    marginTop: 4
  },
  timerSection: {
    flex: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timerOuter: {
    width: width * 0.75,
    height: width * 0.75,
    borderRadius: (width * 0.75) / 2,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderStyle: 'dashed',
  },
  timerInner: {
    width: width * 0.65,
    height: width * 0.65,
    borderRadius: (width * 0.65) / 2,
    borderWidth: 4,
    backgroundColor: 'rgba(15, 23, 42, 0.9)', // Added slight transparency
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#6366f1',
    shadowOpacity: 0.3,
    shadowRadius: 15,
    elevation: 10,
  },
  timerText: { 
    fontSize: width * 0.14, 
    fontWeight: 'bold', 
    fontFamily: 'SpaceMono' 
  },
  modeLabel: { 
    fontSize: 10, 
    letterSpacing: 2, 
    fontWeight: 'bold', 
    marginTop: 10 
  },
  bottomArea: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  modeContainer: { 
    flexDirection: 'row', 
    gap: 15, 
    marginBottom: 30,
  },
  modeBtn: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 8, 
    paddingVertical: 12, 
    paddingHorizontal: 20, 
    borderRadius: 20, 
    backgroundColor: 'rgba(17, 24, 39, 0.8)', // Semi-transparent
    borderWidth: 1,
    borderColor: '#1e293b'
  },
  activeMode: { 
    borderColor: '#334155', 
    backgroundColor: 'rgba(30, 41, 59, 0.9)' 
  },
  modeBtnText: { 
    color: '#475569', 
    fontSize: 12, 
    fontWeight: 'bold' 
  },
  controlsRow: { 
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    gap: 30,
  },
  mainButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 8,
  },
  secondaryButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(17, 24, 39, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1e293b',
  },
  spacer: {
    width: 50,
    opacity: 0,
  }
});