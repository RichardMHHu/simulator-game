// ==========================================
// 成就定义 — 30+ 成就
// ==========================================

import type { AchievementDef, AchievementCategory } from '../types/achievements'

export const ACHIEVEMENTS: AchievementDef[] = [
  // ===== career 仕途 =====
  { id: 'first_month', name: '初入仕途', description: '完成第一个月的工作', icon: '📋', category: 'career', maxProgress: 1 },
  { id: 'triple_promotion', name: '连升三级', description: '120个月内升到正处级', icon: '🚀', category: 'career', maxProgress: 1 },
  { id: 'sky_climber', name: '青云直上', description: '达到副厅级', icon: '🏔', category: 'career', maxProgress: 1 },
  { id: 'iron_rice_bowl', name: '铁饭碗', description: '完整度过25年公务员生涯', icon: '🍚', category: 'career', maxProgress: 1 },
  { id: 'three_excellent', name: '年年优秀', description: '连续3年获得"优秀"评定', icon: '🏅', category: 'career', maxProgress: 1 },
  { id: 'stuck_three_years', name: '三年不挪窝', description: '同一职级待满36个月', icon: '🪑', category: 'career', maxProgress: 1 },
  { id: 'millionaire', name: '万元户', description: '总资产超过100万', icon: '💰', category: 'career', maxProgress: 1 },
  { id: 'full_stamina', name: '全勤先锋', description: '单月用完全部10点体力', icon: '⚡', category: 'career', maxProgress: 1 },

  // ===== social 人际 =====
  { id: 'social_master', name: '八面玲珑', description: '所有在职NPC好感度同时>50', icon: '🤝', category: 'social', maxProgress: 1 },
  { id: 'lone_wolf', name: '独行侠', description: '所有在职NPC好感度同时<0', icon: '🐺', category: 'social', maxProgress: 1 },
  { id: 'best_friend', name: '贵人相助', description: '任意NPC好感度达到80', icon: '💎', category: 'social', maxProgress: 1 },
  { id: 'many_enemies', name: '树敌三千', description: '3个NPC好感度低于-50', icon: '⚔', category: 'social', maxProgress: 1 },
  { id: 'new_leader_cold', name: '人走茶凉', description: '领导换届后印象低于20', icon: '🍵', category: 'social', maxProgress: 1 },
  { id: 'fence_sitter', name: '左右逢源', description: '派系值绝对值<10持续12个月', icon: '⚖', category: 'social', maxProgress: 12 },

  // ===== secret 隐藏 =====
  { id: 'clean_slate', name: '清白一生', description: '零风险通关', icon: '🕊', category: 'secret', maxProgress: 1 },
  { id: 'edge_dancer', name: '刀尖跳舞', description: '风险>80后安全降到<30', icon: '🗡', category: 'secret', maxProgress: 1 },
  { id: 'phoenix', name: '起死回生', description: '任意可见属性<10后恢复到>60', icon: '🔥', category: 'secret', maxProgress: 1 },
  { id: 'perfect_bureaucrat', name: '完美官僚', description: '政治>90且印象>90但群众<30', icon: '🎭', category: 'secret', maxProgress: 1 },
  { id: 'lying_flat', name: '躺平大师', description: '连续24次选最轻松的选项', icon: '🛋', category: 'secret', maxProgress: 1 },
  { id: 'konami', name: 'Konami密码', description: '触发经典彩蛋', icon: '🎮', category: 'secret', maxProgress: 1 },

  // ===== challenge 挑战 =====
  { id: 'healthy_run', name: '无伤通关', description: '健康从未低于50', icon: '💪', category: 'challenge', maxProgress: 1 },
  { id: 'clean_official', name: '廉洁标兵', description: '风险从未超过20', icon: '📜', category: 'challenge', maxProgress: 1 },
  { id: 'peoples_man', name: '人民公仆', description: '政绩<30但群众>90', icon: '👥', category: 'challenge', maxProgress: 1 },
  { id: 'fast_promotion', name: '效率大师', description: '3个月内完成一次晋升', icon: '⏱', category: 'challenge', maxProgress: 1 },
  { id: 'comeback', name: '逆风翻盘', description: '被评为"不称职"后次年评"优秀"', icon: '🔄', category: 'challenge', maxProgress: 1 },

  // ===== collection 收集 =====
  { id: 'ending_collector', name: '结局收藏家', description: '解锁不同结局', icon: '📚', category: 'collection', maxProgress: 10 },
  { id: 'tag_master', name: '标签大师', description: '累计获得10个不同标签', icon: '🏷', category: 'collection', maxProgress: 10 },
  { id: 'five_eras', name: '五朝元老', description: '经历5个不同时代', icon: '🕰', category: 'collection', maxProgress: 5 },
  { id: 'all_personalities', name: '阅人无数', description: '与所有8种性格NPC共事过', icon: '👁', category: 'collection', maxProgress: 8 },
  { id: 'egg_hunter', name: '彩蛋猎人', description: '发现5个彩蛋', icon: '🥚', category: 'collection', maxProgress: 5 },

  // ===== career 仕途（新增）=====
  { id: 'speed_runner', name: '闪电战', description: '60个月内达到处长级（正处）', icon: '⚡', category: 'career', maxProgress: 1 },
  { id: 'iron_seat', name: '钉子户', description: '同一职级待满60个月', icon: '🪨', category: 'career', maxProgress: 1 },
  { id: 'overachiever', name: '卷王', description: '单月用完全部10点体力且至少5次选择努力/加班类选项', icon: '📈', category: 'career', maxProgress: 1 },

  // ===== social 人际（新增）=====
  { id: 'gossip_king', name: '消息灵通', description: '验证5条谣言为真', icon: '📡', category: 'social', maxProgress: 1 },
  { id: 'mentor_bond', name: '师徒情深', description: '使用"找老王聊聊"功能10次', icon: '🎓', category: 'social', maxProgress: 1 },

  // ===== secret 隐藏（新增）=====
  { id: 'survivor', name: '九死一生', description: '3个可见属性同时低于15后全部恢复到50以上', icon: '🌑', category: 'secret', maxProgress: 1 },
  { id: 'faction_flip', name: '叛旗', description: '派系值从极端一侧翻转到另一侧', icon: '🔀', category: 'secret', maxProgress: 1 },
  { id: 'dark_horse', name: '黑马', description: '在最后一年（第24~25年）才首次晋升到处级以上', icon: '🐴', category: 'secret', maxProgress: 1 },

  // ===== challenge 挑战（新增）=====
  { id: 'pacifist', name: '和平主义', description: '连续12个月risk值不增加', icon: '☮', category: 'challenge', maxProgress: 12 },
  { id: 'diplomat', name: '外交官', description: '同时维持3个NPC好感度>60且派系值绝对值<15', icon: '🤲', category: 'challenge', maxProgress: 1 },
]

export const ACHIEVEMENT_MAP: Record<string, AchievementDef> = Object.fromEntries(
  ACHIEVEMENTS.map(a => [a.id, a])
)

export const CATEGORY_LABELS: Record<AchievementCategory, string> = {
  career: '仕途',
  social: '人际',
  secret: '隐藏',
  challenge: '挑战',
  collection: '收集',
}
