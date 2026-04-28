import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  TextInput, 
  TouchableOpacity, 
  StatusBar,
  Dimensions,
  Alert
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useStore } from '../../store/useStore';
import AppHeader from '../../components/ui/AppHeader'; 
import PageWrapper from '../../components/ui/PageWrpper';
import { Target, Trash2, CheckCircle, ShieldAlert, Image as ImageIcon, RotateCcw } from 'lucide-react-native';

const { width } = Dimensions.get('window');

export default function GoalsScreen() {
  const [goalInput, setGoalInput] = useState('');
  const { goals, addGoal, toggleGoal, deleteGoal, setBackgroundImage, backgroundImage } = useStore();

  const handleAddGoal = () => {
    if (goalInput.trim()) {
      addGoal(goalInput);
      setGoalInput('');
    }
  };

  const pickImage = async () => {
    // Request permissions
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('PERMISSION REQUIRED', 'SYSTEM REQUIRES ACCESS TO IMAGE ARCHIVES.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [9, 16],
      quality: 1,
    });

    if (!result.canceled) {
      setBackgroundImage(result.assets[0].uri);
    }
  };
  

  return (
    
    <PageWrapper>
      <AppHeader />
      <StatusBar barStyle="light-content" />
      
      
      <View style={styles.container}>
        {/* Theme Customization Section */}
        <View style={styles.themeSection}>
          <Text style={styles.sectionLabel}>SYSTEM CUSTOMIZATION</Text>
          <View style={styles.themeButtons}>
            <TouchableOpacity style={styles.themeBtn} onPress={pickImage}>
              <ImageIcon size={16} color="#6366f1" />
              <Text style={styles.themeBtnText}>UPLOAD WALLPAPER</Text>
            </TouchableOpacity>
            
            {backgroundImage && (
              <TouchableOpacity 
                style={[styles.themeBtn, styles.resetBtn]} 
                onPress={() => setBackgroundImage(null)}
              >
                <RotateCcw size={16} color="#ef4444" />
                <Text style={[styles.themeBtnText, { color: '#ef4444' }]}>RESET</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        <View style={styles.headerContainer}>
          <Text style={styles.title}>STRATEGIC OBJECTIVES</Text>
          <Text style={styles.subtitle}>LONG TERM DIRECTIVES // CORE PROTOCOL</Text>
        </View>

        {/* Input Terminal */}
        <View style={styles.inputSection}>
          <TextInput
            style={styles.input}
            placeholder="ENCRYPT NEW OBJECTIVE..."
            placeholderTextColor="#4b5563"
            value={goalInput}
            onChangeText={setGoalInput}
            autoCorrect={false}
          />
          <TouchableOpacity style={styles.addButton} onPress={handleAddGoal}>
            <Text style={styles.addButtonText}>INITIALIZE</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={goals}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={[styles.goalCard, item.completed && styles.completedCard]}>
              <View style={styles.goalInfo}>
                <View style={[styles.iconBox, { borderColor: item.completed ? '#475569' : '#6366f1' }]}>
                  <Target size={18} color={item.completed ? "#475569" : "#6366f1"} />
                </View>
                <View style={styles.textStack}>
                  <Text style={[styles.goalText, item.completed && styles.completedText]}>
                    {item.text}
                  </Text>
                  <Text style={styles.typeText}>{item.completed ? 'OBJECTIVE SECURED' : 'IN PROGRESS'}</Text>
                </View>
              </View>

              <View style={styles.actions}>
                <TouchableOpacity onPress={() => toggleGoal(item.id)} style={styles.actionCircle}>
                  <CheckCircle size={22} color={item.completed ? "#22c55e" : "#334155"} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => deleteGoal(item.id)} style={[styles.actionCircle, { marginLeft: 12 }]}>
                  <Trash2 size={20} color="#ef4444" />
                </TouchableOpacity>
              </View>
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <ShieldAlert color="#1e293b" size={48} />
              <Text style={styles.emptyText}>NO ACTIVE DIRECTIVES FOUND</Text>
            </View>
          }
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </PageWrapper>
  );
}

const styles = StyleSheet.create({
  // Removed mainWrapper background so PageWrapper image shows through
  container: { 
    flex: 1, 
  },
  themeSection: {
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    padding: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#1e293b',
    marginBottom: 20,
    marginTop: 10
  },
  sectionLabel: {
    color: '#64748b',
    fontSize: 9,
    fontFamily: 'SpaceMono',
    letterSpacing: 2,
    marginBottom: 10
  },
  themeButtons: {
    flexDirection: 'row',
    gap: 10
  },
  themeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#030712',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#1e293b'
  },
  resetBtn: {
    borderColor: 'rgba(239, 68, 68, 0.3)'
  },
  themeBtnText: {
    color: '#f8fafc',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1
  },
  headerContainer: { 
    marginBottom: 25 
  },
  title: { 
    color: '#f8fafc', 
    fontSize: width > 400 ? 24 : 20, 
    fontWeight: '900', 
    letterSpacing: 2,
    textTransform: 'uppercase'
  },
  subtitle: { 
    color: '#6366f1', 
    fontSize: 10, 
    fontFamily: 'SpaceMono', 
    marginTop: 4 
  },
  inputSection: { 
    flexDirection: 'row', 
    marginBottom: 25, 
    backgroundColor: 'rgba(15, 23, 42, 0.8)', 
    borderRadius: 12, 
    padding: 8,
    borderWidth: 1,
    borderColor: '#1e293b',
    alignItems: 'center'
  },
  input: {
    flex: 1,
    color: 'white',
    paddingHorizontal: 12,
    fontSize: 14,
    fontFamily: 'SpaceMono',
    height: 40
  },
  addButton: {
    backgroundColor: '#6366f1',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
    justifyContent: 'center',
  },
  addButtonText: { 
    color: 'white', 
    fontWeight: 'bold', 
    fontSize: 10, 
    letterSpacing: 1 
  },
  goalCard: {
    backgroundColor: 'rgba(15, 23, 42, 0.8)',
    padding: 16,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#1e293b',
    borderRightWidth: 4,
    borderRightColor: '#6366f1'
  },
  completedCard: { 
    opacity: 0.5, 
    backgroundColor: 'rgba(2, 6, 23, 0.8)', 
    borderRightColor: '#22c55e' 
  },
  goalInfo: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    flex: 1 
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    backgroundColor: '#1e293b'
  },
  textStack: { flex: 1 },
  goalText: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#f8fafc' 
  },
  typeText: { 
    fontSize: 9, 
    color: '#64748b', 
    marginTop: 2, 
    letterSpacing: 1, 
    fontFamily: 'SpaceMono' 
  },
  completedText: { 
    textDecorationLine: 'line-through', 
    color: '#475569' 
  },
  actions: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  actionCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#1e293b',
    justifyContent: 'center',
    alignItems: 'center'
  },
  emptyContainer: { 
    alignItems: 'center', 
    marginTop: 80 
  },
  emptyText: { 
    color: '#1e293b', 
    marginTop: 15, 
    fontFamily: 'SpaceMono', 
    fontSize: 12 
  },
  listContent: { 
    paddingBottom: 120 
  }
});