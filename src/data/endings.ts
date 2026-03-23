import type { EndingType } from '../types/game'

export interface EndingDefinition {
  type: EndingType
  title: string
  subtitle: string
  description: string
  visualStyle: 'glory' | 'warm' | 'cold' | 'dark' | 'dream'
  isHidden: boolean
}

export const ENDINGS: Record<EndingType, EndingDefinition> = {
  sky_high: {
    type: 'sky_high',
    title: '青云直上',
    subtitle: '你站在了大多数人仰望的位置',
    description: '从一个小小的科员，到今天的位置，你走过了多少人一辈子都走不完的路。回望来时的路，每一步都是深思熟虑，每一次抉择都是如履薄冰。你得到了权力，但也失去了很多——那些年错过的家庭聚会，那些不得不疏远的老朋友，那些说不出口的委屈。站在办公室的落地窗前，城市的灯火尽收眼底。你知道，越高处越寒冷。',
    visualStyle: 'glory',
    isHidden: false,
  },
  pillar: {
    type: 'pillar',
    title: '中流砥柱',
    subtitle: '你成了单位的顶梁柱',
    description: '上面离不开你，下面信服你。你不是走得最快的人，但你是走得最稳的人。领导换了一茬又一茬，你依然在这里。不是你不能更进一步，而是你选择了在这个位置上把事情做好。同事们说起你，都会竖起大拇指——这是体制内最高的评价。退休那天，你的办公桌收拾得干干净净，就像你做人一样。',
    visualStyle: 'warm',
    isHidden: false,
  },
  safe_landing: {
    type: 'safe_landing',
    title: '平安着陆',
    subtitle: '没有大富大贵，也许这就够了',
    description: '你没有成为什么大人物，但你也没有被体制的巨轮碾碎。房子有了，孩子长大了，身体还算健康。周末的时候你会去公园散步，遇到以前的老同事聊几句。他们中有人飞黄腾达，有人身陷囹圄，而你——你只是平平安安地过完了这一生。有时候你会想，也许这就是最好的结局。',
    visualStyle: 'warm',
    isHidden: false,
  },
  unrecognized: {
    type: 'unrecognized',
    title: '怀才不遇',
    subtitle: '你是公认最有能力的人，但仅此而已',
    description: '所有人都知道你有本事。材料写得好，活儿干得漂亮，解决问题的时候谁都想到你。但提拔名单上，永远没有你的名字。你不会来事，不会站队，不会在酒桌上说漂亮话。"能力强不等于适合当领导"——这句话你听了无数遍，每一次都像针扎一样。你把委屈咽进肚子里，继续做好手头的工作。因为除了这些，你什么都不会。',
    visualStyle: 'cold',
    isHidden: false,
  },
  fallen: {
    type: 'fallen',
    title: '落马',
    subtitle: '每一个侥幸，都是一颗定时炸弹',
    description: '东窗事发的那天，你坐在办公室里，看着窗外的阳光，想起了每一个以为不会被发现的选择。那顿不该吃的饭，那笔不该收的礼，那次不该帮的忙。你以为时间会冲淡一切，但在体制内，档案的记忆比人的记忆长得多。纪委的同志敲门进来的时候，你只说了一句话："我知道你们会来的。"',
    visualStyle: 'dark',
    isHidden: false,
  },
  burnout: {
    type: 'burnout',
    title: '力竭',
    subtitle: '你把所有的精力都给了工作',
    description: '体检报告上的红色箭头越来越多，但你总觉得再撑撑就好了。材料要写，会议要开，电话要接。你的身体一次又一次地发出警告，而你一次又一次地选择忽视。直到那天，你倒在了办公桌前。病房里，白色的天花板映着窗外的蓝天。妻子/丈夫握着你的手，哭得说不出话。你才发现，原来这个世界上最重要的东西，你一直都弄错了。',
    visualStyle: 'cold',
    isHidden: false,
  },
  resigned: {
    type: 'resigned',
    title: '归隐',
    subtitle: '你递交了辞职信',
    description: '同事们震惊，领导们不解，家人忧心忡忡。放着铁饭碗不要，你疯了吗？但你知道自己在做什么。在体制内的这些年，你学会了太多——学会了忍耐，学会了妥协，学会了在夹缝中生存。但你也忘了一些东西——忘了当初为什么要来，忘了自己真正想要什么。离开那天，你回头看了一眼那栋灰色的大楼，转身走进了阳光里。',
    visualStyle: 'warm',
    isHidden: false,
  },

  // === 隐藏结局 ===
  hidden_sage: {
    type: 'hidden_sage',
    title: '大隐隐于朝',
    subtitle: '有时候，不玩才是赢',
    description: '你什么也没争，什么也没抢。别人忙着加班的时候你准时下班，别人忙着站队的时候你在喝茶。他们说你"混日子"，你一笑了之。到最后，那些争得头破血流的人或落马或病倒或心灰意冷，而你——你的孩子考上了好大学，你的身体依然硬朗，你的妻子/丈夫依然爱你。你没有站在高处，但你也不曾跌落深渊。也许这才是真正的智慧。',
    visualStyle: 'warm',
    isHidden: true,
  },
  peoples_servant: {
    type: 'peoples_servant',
    title: '人民公仆',
    subtitle: '报纸上没有你的名字，但他们都记得你',
    description: '你的政绩栏里没有什么拿得出手的数字，你的荣誉墙上也没有几张奖状。但在那个偏远的村子里，有一条你帮忙修的路；在那个困难家庭里，有一个你帮忙找到工作的年轻人；在那个信访群众的心里，有一份迟到但终究兑现的承诺。退休后，有人特意从很远的地方来看你。他们带着自家的花生和苹果，像多年前一样。那一刻，你觉得这些年值了。',
    visualStyle: 'warm',
    isHidden: true,
  },
  reformer: {
    type: 'reformer',
    title: '体制改革者',
    subtitle: '你试图改变规则，结果……',
    description: '你是个理想主义者，在一个不太欢迎理想主义的地方。你推行过公开透明的考核制度，你反对过不合理的人事安排，你写过直言不讳的调研报告。有人说你是"堂吉诃德"，有人说你是"刺头"，也有人说你是"这个系统里最后的良心"。你改变了一些东西，虽然不多。但你知道，种子已经种下了。',
    visualStyle: 'glory',
    isHidden: true,
  },
  dream: {
    type: 'dream',
    title: '南柯一梦',
    subtitle: '醒来了，考试还有30分钟',
    description: '"请各位考生注意，距离考试结束还有三十分钟。"你猛地抬起头，发现自己坐在考场里。行测试卷上的墨迹还是湿的，手心全是汗。你环顾四周，都是埋头答题的考生。刚才那些年的一切——领导、同事、会议、材料、酒局、提拔——全是一场梦。你低下头，继续涂答题卡。但你发现，有些题目，你好像已经知道答案了。',
    visualStyle: 'dream',
    isHidden: true,
  },
}
