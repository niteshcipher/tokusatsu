import React, { useMemo } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView, 
  StatusBar, 
  Dimensions 
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useStore } from '../../store/useStore';
import AppHeader from '../../components/ui/AppHeader';
import PageWrapper from '../../components/ui/PageWrpper'; // Import Wrapper
import { CheckCircle2, Flame, BarChart3, AlertTriangle } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function TrackerScreen() {
  const { tasks, goals } = useStore();

  // Helper for today's date
  const today = useMemo(() => new Date().toISOString().split('T')[0], []);

  // 1. Calculate Statistics
  const stats = useMemo(() => {
    const completedTasks = tasks.filter(t => t.completed).length;
    const completedGoals = goals.filter(g => g.completed).length;
    
    // Missed Ops: Tasks from days BEFORE today that are still not completed
    const missedOps = tasks.filter(t => t.createdAt < today && !t.completed).length;
    
    // Efficiency: (Completed / Total) * 100
    const efficiency = tasks.length > 0 
      ? Math.round((completedTasks / tasks.length) * 100) 
      : 0;

    return { completedTasks, completedGoals, missedOps, efficiency };
  }, [tasks, goals, today]);

  // 2. Calendar Marking Logic
  const markedDates = useMemo(() => {
    const marks: any = {};
    
    // Mark today specifically
    marks[today] = { 
      selected: true, 
      selectedColor: '#6366f1', 
      dotColor: '#ffffff', 
      marked: true 
    };

    // Mark days where tasks were completed with a dot
    tasks.forEach(task => {
      if (task.completed && task.createdAt !== today) {
        marks[task.createdAt] = { 
          ...marks[task.createdAt], 
          marked: true, 
          dotColor: '#6366f1' 
        };
      }
    });

    return marks;
  }, [tasks, today]);

  return (
    <PageWrapper>
      <AppHeader />
      <StatusBar barStyle="light-content" />

      <ScrollView 
        style={styles.container} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>DATA ARCHIVE</Text>
          <Text style={styles.subtitle}>TEMPORAL CONSISTENCY // STATUS: ONLINE</Text>
        </View>

        {/* Themed Calendar Card with semi-transparency */}
        <View style={styles.calendarContainer}>
          <Calendar
            theme={{
              backgroundColor: 'transparent',
              calendarBackground: 'transparent',
              textSectionTitleColor: '#6366f1',
              selectedDayBackgroundColor: '#6366f1',
              selectedDayTextColor: '#ffffff',
              todayTextColor: '#fb923c',
              dayTextColor: '#f8fafc',
              textDisabledColor: '#334155',
              dotColor: '#6366f1',
              monthTextColor: '#f8fafc',
              indicatorColor: '#6366f1',
              textDayFontFamily: 'SpaceMono',
              textMonthFontFamily: 'SpaceMono',
              textDayHeaderFontFamily: 'SpaceMono',
              arrowColor: '#6366f1',
              textMonthFontWeight: 'bold',
            }}
            markedDates={markedDates}
          />
        </View>

        {/* Primary Metrics Grid */}
        <View style={styles.statsContainer}>
          <View style={[styles.statBox, { borderLeftColor: '#f59e0b' }]}>
            <View style={styles.statHeader}>
              <Flame color="#f59e0b" size={16} />
              <Text style={styles.statLabel}>OPS DONE</Text>
            </View>
            <Text style={styles.statNumber}>{stats.completedTasks}</Text>
          </View>

          <View style={[styles.statBox, { borderLeftColor: '#22c55e' }]}>
            <View style={styles.statHeader}>
              <CheckCircle2 color="#22c55e" size={16} />
              <Text style={styles.statLabel}>GOALS MET</Text>
            </View>
            <Text style={styles.statNumber}>{stats.completedGoals}</Text>
          </View>
        </View>

        {/* Secondary Metrics Grid */}
        <View style={styles.statsContainer}>
          <View style={[styles.statBox, { borderLeftColor: '#ef4444' }]}>
            <View style={styles.statHeader}>
              <AlertTriangle color="#ef4444" size={16} />
              <Text style={styles.statLabel}>MISSED OPS</Text>
            </View>
            <Text style={[styles.statNumber, { color: '#ef4444' }]}>{stats.missedOps}</Text>
          </View>

          <View style={[styles.statBox, { borderLeftColor: '#6366f1' }]}>
            <View style={styles.statHeader}>
              <BarChart3 color="#6366f1" size={16} />
              <Text style={styles.statLabel}>EFFICIENCY</Text>
            </View>
            <Text style={styles.statNumber}>{stats.efficiency}%</Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>TOTAL RECORDED LOGS: {tasks.length}</Text>
        </View>
      </ScrollView>
    </PageWrapper>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
  },
  scrollContent: {
    paddingTop: 10,
    paddingBottom: 120, 
  },
  header: { 
    marginBottom: 20, 
    paddingLeft: 5 
  },
  title: { 
    color: '#f8fafc', 
    fontSize: width > 400 ? 26 : 22,
    fontWeight: '900', 
    letterSpacing: 2,
    textTransform: 'uppercase'
  },
  subtitle: { 
    color: '#6366f1', 
    fontSize: 10, 
    fontFamily: 'SpaceMono', 
    marginTop: 4,
    letterSpacing: 1 
  },
  calendarContainer: {
    backgroundColor: 'rgba(15, 23, 42, 0.7)', // Semi-transparent overlay
    borderRadius: 16,
    padding: 10,
    borderWidth: 1,
    borderColor: '#1e293b',
    marginBottom: 25,
    overflow: 'hidden',
  },
  statsContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    gap: 12, 
    marginBottom: 12 
  },
  statBox: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.8)', // Semi-transparent overlay
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1e293b',
    borderLeftWidth: 4,
  },
  statHeader: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 6, 
    marginBottom: 8 
  },
  statNumber: { 
    fontSize: width > 400 ? 28 : 24, 
    fontWeight: 'bold', 
    color: '#f8fafc', 
    fontFamily: 'SpaceMono' 
  },
  statLabel: { 
    fontSize: 9, 
    color: '#64748b', 
    fontWeight: 'bold', 
    letterSpacing: 1 
  },
  footer: {
    marginTop: 20,
    alignItems: 'center',
    opacity: 0.5
  },
  footerText: {
    color: '#64748b',
    fontFamily: 'SpaceMono',
    fontSize: 10,
    letterSpacing: 1
  }
});