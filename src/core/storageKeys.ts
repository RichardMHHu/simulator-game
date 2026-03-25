// ==========================================
// Centralized localStorage key management
// Single source of truth for all storage keys
// ==========================================

export const STORAGE_KEYS = {
  SAVE_PREFIX: 'gov_sim_save_',
  SAVE_META: 'gov_sim_meta',
  ACHIEVEMENTS: 'gov_sim_achievements',
  ARCHIVE: 'gov_sim_archive',
  LEADERBOARD: 'simulator_leaderboard',
  SETTINGS: 'gov_sim_settings',
  SEEN_PERSONALITIES: 'gov_sim_seen_personalities',
} as const
