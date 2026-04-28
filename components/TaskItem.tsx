import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Trash2, CheckCircle, Circle, RotateCcw } from 'lucide-react-native';
import { useStore } from '../store/useStore';

// Helper
const today = new Date().toISOString().split('T')[0];

interface TaskItemProps {
  task: {
    id: string;
    text: string;
    completed: boolean;
    createdAt?: string;
    color?: string;
  };
  onToggle: () => void;
  onDelete: () => void;
  isLast?: boolean;
}

export default function TaskItem({
  task,
  onToggle,
  onDelete,
  isLast,
}: TaskItemProps) {
  const accentColor = task.color || '#6366f1';
  const relistTask = useStore((s) => s.relistTask);

  const isOldPending =
    !task.completed && task.createdAt && task.createdAt !== today;

  return (
    <View style={styles.wrapper}>
      {/* Timeline Rail */}
      <View style={styles.railContainer}>
        <View
          style={[
            styles.node,
            { backgroundColor: accentColor, shadowColor: accentColor },
          ]}
        />
        {!isLast && <View style={styles.line} />}
      </View>

      {/* Task Card */}
      <View style={[styles.card, { borderLeftColor: accentColor }]}>
        <TouchableOpacity
          style={styles.cardContent}
          onPress={onToggle}
          activeOpacity={0.7}
        >
          <View style={styles.checkIcon}>
            {task.completed ? (
              <CheckCircle size={20} color={accentColor} />
            ) : (
              <Circle size={20} color="#334155" />
            )}
          </View>

          <View>
            <Text
              style={[styles.taskText, task.completed && styles.completedText]}
            >
              {task.text}
            </Text>

            {isOldPending && (
              <Text style={styles.oldTaskLabel}>PENDING FROM PREVIOUS DAY</Text>
            )}
          </View>
        </TouchableOpacity>

        {/* Action Buttons */}
        <View style={styles.actions}>
          {isOldPending && (
            <TouchableOpacity
              onPress={() => relistTask(task.id)}
              style={styles.relistBtn}
            >
              <RotateCcw size={16} color="#22c55e" />
            </TouchableOpacity>
          )}

          <TouchableOpacity onPress={onDelete} style={styles.deleteBtn}>
            <Trash2 size={18} color="#ef4444" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flexDirection: 'row', minHeight: 80 },
  railContainer: { alignItems: 'center', width: 30 },
  node: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 25,
    zIndex: 2,
    shadowOpacity: 0.8,
    shadowRadius: 4,
    elevation: 5,
  },
  line: {
    position: 'absolute',
    top: 30,
    bottom: -10,
    width: 2,
    backgroundColor: '#1e293b',
    zIndex: 1,
  },
  card: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#0f172a',
    marginBottom: 15,
    marginLeft: 10,
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#1e293b',
    borderLeftWidth: 4,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cardContent: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  checkIcon: { marginRight: 12 },
  taskText: { color: '#f8fafc', fontSize: 16, fontWeight: '600' },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#475569',
  },
  oldTaskLabel: {
    fontSize: 10,
    color: '#f59e0b',
    marginTop: 4,
    letterSpacing: 1,
  },
  actions: { flexDirection: 'row', alignItems: 'center' },
  relistBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#052e16',
    marginRight: 6,
  },
  deleteBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: '#1e1b4b',
  },
});
