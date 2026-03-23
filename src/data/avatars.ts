// ==========================================
// 头像选择系统 — DiceBear Lorelei 风格头像
// License: CC0 1.0 (https://creativecommons.org/publicdomain/zero/1.0/)
// ==========================================

export interface AvatarOption {
  id: string
  gender: 'male' | 'female'
  image: string
  label: string
}

const base = import.meta.env.BASE_URL

export const AVATARS: AvatarOption[] = [
  // ===================== 男性 10个 =====================
  { id: 'm1', gender: 'male', label: '青年干部', image: `${base}avatars/m1.svg` },
  { id: 'm2', gender: 'male', label: '眼镜学者', image: `${base}avatars/m2.svg` },
  { id: 'm3', gender: 'male', label: '稳重前辈', image: `${base}avatars/m3.svg` },
  { id: 'm4', gender: 'male', label: '精干小伙', image: `${base}avatars/m4.svg` },
  { id: 'm5', gender: 'male', label: '憨厚大哥', image: `${base}avatars/m5.svg` },
  { id: 'm6', gender: 'male', label: '文艺青年', image: `${base}avatars/m6.svg` },
  { id: 'm7', gender: 'male', label: '运动健将', image: `${base}avatars/m7.svg` },
  { id: 'm8', gender: 'male', label: '儒雅绅士', image: `${base}avatars/m8.svg` },
  { id: 'm9', gender: 'male', label: '朴实小伙', image: `${base}avatars/m9.svg` },
  { id: 'm10', gender: 'male', label: '帅气精英', image: `${base}avatars/m10.svg` },
  // ===================== 女性 10个 =====================
  { id: 'f1', gender: 'female', label: '干练女性', image: `${base}avatars/f1.svg` },
  { id: 'f2', gender: 'female', label: '温婉女生', image: `${base}avatars/f2.svg` },
  { id: 'f3', gender: 'female', label: '知性女性', image: `${base}avatars/f3.svg` },
  { id: 'f4', gender: 'female', label: '活力少女', image: `${base}avatars/f4.svg` },
  { id: 'f5', gender: 'female', label: '优雅女士', image: `${base}avatars/f5.svg` },
  { id: 'f6', gender: 'female', label: '文静书生', image: `${base}avatars/f6.svg` },
  { id: 'f7', gender: 'female', label: '利落短发', image: `${base}avatars/f7.svg` },
  { id: 'f8', gender: 'female', label: '成熟御姐', image: `${base}avatars/f8.svg` },
  { id: 'f9', gender: 'female', label: '清秀佳人', image: `${base}avatars/f9.svg` },
  { id: 'f10', gender: 'female', label: '甜美女孩', image: `${base}avatars/f10.svg` },
]

export function getAvatarById(id: string): AvatarOption | undefined {
  return AVATARS.find(a => a.id === id)
}

export function getAvatarsByGender(gender: 'male' | 'female'): AvatarOption[] {
  return AVATARS.filter(a => a.gender === gender)
}
