export const LEVELS = [
  { level: 1, title: "Beginner",     xpRequired: 0    },
  { level: 2, title: "Consistent",   xpRequired: 100  },
  { level: 3, title: "Disciplined",  xpRequired: 300  },
  { level: 4, title: "Focused",      xpRequired: 600  },
  { level: 5, title: "Unstoppable",  xpRequired: 1000 },
  { level: 6, title: "Elite",        xpRequired: 1500 },
  { level: 7, title: "Legend",       xpRequired: 2500 },
  { level: 8, title: "Aura Master",  xpRequired: 5000 },
];

export const XP_VALUES = {
  COMPLETE_TASK: 10,
  COMPLETE_ACTIVE_TASK: 15,
  COMPLETE_SUBTASK: 3,
  ALL_TASKS_BONUS: 50,
  STREAK_7_DAY: 100,
  PERFECT_WEEK: 200,
};

export const getLevelFromXP = (totalXP: number) => {
  let currentLevel = LEVELS[0];
  for (const level of LEVELS) {
    if (totalXP >= level.xpRequired) {
      currentLevel = level;
    } else {
      break;
    }
  }
  return currentLevel;
};

export const getNextLevel = (currentLevel: number) => {
  return LEVELS.find(l => l.level === currentLevel + 1) || null;
};
