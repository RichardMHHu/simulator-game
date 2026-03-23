<script setup lang="ts">
import Modal from './Modal.vue'

defineProps<{
  show: boolean
}>()

const emit = defineEmits<{
  close: []
}>()
</script>

<template>
  <Modal :show="show" title="关于本游戏规则的说明" @close="emit('close')">
    <div class="rules-content">
      <section class="rules-section">
        <h4>一、游戏目标</h4>
        <p>你是一名刚入职的基层公务员，目标是在体制内不断晋升，最终达到<strong>副厅级</strong>干部（或工作满<strong>25年</strong>）。</p>
      </section>

      <section class="rules-section">
        <h4>二、月度行动</h4>
        <p>每个月拥有 <strong>10个行动点</strong>。每次处理公务事件或执行自主行动消耗1点行动力。行动力耗尽后进入月度结算。</p>
      </section>

      <section class="rules-section">
        <h4>三、八大属性</h4>
        <ul>
          <li><strong>身体健康</strong> — 你的身体状况，归零则Game Over</li>
          <li><strong>政治觉悟</strong> — 政治敏感度，归零则Game Over</li>
          <li><strong>领导印象</strong> — 直属领导对你的评价，归零则Game Over</li>
          <li><strong>群众基础</strong> — 同事和群众对你的认可</li>
          <li><strong>团结同事</strong> — 与同事的协作关系，影响考核德与能</li>
          <li><strong>业务能力</strong> — 工作专业水平</li>
          <li><strong>政绩产出</strong> — 年度工作成果（每年1月清零）</li>
          <li><strong>风险指数</strong> — 违纪风险，达到100则Game Over</li>
        </ul>
      </section>

      <section class="rules-section">
        <h4>四、年终考核</h4>
        <p>每年12月进行年度考核，从<strong>德、能、勤、绩、廉</strong>五个维度综合评分。考核等级分为：优秀、称职、基本称职、不称职。连续两年"不称职"将被辞退。</p>
      </section>

      <section class="rules-section">
        <h4>五、晋升条件</h4>
        <p>满足最低任职年限、属性达标、组织部评分合格后，进入晋升答辩环节，与同级NPC竞争。晋升路线：</p>
        <p class="rank-path">科员 → 主任科员 → 副科长 → 科长 → 副处长 → 处长 → 副厅长</p>
      </section>

      <section class="rules-section">
        <h4>六、Game Over条件</h4>
        <ul>
          <li>任何核心属性降至0</li>
          <li>风险指数达到100</li>
          <li>纪委关注度过高且风险过高（被调查）</li>
          <li>连续2年考核"不称职"</li>
        </ul>
      </section>

      <section class="rules-section">
        <h4>七、小贴士</h4>
        <p>注意平衡各项属性，过于激进或过于保守都有风险。领导更替时印象会大幅衰减，提前做好准备。善用自主行动主动提升弱势属性。</p>
      </section>
    </div>
  </Modal>
</template>

<style scoped>
.rules-content {
  font-family: var(--font-body);
  font-size: 17px;
  color: var(--color-ink);
  line-height: 1.8;
}
.rules-section {
  margin-bottom: var(--space-4);
}
.rules-section h4 {
  font-family: var(--font-headline);
  font-size: 18px;
  color: var(--color-primary);
  letter-spacing: 1px;
  margin-bottom: var(--space-2);
}
.rules-section p {
  text-indent: 2em;
  margin-bottom: var(--space-1);
}
.rules-section ul {
  padding-left: 2em;
  list-style: disc;
}
.rules-section li {
  margin-bottom: 4px;
}
.rank-path {
  text-align: center;
  font-family: var(--font-headline);
  font-size: 16px;
  color: var(--color-gold);
  letter-spacing: 1px;
  padding: var(--space-2);
  background: var(--color-paper-warm);
  border: 1px solid var(--color-border-light);
}
</style>
