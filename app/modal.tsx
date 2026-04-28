import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { X, ShieldCheck, Database, Info } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ModalScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 20 }]}>
      {/* Header with Close Button */}
      <View style={styles.header}>
        <Text style={styles.title}>SYSTEM_SETTINGS</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeBtn}>
          <X color="#6366f1" size={24} />
        </TouchableOpacity>
      </View>

      {/* Settings Options */}
      <View style={styles.menu}>
        <View style={styles.menuItem}>
          <Database color="#6366f1" size={20} />
          <Text style={styles.menuText}>DATA_PERSISTENCE: ENABLED</Text>
        </View>

        <View style={styles.menuItem}>
          <ShieldCheck color="#22c55e" size={20} />
          <Text style={styles.menuText}>PROTOCOL_STABILITY: 100%</Text>
        </View>

        <View style={styles.menuItem}>
          <Info color="#94a3b8" size={20} />
          <Text style={styles.menuText}>VERSION: TOKUSATSU_V1.0</Text>
        </View>
      </View>

      <Text style={styles.footer}>© 2026 CHRONOS_LABS</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#030712', paddingHorizontal: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 },
  title: { color: '#f8fafc', fontSize: 22, fontWeight: '900', letterSpacing: 2, fontFamily: 'SpaceMono' },
  closeBtn: { padding: 8, backgroundColor: '#111827', borderRadius: 12, borderWidth: 1, borderColor: '#1e293b' },
  menu: { gap: 20 },
  menuItem: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 15, 
    padding: 16, 
    backgroundColor: '#0f172a', 
    borderRadius: 12, 
    borderWidth: 1, 
    borderColor: '#1e293b' 
  },
  menuText: { color: '#f8fafc', fontSize: 14, fontFamily: 'SpaceMono', letterSpacing: 1 },
  footer: { position: 'absolute', bottom: 40, alignSelf: 'center', color: '#334155', fontSize: 10, letterSpacing: 2 }
});