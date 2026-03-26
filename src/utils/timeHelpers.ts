import { format, parse, isAfter, isBefore, addMinutes } from 'date-fns';

export const getTimeGreeting = () => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Good Morning ☀️";
  if (hour >= 12 && hour < 17) return "Good Afternoon 🌤";
  if (hour >= 17 && hour < 21) return "Good Evening 🌆";
  return "Good Night 🌙";
};

export const formatTime = (timeStr: string) => {
  try {
    const date = parse(timeStr, 'HH:mm', new Date());
    return format(date, 'h:mm a');
  } catch {
    return timeStr;
  }
};

export const isTaskActive = (startTime: string, endTime: string) => {
  const now = new Date();
  const start = parse(startTime, 'HH:mm', new Date());
  const end = parse(endTime, 'HH:mm', new Date());
  return isAfter(now, start) && isBefore(now, end);
};

export const getTaskProgress = (startTime: string, endTime: string) => {
  const now = new Date();
  const start = parse(startTime, 'HH:mm', new Date());
  const end = parse(endTime, 'HH:mm', new Date());
  
  if (isBefore(now, start)) return 0;
  if (isAfter(now, end)) return 100;
  
  const total = end.getTime() - start.getTime();
  const current = now.getTime() - start.getTime();
  return Math.min(100, Math.max(0, (current / total) * 100));
};
