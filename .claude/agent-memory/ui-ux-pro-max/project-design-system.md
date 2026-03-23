---
name: 体制内模拟器设计系统
description: 已确认落地的设计决策，供未来对话参考
type: project
---

# 体制内模拟器 — 已确认设计系统

**Why:** 庄重·戏谑双轨美学，仿GBT 9704-2012公文格式
**How to apply:** 每次添加组件时先对照此文件确保一致性

## 色彩变量（variables.css 已定义）
- 主色：--color-primary #CC0000 / --color-primary-dark #990000
- 金色：--color-gold #B8860B / --color-gold-light #D4AF37
- 纸色：--color-paper #F5F0E8 / --color-paper-warm #EDE8DC
- 墨色：--color-ink #1A1A2E
- 印章红：--color-vermilion #C0392B

## 字体
- 标题：--font-headline = SimHei/黑体
- 正文：--font-body = FangSong/仿宋
- 数值：--font-number = Courier New
- UI：--font-ui = SimHei/黑体

## 组件模式
- 卡片：paper-card（1px border-mid）/ paper-card-formal（6px red顶边）
- 按钮：btn-primary（红底）/ btn-secondary（透明+border）/ btn-gold（金色渐变）
- 选项按钮：.choice-btn，hover时border-left变为3px红色
- 印章：OfficialSeal.vue，SVG+turbulence filter，animate-stamp动画
- 对话框：NPC便条风格，左侧3px红色竖线 + #FFFEF0背景

## 布局
- GameScreen：topbar(48px) + main(65/35分栏) + footer(40px)
- 分栏：grid-template-columns: 1fr var(--sidebar-width=280px)
- 断点：768px，手机单列，stats-panel折叠到顶部max-height:180px

## 动画
- 印章：stamp-drop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)
- 打字机：35ms/字基础速度，标点4倍停顿，AbortController控制
- 数值条：width 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)
- 页面切换：page-flip-in/out perspective rotateY
