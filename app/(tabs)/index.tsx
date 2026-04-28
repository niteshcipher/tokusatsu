import { Plus, Mic } from "lucide-react-native";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  FlatList,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import TaskItem from "../../components/TaskItem";
import AppHeader from "../../components/ui/AppHeader";
import PageWrapper from "../../components/ui/PageWrpper";
import { useStore } from "../../store/useStore";
import { schedulePendingTaskReminder } from "../../utils/notifications";
import { useVoice } from "../../hooks/useVoice"; // ✅ Import the hook

const COLORS = ["#fb923c", "#94a3b8", "#f472b6", "#6366f1", "#a855f7"];
const today = new Date().toISOString().split("T")[0];

export default function DailyScreen() {
  const [inputText, setInputText] = useState("");

  const insets = useSafeAreaInsets();
  const { tasks, addTask, toggleTask, deleteTask } = useStore();
  const flatListRef = useRef<FlatList>(null);

  // 🎤 Voice hook
  const { text: voiceText, start, stop, listening } = useVoice();

  // Auto-fill input with recognized speech
  useEffect(() => {
    if (voiceText) {
      setInputText(voiceText);
    }
  }, [voiceText]);

  // 🔴 OLD UNFINISHED TASKS
  const pendingOldTasks = useMemo(() => {
    return tasks.filter((t) => !t.completed && t.createdAt !== today);
  }, [tasks]);

  // 🟢 TODAY TASKS
  const todaysTasks = useMemo(() => {
    return tasks.filter((t) => t.createdAt === today);
  }, [tasks]);

  const handleAddTask = () => {
    if (!inputText.trim()) return;
    addTask(inputText);
    setInputText("");
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  // ⌨️ Scroll when keyboard opens
  useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", () => {
      flatListRef.current?.scrollToEnd({ animated: true });
    });
    return () => showSubscription.remove();
  }, []);

  // 🔔 REGISTER 2-HOURLY REMINDER
  useEffect(() => {
    schedulePendingTaskReminder();
  }, []);

  return (
    <PageWrapper>
      <StatusBar barStyle="light-content" />
      <AppHeader />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 80}
      >
        <View style={styles.container}>
          {/* HEADER */}
          <View style={styles.header}>
            <Text style={styles.title}>Train like a hero.</Text>
            <Text style={styles.subtitle}>MISSION CONTROL</Text>
          </View>

          {/* 🔴 PENDING SECTION */}
          {pendingOldTasks.length > 0 && (
            <View style={styles.pendingSection}>
              <Text style={styles.pendingTitle}>
                PENDING FROM PREVIOUS DAYS
              </Text>

              {pendingOldTasks.map((item) => (
                <TaskItem
                  key={item.id}
                  task={{ ...item, color: "#f59e0b" }}
                  onToggle={() => toggleTask(item.id)}
                  onDelete={() => deleteTask(item.id)}
                />
              ))}
            </View>
          )}

          {/* 🟢 TODAY TASKS */}
          <FlatList
            ref={flatListRef}
            data={todaysTasks}
            keyExtractor={(item) => item.id}
            renderItem={({ item, index }) => (
              <TaskItem
                task={{ ...item, color: COLORS[index % COLORS.length] }}
                onToggle={() => toggleTask(item.id)}
                onDelete={() => deleteTask(item.id)}
                isLast={index === todaysTasks.length - 1}
              />
            )}
            contentContainerStyle={styles.listContainer}
            showsVerticalScrollIndicator={false}
            ListEmptyComponent={
              <Text style={styles.emptyText}>NO OBJECTIVES FOR TODAY.</Text>
            }
          />

          {/* INPUT BAR */}
          <View style={styles.inputBarContainer}>
            <View style={styles.inputBar}>
              <TextInput
                style={styles.input}
                placeholder="NEW OBJECTIVE..."
                placeholderTextColor="#4b5563"
                value={inputText}
                onChangeText={setInputText}
                autoCorrect={false}
                returnKeyType="done"
                onSubmitEditing={handleAddTask}
              />

              {/* 🎤 MIC BUTTON */}
              <TouchableOpacity
                style={[styles.fab, listening && { backgroundColor: "#ef4444" }]}
                onPress={listening ? stop : start}
              >
                <Mic size={20} color="white" />
              </TouchableOpacity>

              {/* ➕ ADD BUTTON */}
              <TouchableOpacity style={styles.fab} onPress={handleAddTask}>
                <Plus size={24} color="white" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </PageWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { marginTop: 10, marginBottom: 20, paddingLeft: 10 },
  title: {
    color: "#f8fafc",
    fontSize: 24,
    fontWeight: "900",
    letterSpacing: 2,
    textTransform: "uppercase",
  },
  subtitle: {
    color: "#6366f1",
    fontSize: 11,
    marginTop: 4,
    letterSpacing: 1,
  },
  pendingSection: {
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  pendingTitle: {
    color: "#f59e0b",
    fontSize: 12,
    marginBottom: 10,
    letterSpacing: 1,
  },
  listContainer: { paddingBottom: 10 },
  emptyText: {
    color: "#4b5563",
    textAlign: "center",
    marginTop: 50,
    fontSize: 12,
    letterSpacing: 1,
  },
  inputBarContainer: {
    width: "100%",
    paddingHorizontal: 10,
    paddingBottom: 10,
  },
  inputBar: {
    flexDirection: "row",
    backgroundColor: "rgba(17,24,39,0.9)",
    borderRadius: 30,
    padding: 6,
    borderWidth: 1,
    borderColor: "#374151",
    alignItems: "center",
  },
  input: {
    flex: 1,
    color: "white",
    paddingHorizontal: 20,
    fontSize: 14,
    height: 45,
  },
  fab: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#6366f1",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 6,
  },
});
