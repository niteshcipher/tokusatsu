import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import { SchedulableTriggerInputTypes } from "expo-notifications";
import { Item } from "../store/useStore";

// 🔔 Notification behavior (FIXED for new SDK)
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

// 📅 Helper
const getToday = () => new Date().toISOString().split("T")[0];

// 🔢 Count pending tasks
async function getPendingTaskCount(): Promise<number> {
  const raw = await AsyncStorage.getItem("tokusatsu-app-storage");
  if (!raw) return 0;

  const data = JSON.parse(raw);
  const tasks: Item[] = data?.state?.tasks || [];

  const today = getToday();

  return tasks.filter((t) => !t.completed && t.createdAt <= today).length;
}

// 🔔 Schedule repeating reminder
export async function schedulePendingTaskReminder() {
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== "granted") return;

  // ❌ clear old reminders to avoid duplicates
  await Notifications.cancelAllScheduledNotificationsAsync();

  const pendingCount = await getPendingTaskCount();
  if (pendingCount === 0) return;

  await Notifications.scheduleNotificationAsync({
    content: {
      title: "⚠️ Pending Objectives",
      body: `You have ${pendingCount} unfinished tasks.`,
      sound: true,
    },
    trigger: {
      type: SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: 2 * 60 * 60, // every 2 hours
      repeats: true,
    },
  });
}
export function registerTaskReminder() {
  throw new Error("Function not implemented.");
}
