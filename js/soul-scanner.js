/* ================================================================
   SOUL SCANNER — Deep Personality Profiling Engine
   LOVE DOG INTERNATIONAL
   ================================================================ */

(function() {
    'use strict';

    /* ================================================================
       QUESTION BANK — 100 Questions / 10 Chapters
       Each option maps to trait scores.
       Traits: creation, exploration, loyalty, independence,
               romanticism, darkness, social, rebellion,
               industrial, gothic, cyber, natural,
               leader, explorer, protector, muse,
               wealth, freedom, influence, legacy,
               ambition, vulnerability, anger, desire
       ================================================================ */

    const QUESTIONS = [
        /* ===== CHAPTER 1: PERSONALITY CORE (10) ===== */
        { ch: 1, chName: "PERSONALITY CORE", chCn: "人格核心",
          q: "If you were alone in a strange city for a month:", qCn: "如果你独自在一座陌生城市生活一个月：",
          opts: [
            { t: "Quickly build a new social circle", tCn: "迅速建立新的社交圈", s: { social: 3, exploration: 1, leader: 2 } },
            { t: "Find the city's hidden corners", tCn: "寻找城市隐藏角落", s: { exploration: 3, independence: 2, darkness: 1 } },
            { t: "Learn the local culture deeply", tCn: "深入学习当地文化", s: { exploration: 2, social: 1, loyalty: 1 } },
            { t: "Lock yourself away and create", tCn: "把自己关起来创造东西", s: { creation: 3, independence: 3, social: -1 } }
          ]},
        { ch: 1, chName: "PERSONALITY CORE", chCn: "人格核心",
          q: "Others most often describe you as:", qCn: "别人评价你最多的是：",
          opts: [
            { t: "Strange", tCn: "奇怪", s: { rebellion: 3, independence: 1, darkness: 1 } },
            { t: "Gentle", tCn: "温柔", s: { loyalty: 2, protector: 2, social: 1 } },
            { t: "Thoughtful", tCn: "有想法", s: { creation: 2, exploration: 1, independence: 1 } },
            { t: "Hard to understand", tCn: "难以理解", s: { independence: 2, darkness: 2, exploration: 1 } }
          ]},
        { ch: 1, chName: "PERSONALITY CORE", chCn: "人格核心",
          q: "What do you fear most?", qCn: "你更害怕：",
          opts: [
            { t: "Being ordinary", tCn: "平庸", s: { rebellion: 3, ambition: 2, creation: 1 } },
            { t: "Being alone", tCn: "孤独", s: { social: 3, vulnerability: 2, loyalty: 1 } },
            { t: "Failing", tCn: "失败", s: { ambition: 2, influence: 1, vulnerability: 1 } },
            { t: "Being controlled", tCn: "被控制", s: { independence: 3, freedom: 2, rebellion: 1 } }
          ]},
        { ch: 1, chName: "PERSONALITY CORE", chCn: "人格核心",
          q: "Life should be:", qCn: "你认为人生：",
          opts: [
            { t: "Stable and secure", tCn: "应该稳定", s: { loyalty: 2, wealth: 2, protector: 1 } },
            { t: "Full of risk", tCn: "应该冒险", s: { exploration: 3, rebellion: 2, freedom: 1 } },
            { t: "About creating meaning", tCn: "应该创造意义", s: { creation: 3, legacy: 2, independence: 1 } },
            { t: "About experiencing everything", tCn: "应该体验一切", s: { exploration: 3, social: 1, desire: 1 } }
          ]},
        { ch: 1, chName: "PERSONALITY CORE", chCn: "人格核心",
          q: "In a crisis, your first instinct is:", qCn: "在危机中，你的第一反应是：",
          opts: [
            { t: "Take charge and direct others", tCn: "接管局面并指挥他人", s: { leader: 3, influence: 1, independence: 1 } },
            { t: "Analyze quietly, then act alone", tCn: "安静分析，然后独自行动", s: { independence: 3, creation: 1, darkness: 1 } },
            { t: "Protect the people around you", tCn: "保护身边的人", s: { protector: 3, loyalty: 2, social: 1 } },
            { t: "Find an unconventional escape", tCn: "寻找非常规的逃离方式", s: { exploration: 2, rebellion: 2, cyber: 1 } }
          ]},
        { ch: 1, chName: "PERSONALITY CORE", chCn: "人格核心",
          q: "When you meet someone new, you notice first:", qCn: "遇到新朋友时，你首先注意到：",
          opts: [
            { t: "Their social energy", tCn: "他们的社交能量", s: { social: 3, explorer: 1, leader: 1 } },
            { t: "Their darkness", tCn: "他们的阴暗面", s: { darkness: 3, gothic: 1, vulnerability: 1 } },
            { t: "Their creative potential", tCn: "他们的创造潜力", s: { creation: 2, muse: 2, exploration: 1 } },
            { t: "How they might be useful", tCn: "他们可能有甚么用", s: { ambition: 2, leader: 1, influence: 1 } }
          ]},
        { ch: 1, chName: "PERSONALITY CORE", chCn: "人格核心",
          q: "Your ideal living space is:", qCn: "你理想的居住空间是：",
          opts: [
            { t: "Industrial loft workshop", tCn: "工业风阁楼工作室", s: { industrial: 3, creation: 1, independence: 1 } },
            { t: "Old castle library", tCn: "古堡图书馆", s: { gothic: 3, loyalty: 1, darkness: 1 } },
            { t: "Futuristic smart lab", tCn: "未来智能实验室", s: { cyber: 3, creation: 1, exploration: 1 } },
            { t: "Forest cabin", tCn: "森林小屋", s: { natural: 3, independence: 2, exploration: 1 } }
          ]},
        { ch: 1, chName: "PERSONALITY CORE", chCn: "人格核心",
          q: "What makes you feel alive?", qCn: "什么让你感觉活着？",
          opts: [
            { t: "Building something from nothing", tCn: "从无到有地创造", s: { creation: 3, legacy: 1, industrial: 1 } },
            { t: "Standing at the edge of danger", tCn: "站在危险的边缘", s: { darkness: 3, exploration: 2, rebellion: 1 } },
            { t: "Deep connection with one person", tCn: "与一个人的深度连接", s: { romanticism: 3, loyalty: 2, vulnerability: 1 } },
            { t: "Discovering something no one knows", tCn: "发现无人知晓的事物", s: { exploration: 3, independence: 1, cyber: 1 } }
          ]},
        { ch: 1, chName: "PERSONALITY CORE", chCn: "人格核心",
          q: "Your relationship with rules is:", qCn: "你与规则的关系是：",
          opts: [
            { t: "Rules exist for a reason", tCn: "规则存在是有原因的", s: { loyalty: 2, protector: 2, wealth: 1 } },
            { t: "Rules are meant to be broken", tCn: "规则就是用来打破的", s: { rebellion: 3, independence: 1, darkness: 1 } },
            { t: "I make my own rules", tCn: "我制定自己的规则", s: { leader: 3, independence: 2, ambition: 1 } },
            { t: "Rules are invisible — I don't see them", tCn: "规则是隐形的——我看不到它们", s: { exploration: 2, muse: 1, natural: 1 } }
          ]},
        { ch: 1, chName: "PERSONALITY CORE", chCn: "人格核心",
          q: "At a party, you are:", qCn: "在派对上，你是：",
          opts: [
            { t: "The center of attention", tCn: "注意力中心", s: { social: 3, leader: 1, influence: 1 } },
            { t: "Watching from the dark corner", tCn: "在暗角观察", s: { darkness: 2, independence: 2, gothic: 1 } },
            { t: "Having deep conversations with one person", tCn: "和一个人深度交谈", s: { romanticism: 2, loyalty: 1, vulnerability: 1 } },
            { t: "Already left through the back door", tCn: "已经从后门走了", s: { independence: 3, exploration: 1, rebellion: 1 } }
          ]},

        /* ===== CHAPTER 2: EMOTIONAL BOND (10) ===== */
        { ch: 2, chName: "EMOTIONAL BOND", chCn: "情感依恋",
          q: "When you like someone, you:", qCn: "当你喜欢一个人时，你：",
          opts: [
            { t: "Pursue directly", tCn: "主动追求", s: { leader: 2, social: 2, desire: 1 } },
            { t: "Observe silently from afar", tCn: "默默观察", s: { darkness: 2, independence: 2, vulnerability: 1 } },
            { t: "Express through actions, not words", tCn: "用行动表达", s: { protector: 3, loyalty: 2, creation: 1 } },
            { t: "Feel terrified of being seen", tCn: "害怕被发现", s: { vulnerability: 3, independence: 1, darkness: 1 } }
          ]},
        { ch: 2, chName: "EMOTIONAL BOND", chCn: "情感依恋",
          q: "You want a partner who:", qCn: "你希望伴侣：",
          opts: [
            { t: "Gives you safety", tCn: "给你安全感", s: { loyalty: 3, protector: 1, wealth: 1 } },
            { t: "Pushes you to grow", tCn: "激励你成长", s: { exploration: 2, muse: 2, ambition: 1 } },
            { t: "Understands your madness", tCn: "理解你的疯狂", s: { darkness: 2, romanticism: 2, independence: 1 } },
            { t: "Escapes reality with you", tCn: "陪你逃离现实", s: { rebellion: 2, exploration: 2, romanticism: 1 } }
          ]},
        { ch: 2, chName: "EMOTIONAL BOND", chCn: "情感依恋",
          q: "During conflict, you:", qCn: "冲突发生时，你：",
          opts: [
            { t: "Confront immediately", tCn: "立即解决", s: { leader: 2, anger: 2, social: 1 } },
            { t: "Wait, then communicate calmly", tCn: "冷静后沟通", s: { protector: 2, loyalty: 2, independence: 1 } },
            { t: "Avoid confrontation entirely", tCn: "完全避免争吵", s: { vulnerability: 2, loyalty: 1, social: 1 } },
            { t: "Need time alone to process", tCn: "需要独处时间", s: { independence: 3, darkness: 1, exploration: 1 } }
          ]},
        { ch: 2, chName: "EMOTIONAL BOND", chCn: "情感依恋",
          q: "What do you crave most?", qCn: "你最渴望：",
          opts: [
            { t: "To be loved", tCn: "被爱", s: { romanticism: 2, vulnerability: 2, loyalty: 1 } },
            { t: "To be understood", tCn: "被理解", s: { independence: 2, darkness: 1, creation: 1 } },
            { t: "To be admired", tCn: "被欣赏", s: { ambition: 2, influence: 2, social: 1 } },
            { t: "To be needed", tCn: "被需要", s: { protector: 3, loyalty: 2, vulnerability: 1 } }
          ]},
        { ch: 2, chName: "EMOTIONAL BOND", chCn: "情感依恋",
          q: "Love is fundamentally:", qCn: "爱的本质是：",
          opts: [
            { t: "A fire that consumes", tCn: "吞噬的火焰", s: { romanticism: 3, desire: 2, darkness: 1 } },
            { t: "A quiet shelter", tCn: "安静的庇护所", s: { loyalty: 2, protector: 2, natural: 1 } },
            { t: "A shared creation", tCn: "共同的创造", s: { creation: 2, muse: 2, legacy: 1 } },
            { t: "A mutual escape", tCn: "互相逃离", s: { exploration: 2, rebellion: 2, freedom: 1 } }
          ]},
        { ch: 2, chName: "EMOTIONAL BOND", chCn: "情感依恋",
          q: "After a breakup, you:", qCn: "分手后，你：",
          opts: [
            { t: "Move on quickly", tCn: "很快走出来", s: { independence: 2, exploration: 2, rebellion: 1 } },
            { t: "Mourn deeply for months", tCn: "深度哀悼数月", s: { romanticism: 3, vulnerability: 2, gothic: 1 } },
            { t: "Channel pain into creation", tCn: "将痛苦转化为创造", s: { creation: 3, darkness: 1, legacy: 1 } },
            { t: "Become cold and distant", tCn: "变得冷漠疏离", s: { darkness: 2, independence: 2, anger: 1 } }
          ]},
        { ch: 2, chName: "EMOTIONAL BOND", chCn: "情感依恋",
          q: "Jealousy in you looks like:", qCn: "你的嫉妒表现为：",
          opts: [
            { t: "Outward anger", tCn: "外向的愤怒", s: { anger: 3, desire: 1, leader: 1 } },
            { t: "Silent withdrawal", tCn: "沉默的退缩", s: { darkness: 2, vulnerability: 2, independence: 1 } },
            { t: "I don't get jealous", tCn: "我不会嫉妒", s: { independence: 3, exploration: 1, freedom: 1 } },
            { t: "Possessive obsession", tCn: "占有欲的执念", s: { desire: 3, darkness: 1, gothic: 1 } }
          ]},
        { ch: 2, chName: "EMOTIONAL BOND", chCn: "情感依恋",
          q: "The most attractive quality in a person is:", qCn: "一个人身上最有吸引力的品质是：",
          opts: [
            { t: "Intelligence", tCn: "智慧", s: { creation: 1, exploration: 2, cyber: 1 } },
            { t: "Darkness", tCn: "黑暗", s: { darkness: 3, gothic: 2, desire: 1 } },
            { t: "Kindness", tCn: "善良", s: { loyalty: 2, protector: 2, natural: 1 } },
            { t: "Danger", tCn: "危险", s: { rebellion: 2, darkness: 2, exploration: 1 } }
          ]},
        { ch: 2, chName: "EMOTIONAL BOND", chCn: "情感依恋",
          q: "You express love through:", qCn: "你通过什么表达爱：",
          opts: [
            { t: "Words and declarations", tCn: "言语和宣言", s: { romanticism: 2, social: 2, leader: 1 } },
            { t: "Physical presence and touch", tCn: "身体存在和触碰", s: { desire: 2, loyalty: 1, protector: 1 } },
            { t: "Making things for them", tCn: "为他们做东西", s: { creation: 3, muse: 1, industrial: 1 } },
            { t: "Sacrificing without saying", tCn: "默默牺牲", s: { protector: 3, vulnerability: 2, loyalty: 1 } }
          ]},
        { ch: 2, chName: "EMOTIONAL BOND", chCn: "情感依恋",
          q: "Your attachment style is closest to:", qCn: "你的依恋模式最接近：",
          opts: [
            { t: "Secure — I trust easily", tCn: "安全型——容易信任", s: { loyalty: 2, social: 2, protector: 1 } },
            { t: "Anxious — I fear abandonment", tCn: "焦虑型——害怕被抛弃", s: { vulnerability: 3, desire: 1, romanticism: 1 } },
            { t: "Avoidant — I need space", tCn: "回避型——需要空间", s: { independence: 3, darkness: 1, rebellion: 1 } },
            { t: "Disorganized — I want closeness and fear it", tCn: "混乱型——既渴望又害怕亲密", s: { darkness: 2, vulnerability: 2, gothic: 1 } }
          ]},

        /* ===== CHAPTER 3: MASTER / DOG DYNAMIC (10) ===== */
        { ch: 3, chName: "MASTER / DOG DYNAMIC", chCn: "关系动态",
          q: "In relationships, you prefer to:", qCn: "在关系中，你更喜欢：",
          opts: [
            { t: "Be the one setting direction", tCn: "成为方向制定者", s: { leader: 3, influence: 1, ambition: 1 } },
            { t: "Find someone worth following", tCn: "找到值得追随的人", s: { explorer: 3, loyalty: 2, vulnerability: 1 } },
            { t: "Explore equally as partners", tCn: "平等探索", s: { exploration: 2, independence: 2, freedom: 1 } },
            { t: "Inspire each other mutually", tCn: "互相激发", s: { muse: 3, creation: 1, romanticism: 1 } }
          ]},
        { ch: 3, chName: "MASTER / DOG DYNAMIC", chCn: "关系动态",
          q: "When your partner is lost:", qCn: "当伴侣迷茫时：",
          opts: [
            { t: "Make a plan for them", tCn: "帮她制定计划", s: { leader: 3, protector: 1, ambition: 1 } },
            { t: "Experience it with them", tCn: "陪她体验", s: { explorer: 2, loyalty: 2, romanticism: 1 } },
            { t: "Give them space to figure it out", tCn: "给她空间", s: { independence: 2, muse: 2, freedom: 1 } },
            { t: "Create a surprise that breaks the pattern", tCn: "制造惊喜打破困局", s: { muse: 3, creation: 1, rebellion: 1 } }
          ]},
        { ch: 3, chName: "MASTER / DOG DYNAMIC", chCn: "关系动态",
          q: "You feel most loved when someone:", qCn: "当有人____时，你感到最受爱：",
          opts: [
            { t: "Trusts your judgment completely", tCn: "完全信任你的判断", s: { leader: 2, ambition: 2, influence: 1 } },
            { t: "Shows you new worlds", tCn: "向你展示新世界", s: { explorer: 3, exploration: 1, cyber: 1 } },
            { t: "Takes care of you when you're broken", tCn: "在你崩溃时照顾你", s: { protector: 2, vulnerability: 2, loyalty: 1 } },
            { t: "Creates something inspired by you", tCn: "受你启发而创造", s: { muse: 3, creation: 1, romanticism: 1 } }
          ]},
        { ch: 3, chName: "MASTER / DOG DYNAMIC", chCn: "关系动态",
          q: "Power in a relationship should be:", qCn: "关系中的权力应该：",
          opts: [
            { t: "Clear — one leads, one follows", tCn: "清晰——一个引领，一个追随", s: { leader: 2, loyalty: 2, ambition: 1 } },
            { t: "Fluid — it shifts naturally", tCn: "流动——自然转换", s: { muse: 2, exploration: 2, freedom: 1 } },
            { t: "Equal — always balanced", tCn: "平等——始终平衡", s: { independence: 2, social: 1, protector: 1 } },
            { t: "Invisible — power is an illusion", tCn: "隐形——权力是幻觉", s: { rebellion: 2, independence: 1, darkness: 1 } }
          ]},
        { ch: 3, chName: "MASTER / DOG DYNAMIC", chCn: "关系动态",
          q: "You are drawn to people who are:", qCn: "你被____的人吸引：",
          opts: [
            { t: "Strong and decisive", tCn: "强大果断", s: { explorer: 2, vulnerability: 1, leader: 1 } },
            { t: "Mysterious and dark", tCn: "神秘黑暗", s: { darkness: 3, gothic: 1, desire: 1 } },
            { t: "Creative and chaotic", tCn: "有创造力且混乱", s: { muse: 2, creation: 2, rebellion: 1 } },
            { t: "Gentle and loyal", tCn: "温柔忠诚", s: { protector: 2, loyalty: 2, natural: 1 } }
          ]},
        { ch: 3, chName: "MASTER / DOG DYNAMIC", chCn: "关系动态",
          q: "When you commit to someone, you are:", qCn: "当你对某人承诺时，你是：",
          opts: [
            { t: "Fiercely loyal forever", tCn: "永远 fiercely 忠诚", s: { loyalty: 3, protector: 2, natural: 1 } },
            { t: "Loyal but need freedom", tCn: "忠诚但需要自由", s: { independence: 2, loyalty: 2, exploration: 1 } },
            { t: "Intense but easily bored", tCn: "强烈但容易厌倦", s: { desire: 2, exploration: 2, rebellion: 1 } },
            { t: "All-consuming — it becomes obsession", tCn: "吞噬一切——变成执念", s: { desire: 3, darkness: 2, gothic: 1 } }
          ]},
        { ch: 3, chName: "MASTER / DOG DYNAMIC", chCn: "关系动态",
          q: "Your ideal relationship dynamic is:", qCn: "你理想的关系动态是：",
          opts: [
            { t: "Mentor and protégé", tCn: "导师与学徒", s: { leader: 3, ambition: 1, influence: 1 } },
            { t: "Two wolves running together", tCn: "两头狼一起奔跑", s: { exploration: 2, independence: 2, natural: 1 } },
            { t: "Artist and muse", tCn: "艺术家与缪斯", s: { muse: 3, creation: 2, romanticism: 1 } },
            { t: "Protector and ward", tCn: "守护者与被守护者", s: { protector: 3, loyalty: 2, vulnerability: 1 } }
          ]},
        { ch: 3, chName: "MASTER / DOG DYNAMIC", chCn: "关系动态",
          q: "If your partner wanted to change you, you would:", qCn: "如果伴侣想改变你，你会：",
          opts: [
            { t: "Consider it seriously", tCn: "认真考虑", s: { loyalty: 2, protector: 1, vulnerability: 1 } },
            { t: "Refuse — I am who I am", tCn: "拒绝——我就是我", s: { independence: 3, rebellion: 2, darkness: 1 } },
            { t: "Leave immediately", tCn: "立刻离开", s: { independence: 2, freedom: 2, exploration: 1 } },
            { t: "Pretend to change, stay the same", tCn: "假装改变，保持原样", s: { darkness: 2, rebellion: 1, ambition: 1 } }
          ]},
        { ch: 3, chName: "MASTER / DOG DYNAMIC", chCn: "关系动态",
          q: "Loyalty to you means:", qCn: "对你来说忠诚意味着：",
          opts: [
            { t: "Staying no matter what", tCn: "无论如何都留下", s: { loyalty: 3, protector: 2, natural: 1 } },
            { t: "Honesty, not exclusivity", tCn: "诚实，而非排他", s: { independence: 2, freedom: 2, exploration: 1 } },
            { t: "Choosing each other every day", tCn: "每天选择彼此", s: { romanticism: 2, muse: 1, loyalty: 1 } },
            { t: "Never betraying the darkness you share", tCn: "永不背叛你们共享的黑暗", s: { darkness: 3, gothic: 1, desire: 1 } }
          ]},
        { ch: 3, chName: "MASTER / DOG DYNAMIC", chCn: "关系动态",
          q: "The worst thing a partner could do is:", qCn: "伴侣能做的最糟糕的事是：",
          opts: [
            { t: "Betray your trust", tCn: "背叛你的信任", s: { loyalty: 2, anger: 2, vulnerability: 1 } },
            { t: "Try to control you", tCn: "试图控制你", s: { independence: 3, rebellion: 2, freedom: 1 } },
            { t: "Become boring", tCn: "变得无聊", s: { exploration: 2, desire: 2, rebellion: 1 } },
            { t: "Not understand your work", tCn: "不理解你的作品", s: { creation: 2, independence: 1, ambition: 1 } }
          ]},

        /* ===== CHAPTER 4: AESTHETIC DNA (10) ===== */
        { ch: 4, chName: "AESTHETIC DNA", chCn: "审美基因",
          q: "Which color palette calls to you?", qCn: "哪种色彩组合在召唤你？",
          opts: [
            { t: "Black, silver, machine grey", tCn: "黑银机械灰", s: { industrial: 3, creation: 1, independence: 1 } },
            { t: "Blood red, black, bone white", tCn: "血红黑骨白", s: { gothic: 3, darkness: 1, romanticism: 1 } },
            { t: "Neon green, black, electric blue", tCn: "荧光绿黑电蓝", s: { cyber: 3, exploration: 1, rebellion: 1 } },
            { t: "Earth tones, moss green, amber", tCn: "大地色苔藓绿琥珀", s: { natural: 3, loyalty: 1, exploration: 1 } }
          ]},
        { ch: 4, chName: "AESTHETIC DNA", chCn: "审美基因",
          q: "Your ideal room has:", qCn: "你理想的房间有：",
          opts: [
            { t: "Exposed pipes and metal surfaces", tCn: "裸露管道和金属表面", s: { industrial: 3, creation: 1 } },
            { t: "Candlelight and dark wood", tCn: "烛光和深色木材", s: { gothic: 3, darkness: 1, romanticism: 1 } },
            { t: "LED strips and holographic displays", tCn: "LED灯带和全息显示", s: { cyber: 3, exploration: 1, creation: 1 } },
            { t: "Plants and raw stone walls", tCn: "植物和原始石墙", s: { natural: 3, independence: 1, loyalty: 1 } }
          ]},
        { ch: 4, chName: "AESTHETIC DNA", chCn: "审美基因",
          q: "Art should be:", qCn: "艺术应该是：",
          opts: [
            { t: "Beautiful", tCn: "漂亮的", s: { romanticism: 2, social: 1, natural: 1 } },
            { t: "Shocking", tCn: "震撼的", s: { rebellion: 2, influence: 1, cyber: 1 } },
            { t: "Disturbing", tCn: "诡异的", s: { darkness: 3, gothic: 1, creation: 1 } },
            { t: "True", tCn: "真实的", s: { independence: 2, creation: 1, industrial: 1 } }
          ]},
        { ch: 4, chName: "AESTHETIC DNA", chCn: "审美基因",
          q: "Pick a material:", qCn: "选一种材质：",
          opts: [
            { t: "Brushed steel", tCn: "拉丝钢", s: { industrial: 3, creation: 1 } },
            { t: "Aged marble", tCn: "老化大理石", s: { gothic: 2, loyalty: 1, natural: 1 } },
            { t: "Carbon fiber", tCn: "碳纤维", s: { cyber: 3, exploration: 1 } },
            { t: "Raw clay", tCn: "原矿泥土", s: { natural: 3, creation: 1, independence: 1 } }
          ]},
        { ch: 4, chName: "AESTHETIC DNA", chCn: "审美基因",
          q: "Which texture appeals to you?", qCn: "哪种质感吸引你？",
          opts: [
            { t: "Cold metal grating", tCn: "冰冷金属格栅", s: { industrial: 3, darkness: 1 } },
            { t: "Velvet and lace", tCn: "天鹅绒和蕾丝", s: { gothic: 3, romanticism: 1, desire: 1 } },
            { t: "Smooth glass and light", tCn: "光滑玻璃和光", s: { cyber: 3, exploration: 1 } },
            { t: "Rough bark and stone", tCn: "粗糙树皮和石头", s: { natural: 3, independence: 1 } }
          ]},
        { ch: 4, chName: "AESTHETIC DNA", chCn: "审美基因",
          q: "Your visual aesthetic is closest to:", qCn: "你的视觉审美最接近：",
          opts: [
            { t: "Brutalist architecture", tCn: "粗野主义建筑", s: { industrial: 3, rebellion: 1, darkness: 1 } },
            { t: "Gothic cathedral", tCn: "哥特大教堂", s: { gothic: 3, romanticism: 1, darkness: 1 } },
            { t: "Cyberpunk megacity", tCn: "赛博朋克巨型城市", s: { cyber: 3, exploration: 1, rebellion: 1 } },
            { t: "Overgrown ruins", tCn: "被植物吞没的废墟", s: { natural: 2, darkness: 1, gothic: 1 } }
          ]},
        { ch: 4, chName: "AESTHETIC DNA", chCn: "审美基因",
          q: "Choose a font:", qCn: "选一种字体：",
          opts: [
            { t: "Helvetica — clean and industrial", tCn: "Helvetica——干净工业", s: { industrial: 3, creation: 1 } },
            { t: "Blackletter — ancient and ornate", tCn: "黑体字——古老华丽", s: { gothic: 3, darkness: 1, loyalty: 1 } },
            { t: "Monospace — terminal green", tCn: "等宽字体——终端绿", s: { cyber: 3, exploration: 1, rebellion: 1 } },
            { t: "Handwritten — organic and messy", tCn: "手写体——有机而混乱", s: { natural: 2, creation: 1, muse: 1 } }
          ]},
        { ch: 4, chName: "AESTHETIC DNA", chCn: "审美基因",
          q: "Your ideal city looks like:", qCn: "你理想的城市看起来像：",
          opts: [
            { t: "Berlin — warehouses and concrete", tCn: "柏林——仓库和混凝土", s: { industrial: 3, rebellion: 1 } },
            { t: "Prague — spires and fog", tCn: "布拉格——尖塔和雾", s: { gothic: 3, darkness: 1, romanticism: 1 } },
            { t: "Tokyo — neon and density", tCn: "东京——霓虹和密度", s: { cyber: 3, exploration: 1, social: 1 } },
            { t: "Reykjavik — volcanic and vast", tCn: "雷克雅未克——火山和辽阔", s: { natural: 3, independence: 1, exploration: 1 } }
          ]},
        { ch: 4, chName: "AESTHETIC DNA", chCn: "审美基因",
          q: "Beauty is found in:", qCn: "美存在于：",
          opts: [
            { t: "Precision and function", tCn: "精确和功能", s: { industrial: 3, creation: 1, independence: 1 } },
            { t: "Decay and imperfection", tCn: "腐朽和不完美", s: { gothic: 2, darkness: 2, romanticism: 1 } },
            { t: "Speed and information", tCn: "速度和信息", s: { cyber: 3, exploration: 1, rebellion: 1 } },
            { t: "Growth and entropy", tCn: "生长和熵", s: { natural: 3, exploration: 1, creation: 1 } }
          ]},
        { ch: 4, chName: "AESTHETIC DNA", chCn: "审美基因",
          q: "Pick a pattern:", qCn: "选一种图案：",
          opts: [
            { t: "Grid — precise and repetitive", tCn: "网格——精确重复", s: { industrial: 2, creation: 1, loyalty: 1 } },
            { t: "Spiral — hypnotic and endless", tCn: "螺旋——催眠无尽", s: { gothic: 2, darkness: 1, desire: 1 } },
            { t: "Glitch — broken and shifting", tCn: "故障——破碎变化", s: { cyber: 3, rebellion: 2, exploration: 1 } },
            { t: "Fractal — organic and infinite", tCn: "分形——有机无限", s: { natural: 2, exploration: 2, creation: 1 } }
          ]},

        /* ===== CHAPTER 5: CULTURE GENOME (15) ===== */
        { ch: 5, chName: "CULTURE GENOME", chCn: "文化血统",
          q: "You'd spend 3 hours:", qCn: "你愿意花3小时：",
          opts: [
            { t: "Watching a blockbuster", tCn: "看商业大片", s: { social: 2, influence: 1, wealth: 1 } },
            { t: "Watching an experimental film", tCn: "看实验电影", s: { darkness: 2, creation: 1, gothic: 1 } },
            { t: "Researching an unfamiliar field", tCn: "研究一个陌生领域", s: { exploration: 3, creation: 1, cyber: 1 } },
            { t: "Listening to a full album in the dark", tCn: "在黑暗中听完整张专辑", s: { romanticism: 2, darkness: 1, independence: 1 } }
          ]},
        { ch: 5, chName: "CULTURE GENOME", chCn: "文化血统",
          q: "Pick a music genre:", qCn: "选一种音乐流派：",
          opts: [
            { t: "Industrial / Noise", tCn: "工业/噪音", s: { industrial: 2, darkness: 1, rebellion: 1 } },
            { t: "Goth / Darkwave", tCn: "哥特/暗潮", s: { gothic: 3, darkness: 1, romanticism: 1 } },
            { t: "Electronic / Synthwave", tCn: "电子/合成波", s: { cyber: 3, exploration: 1 } },
            { t: "Folk / Ambient", tCn: "民谣/氛围", s: { natural: 3, loyalty: 1, independence: 1 } }
          ]},
        { ch: 5, chName: "CULTURE GENOME", chCn: "文化血统",
          q: "Pick a film genre:", qCn: "选一种电影类型：",
          opts: [
            { t: "Horror", tCn: "恐怖", s: { darkness: 3, gothic: 1, desire: 1 } },
            { t: "Sci-fi", tCn: "科幻", s: { cyber: 2, exploration: 2, creation: 1 } },
            { t: "Art film", tCn: "艺术电影", s: { creation: 2, romanticism: 1, independence: 1 } },
            { t: "Nature documentary", tCn: "自然纪录片", s: { natural: 2, exploration: 1, loyalty: 1 } }
          ]},
        { ch: 5, chName: "CULTURE GENOME", chCn: "文化血统",
          q: "Pick a literature genre:", qCn: "选一种文学类型：",
          opts: [
            { t: "Cyberpunk", tCn: "赛博朋克", s: { cyber: 3, rebellion: 1, exploration: 1 } },
            { t: "Gothic horror", tCn: "哥特恐怖", s: { gothic: 3, darkness: 1, romanticism: 1 } },
            { t: "Philosophy", tCn: "哲学", s: { creation: 2, independence: 1, exploration: 1 } },
            { t: "Nature writing", tCn: "自然文学", s: { natural: 3, independence: 1, loyalty: 1 } }
          ]},
        { ch: 5, chName: "CULTURE GENOME", chCn: "文化血统",
          q: "Which era fascinates you most?", qCn: "哪个时代最让你着迷？",
          opts: [
            { t: "Industrial Revolution", tCn: "工业革命", s: { industrial: 3, creation: 1 } },
            { t: "Victorian Gothic", tCn: "维多利亚哥特", s: { gothic: 3, darkness: 1, romanticism: 1 } },
            { t: "Near future — 2050+", tCn: "近未来——2050+", s: { cyber: 3, exploration: 1, rebellion: 1 } },
            { t: "Pre-civilization", tCn: "文明之前", s: { natural: 3, independence: 1, exploration: 1 } }
          ]},
        { ch: 5, chName: "CULTURE GENOME", chCn: "文化血统",
          q: "Your go-to late night activity is:", qCn: "你深夜的固定活动是：",
          opts: [
            { t: "Building or fixing something", tCn: "建造或修理东西", s: { industrial: 2, creation: 2, independence: 1 } },
            { t: "Reading by candlelight", tCn: "烛光下阅读", s: { gothic: 2, romanticism: 1, independence: 1 } },
            { t: "Coding or exploring the web", tCn: "写代码或探索网络", s: { cyber: 3, exploration: 1, rebellion: 1 } },
            { t: "Walking in nature", tCn: "在自然中散步", s: { natural: 3, exploration: 1, independence: 1 } }
          ]},
        { ch: 5, chName: "CULTURE GENOME", chCn: "文化血统",
          q: "A book that changed you would be about:", qCn: "改变你的书会是关于：",
          opts: [
            { t: "How machines shape society", tCn: "机器如何塑造社会", s: { industrial: 2, creation: 1, influence: 1 } },
            { t: "The beauty of death and decay", tCn: "死亡与腐朽之美", s: { gothic: 3, darkness: 1, romanticism: 1 } },
            { t: "The future of consciousness", tCn: "意识的未来", s: { cyber: 3, exploration: 1, creation: 1 } },
            { t: "Returning to the wild", tCn: "回归荒野", s: { natural: 3, independence: 1, rebellion: 1 } }
          ]},
        { ch: 5, chName: "CULTURE GENOME", chCn: "文化血统",
          q: "Your cultural diet is mostly:", qCn: "你的文化摄入主要是：",
          opts: [
            { t: "Underground and obscure", tCn: "地下和小众", s: { rebellion: 3, darkness: 1, independence: 1 } },
            { t: "Classic and canonical", tCn: "经典和正典", s: { loyalty: 2, gothic: 1, influence: 1 } },
            { t: "Cutting-edge and experimental", tCn: "前沿和实验", s: { exploration: 2, cyber: 1, creation: 1 } },
            { t: "Diverse and eclectic", tCn: "多样和折衷", s: { exploration: 2, social: 1, muse: 1 } }
          ]},
        { ch: 5, chName: "CULTURE GENOME", chCn: "文化血统",
          q: "If you could only attend one event type forever:", qCn: "如果永远只能参加一种活动：",
          opts: [
            { t: "Maker fairs and tech expos", tCn: "创客展和科技博览会", s: { industrial: 2, creation: 1, social: 1 } },
            { t: "Underground art shows", tCn: "地下艺术展", s: { gothic: 2, darkness: 1, rebellion: 1 } },
            { t: "Hackathons and demoparties", tCn: "黑客松和演示派对", s: { cyber: 3, creation: 1, exploration: 1 } },
            { t: "Music festivals in forests", tCn: "森林音乐节", s: { natural: 2, social: 1, exploration: 1 } }
          ]},
        { ch: 5, chName: "CULTURE GENOME", chCn: "文化血统",
          q: "Which subculture do you feel most aligned with?", qCn: "你觉得自己最符合哪个亚文化？",
          opts: [
            { t: "Maker / Hacker", tCn: "创客/黑客", s: { industrial: 1, cyber: 1, creation: 2, rebellion: 1 } },
            { t: "Goth / Post-punk", tCn: "哥特/后朋克", s: { gothic: 3, darkness: 1, romanticism: 1 } },
            { t: "Cyberpunk / Vaporwave", tCn: "赛博朋克/蒸汽波", s: { cyber: 3, exploration: 1, rebellion: 1 } },
            { t: "Hippie / Eco-punk", tCn: "嬉皮/生态朋克", s: { natural: 3, independence: 1, rebellion: 1 } }
          ]},
        { ch: 5, chName: "CULTURE GENOME", chCn: "文化血统",
          q: "What do you collect?", qCn: "你收藏什么？",
          opts: [
            { t: "Tools and mechanical parts", tCn: "工具和机械零件", s: { industrial: 3, creation: 1 } },
            { t: "Oddities and antiques", tCn: "奇物和古董", s: { gothic: 3, darkness: 1, desire: 1 } },
            { t: "Data and digital artifacts", tCn: "数据和数字遗物", s: { cyber: 3, exploration: 1 } },
            { t: "Rocks, plants, natural specimens", tCn: "石头、植物、自然标本", s: { natural: 3, exploration: 1, loyalty: 1 } }
          ]},
        { ch: 5, chName: "CULTURE GENOME", chCn: "文化血统",
          q: "Your ideal venue is:", qCn: "你理想的场所是：",
          opts: [
            { t: "Abandoned factory", tCn: "废弃工厂", s: { industrial: 3, rebellion: 1, darkness: 1 } },
            { t: "Underground crypt", tCn: "地下墓穴", s: { gothic: 3, darkness: 2, romanticism: 1 } },
            { t: "Server room at 3 AM", tCn: "凌晨3点的服务器机房", s: { cyber: 3, independence: 1, creation: 1 } },
            { t: "Clearing in a deep forest", tCn: "密林深处的空地", s: { natural: 3, independence: 1, exploration: 1 } }
          ]},
        { ch: 5, chName: "CULTURE GENOME", chCn: "文化血统",
          q: "What's playing in your headphones right now?", qCn: "你的耳机里正在放什么？",
          opts: [
            { t: "Industrial metal", tCn: "工业金属", s: { industrial: 2, anger: 1, rebellion: 1 } },
            { t: "Dark ambient", tCn: "黑暗氛围", s: { gothic: 2, darkness: 1, romanticism: 1 } },
            { t: "Synthwave / IDM", tCn: "合成波/智能舞曲", s: { cyber: 3, exploration: 1 } },
            { t: "Field recordings", tCn: "田野录音", s: { natural: 2, exploration: 1, independence: 1 } }
          ]},
        { ch: 5, chName: "CULTURE GENOME", chCn: "文化血统",
          q: "Which cultural figure do you admire?", qCn: "你欣赏哪位文化人物？",
          opts: [
            { t: "Dieter Rams — less but better", tCn: "Dieter Rams——少即是好", s: { industrial: 3, creation: 1, independence: 1 } },
            { t: "Edgar Allan Poe — beautiful despair", tCn: "爱伦·坡——美丽的绝望", s: { gothic: 3, darkness: 1, romanticism: 1 } },
            { t: "William Gibson — prophet of the matrix", tCn: "威廉·吉布森——矩阵先知", s: { cyber: 3, exploration: 1, rebellion: 1 } },
            { t: "Henry David Thoreau — back to the wild", tCn: "梭罗——回归荒野", s: { natural: 3, independence: 1, rebellion: 1 } }
          ]},
        { ch: 5, chName: "CULTURE GENOME", chCn: "文化血统",
          q: "Your cultural identity is:", qCn: "你的文化身份是：",
          opts: [
            { t: "Builder — I make the tools", tCn: "建造者——我制造工具", s: { industrial: 2, creation: 2, legacy: 1 } },
            { t: "Archivist — I preserve the forgotten", tCn: "档案员——我保存被遗忘的", s: { gothic: 2, loyalty: 2, darkness: 1 } },
            { t: "Explorer — I find what's next", tCn: "探索者——我寻找下一个", s: { cyber: 2, exploration: 2, freedom: 1 } },
            { t: "Wanderer — I belong to the earth", tCn: "漫游者——我属于大地", s: { natural: 2, independence: 2, exploration: 1 } }
          ]},

        /* ===== CHAPTER 6: CREATOR PROFILE (10) ===== */
        { ch: 6, chName: "CREATOR PROFILE", chCn: "创造者属性",
          q: "You create because:", qCn: "你创造东西是因为：",
          opts: [
            { t: "I must express myself", tCn: "必须表达自己", s: { creation: 2, romanticism: 2, independence: 1 } },
            { t: "I want to solve problems", tCn: "想解决问题", s: { industrial: 2, creation: 2, influence: 1 } },
            { t: "I want recognition", tCn: "想获得认可", s: { ambition: 3, influence: 1, social: 1 } },
            { t: "I want to change the world", tCn: "想改变世界", s: { rebellion: 2, influence: 2, legacy: 1 } }
          ]},
        { ch: 6, chName: "CREATOR PROFILE", chCn: "创造者属性",
          q: "Your creative process is:", qCn: "你的创作方式是：",
          opts: [
            { t: "Long-term planning and iteration", tCn: "长期规划和迭代", s: { industrial: 2, loyalty: 1, creation: 1 } },
            { t: "Sudden bursts of inspiration", tCn: "突然的灵感爆发", s: { muse: 2, creation: 2, romanticism: 1 } },
            { t: "Collaborative and social", tCn: "合作和社交", s: { social: 3, muse: 1, influence: 1 } },
            { t: "Solo and obsessive", tCn: "独自和痴迷", s: { independence: 3, darkness: 1, creation: 1 } }
          ]},
        { ch: 6, chName: "CREATOR PROFILE", chCn: "创造者属性",
          q: "When you're deep in creation, you:", qCn: "深度创作时，你：",
          opts: [
            { t: "Forget to eat and sleep", tCn: "忘记吃饭和睡觉", s: { creation: 2, ambition: 1, desire: 1 } },
            { t: "Feel like a channel for something bigger", tCn: "感觉是更大事物的通道", s: { muse: 3, romanticism: 1, creation: 1 } },
            { t: "Become cold to everything else", tCn: "对其他一切变冷", s: { darkness: 2, independence: 2, creation: 1 } },
            { t: "Feel pure joy", tCn: "感到纯粹的快乐", s: { creation: 3, romanticism: 1, natural: 1 } }
          ]},
        { ch: 6, chName: "CREATOR PROFILE", chCn: "创造者属性",
          q: "Your biggest creative fear is:", qCn: "你最大的创作恐惧是：",
          opts: [
            { t: "Being derivative", tCn: "缺乏原创性", s: { rebellion: 2, independence: 1, creation: 1 } },
            { t: "Being misunderstood", tCn: "被误解", s: { vulnerability: 2, independence: 1, darkness: 1 } },
            { t: "Not finishing", tCn: "无法完成", s: { ambition: 2, vulnerability: 1, industrial: 1 } },
            { t: "It won't matter", tCn: "毫无意义", s: { legacy: 2, vulnerability: 1, influence: 1 } }
          ]},
        { ch: 6, chName: "CREATOR PROFILE", chCn: "创造者属性",
          q: "Your work is best described as:", qCn: "你的作品最好被描述为：",
          opts: [
            { t: "Functional and precise", tCn: "功能性和精确", s: { industrial: 3, creation: 1 } },
            { t: "Dark and atmospheric", tCn: "黑暗和氛围感", s: { gothic: 3, darkness: 1, romanticism: 1 } },
            { t: "Experimental and boundary-pushing", tCn: "实验和突破边界", s: { cyber: 2, rebellion: 2, creation: 1 } },
            { t: "Organic and intuitive", tCn: "有机和直觉", s: { natural: 2, muse: 1, creation: 1 } }
          ]},
        { ch: 6, chName: "CREATOR PROFILE", chCn: "创造者属性",
          q: "Feedback on your work:", qCn: "对你作品的反馈：",
          opts: [
            { t: "I crave it", tCn: "我渴望反馈", s: { social: 2, ambition: 1, influence: 1 } },
            { t: "I ignore most of it", tCn: "我忽略大部分", s: { independence: 3, darkness: 1, creation: 1 } },
            { t: "I only trust a few opinions", tCn: "我只信任少数人的意见", s: { loyalty: 2, independence: 1, creation: 1 } },
            { t: "I use it as fuel to improve", tCn: "我把它当作改进的燃料", s: { ambition: 2, creation: 1, industrial: 1 } }
          ]},
        { ch: 6, chName: "CREATOR PROFILE", chCn: "创造者属性",
          q: "When you see someone else's great work, you feel:", qCn: "看到别人的伟大作品时，你感到：",
          opts: [
            { t: "Inspired and energized", tCn: "受到启发和充满能量", s: { muse: 2, exploration: 1, creation: 1 } },
            { t: "Jealous and motivated", tCn: "嫉妒和被激励", s: { ambition: 3, anger: 1, creation: 1 } },
            { t: "Calm appreciation", tCn: "平静的欣赏", s: { loyalty: 2, natural: 1, creation: 1 } },
            { t: "A dark urge to do better", tCn: "做得更好的黑暗冲动", s: { darkness: 2, ambition: 1, rebellion: 1 } }
          ]},
        { ch: 6, chName: "CREATOR PROFILE", chCn: "创造者属性",
          q: "The best work is created:", qCn: "最好的作品诞生于：",
          opts: [
            { t: "Through discipline and routine", tCn: "通过纪律和日常", s: { industrial: 2, loyalty: 1, creation: 1 } },
            { t: "Through pain and suffering", tCn: "通过痛苦和折磨", s: { darkness: 3, romanticism: 1, creation: 1 } },
            { t: "Through experimentation", tCn: "通过实验", s: { cyber: 2, exploration: 1, rebellion: 1 } },
            { t: "Through connection with nature", tCn: "通过与自然的连接", s: { natural: 3, creation: 1, independence: 1 } }
          ]},
        { ch: 6, chName: "CREATOR PROFILE", chCn: "创造者属性",
          q: "Your relationship with your work is:", qCn: "你与作品的关系是：",
          opts: [
            { t: "It's my child — I nurture it", tCn: "它是我的孩子——我培育它", s: { protector: 2, creation: 2, loyalty: 1 } },
            { t: "It's my weapon — I wield it", tCn: "它是我的武器——我挥舞它", s: { rebellion: 2, influence: 1, darkness: 1 } },
            { t: "It's my escape — I disappear into it", tCn: "它是我的逃离——我消失其中", s: { independence: 2, exploration: 1, creation: 1 } },
            { t: "It's my legacy — I leave it behind", tCn: "它是我的遗产——我留下它", s: { legacy: 3, creation: 1, ambition: 1 } }
          ]},
        { ch: 6, chName: "CREATOR PROFILE", chCn: "创造者属性",
          q: "If you couldn't create, you would:", qCn: "如果不能创造，你会：",
          opts: [
            { t: "Find another way to build", tCn: "找到另一种建造方式", s: { industrial: 2, creation: 2, independence: 1 } },
            { t: "Slowly die inside", tCn: "在内部慢慢死去", s: { darkness: 2, vulnerability: 2, romanticism: 1 } },
            { t: "Channel energy into exploring", tCn: "将能量转向探索", s: { exploration: 3, cyber: 1, freedom: 1 } },
            { t: "Return to nature and observe", tCn: "回归自然并观察", s: { natural: 2, independence: 1, exploration: 1 } }
          ]},

        /* ===== CHAPTER 7: LIFESTYLE PATTERN (8) ===== */
        { ch: 7, chName: "LIFESTYLE PATTERN", chCn: "生活模式",
          q: "Your ideal weekend is:", qCn: "你理想的周末是：",
          opts: [
            { t: "Parties and social events", tCn: "派对和社交活动", s: { social: 3, influence: 1, leader: 1 } },
            { t: "Travel to somewhere new", tCn: "去新的地方旅行", s: { exploration: 3, freedom: 1, rebellion: 1 } },
            { t: "Making work in the studio", tCn: "在工作室创作", s: { creation: 3, independence: 1, industrial: 1 } },
            { t: "Home alone, learning", tCn: "独自在家学习", s: { independence: 3, creation: 1, cyber: 1 } }
          ]},
        { ch: 7, chName: "LIFESTYLE PATTERN", chCn: "生活模式",
          q: "At 3 AM, you are usually:", qCn: "凌晨3点，你通常在：",
          opts: [
            { t: "Asleep", tCn: "睡觉", s: { loyalty: 1, natural: 1, protector: 1 } },
            { t: "Working", tCn: "工作", s: { creation: 2, ambition: 1, industrial: 1 } },
            { t: "Thinking about existence", tCn: "思考人生", s: { darkness: 2, romanticism: 1, independence: 1 } },
            { t: "Exploring the city", tCn: "探索城市", s: { exploration: 3, rebellion: 1, gothic: 1 } }
          ]},
        { ch: 7, chName: "LIFESTYLE PATTERN", chCn: "生活模式",
          q: "Your living space is:", qCn: "你的居住空间是：",
          opts: [
            { t: "Minimal and organized", tCn: "极简和有序", s: { industrial: 2, loyalty: 1, creation: 1 } },
            { t: "Dark and atmospheric", tCn: "黑暗和氛围感", s: { gothic: 3, darkness: 1, romanticism: 1 } },
            { t: "Full of screens and tech", tCn: "满是屏幕和科技", s: { cyber: 3, exploration: 1 } },
            { t: "Surrounded by plants", tCn: "被植物环绕", s: { natural: 3, loyalty: 1, independence: 1 } }
          ]},
        { ch: 7, chName: "LIFESTYLE PATTERN", chCn: "生活模式",
          q: "Your morning routine is:", qCn: "你的晨间习惯是：",
          opts: [
            { t: "Disciplined and structured", tCn: "有纪律和结构化", s: { industrial: 2, loyalty: 1, ambition: 1 } },
            { t: "Slow and contemplative", tCn: "缓慢和沉思", s: { gothic: 1, romanticism: 1, independence: 1 } },
            { t: "Driven by data and optimization", tCn: "数据驱动和优化", s: { cyber: 2, creation: 1, ambition: 1 } },
            { t: "Nonexistent — I follow natural rhythms", tCn: "不存在——我跟随自然节奏", s: { natural: 2, independence: 1, freedom: 1 } }
          ]},
        { ch: 7, chName: "LIFESTYLE PATTERN", chCn: "生活模式",
          q: "How do you handle money?", qCn: "你如何处理金钱？",
          opts: [
            { t: "Save and invest carefully", tCn: "谨慎储蓄和投资", s: { wealth: 3, loyalty: 1, protector: 1 } },
            { t: "Spend on experiences", tCn: "花在体验上", s: { exploration: 2, desire: 1, freedom: 1 } },
            { t: "Spend on tools and materials", tCn: "花在工具和材料上", s: { creation: 2, industrial: 1, legacy: 1 } },
            { t: "Money is irrelevant — I need freedom", tCn: "金钱无关紧要——我需要自由", s: { freedom: 3, independence: 1, rebellion: 1 } }
          ]},
        { ch: 7, chName: "LIFESTYLE PATTERN", chCn: "生活模式",
          q: "Your physical health is maintained through:", qCn: "你通过什么保持身体健康：",
          opts: [
            { t: "Gym and structured workouts", tCn: "健身房和结构化训练", s: { industrial: 2, ambition: 1, discipline: 1 } },
            { t: "Dancing and movement", tCn: "舞蹈和运动", s: { romanticism: 2, social: 1, muse: 1 } },
            { t: "Walking and exploring", tCn: "步行和探索", s: { exploration: 2, natural: 1, independence: 1 } },
            { t: "I neglect it for my work", tCn: "为了工作而忽视", s: { creation: 2, darkness: 1, ambition: 1 } }
          ]},
        { ch: 7, chName: "LIFESTYLE PATTERN", chCn: "生活模式",
          q: "Your social circle is:", qCn: "你的社交圈是：",
          opts: [
            { t: "Large and active", tCn: "庞大而活跃", s: { social: 3, influence: 1, leader: 1 } },
            { t: "Small and dark", tCn: "小而黑暗", s: { darkness: 2, loyalty: 2, gothic: 1 } },
            { t: "Online and distributed", tCn: "线上和分散", s: { cyber: 2, exploration: 1, independence: 1 } },
            { t: "Almost nonexistent", tCn: "几乎不存在", s: { independence: 3, creation: 1, natural: 1 } }
          ]},
        { ch: 7, chName: "LIFESTYLE PATTERN", chCn: "生活模式",
          q: "Your relationship with time is:", qCn: "你与时间的关系是：",
          opts: [
            { t: "I manage it ruthlessly", tCn: "我无情地管理它", s: { industrial: 2, ambition: 1, wealth: 1 } },
            { t: "Time is a circle — I move in cycles", tCn: "时间是圆——我在循环中移动", s: { gothic: 1, romanticism: 1, natural: 1 } },
            { t: "Time is data — I track everything", tCn: "时间是数据——我追踪一切", s: { cyber: 2, creation: 1, ambition: 1 } },
            { t: "Time doesn't exist in nature", tCn: "时间在自然中不存在", s: { natural: 2, independence: 1, freedom: 1 } }
          ]},

        /* ===== CHAPTER 8: VALUE SYSTEM (10) ===== */
        { ch: 8, chName: "VALUE SYSTEM", chCn: "价值系统",
          q: "Success means:", qCn: "成功意味着：",
          opts: [
            { t: "Wealth", tCn: "财富", s: { wealth: 3, influence: 1, ambition: 1 } },
            { t: "Freedom", tCn: "自由", s: { freedom: 3, independence: 1, exploration: 1 } },
            { t: "Influence", tCn: "影响力", s: { influence: 3, ambition: 1, social: 1 } },
            { t: "Creating lasting work", tCn: "创造持久作品", s: { legacy: 3, creation: 1, independence: 1 } }
          ]},
        { ch: 8, chName: "VALUE SYSTEM", chCn: "价值系统",
          q: "If everyone forgot you, you'd want to leave:", qCn: "如果所有人忘记你，你想留下：",
          opts: [
            { t: "Wealth for descendants", tCn: "给后代的财富", s: { wealth: 2, protector: 2, loyalty: 1 } },
            { t: "Works that outlive you", tCn: "比你更长命的作品", s: { legacy: 3, creation: 1, romanticism: 1 } },
            { t: "Ideas that change minds", tCn: "改变观念的思想", s: { influence: 2, creation: 1, ambition: 1 } },
            { t: "Memories in those you loved", tCn: "你爱之人记忆中的你", s: { loyalty: 2, romanticism: 1, vulnerability: 1 } }
          ]},
        { ch: 8, chName: "VALUE SYSTEM", chCn: "价值系统",
          q: "You would die for:", qCn: "你愿意为____而死：",
          opts: [
            { t: "Your people", tCn: "你的人", s: { loyalty: 3, protector: 2, vulnerability: 1 } },
            { t: "Your art", tCn: "你的艺术", s: { creation: 3, legacy: 1, romanticism: 1 } },
            { t: "Your freedom", tCn: "你的自由", s: { freedom: 3, independence: 1, rebellion: 1 } },
            { t: "An idea", tCn: "一个理念", s: { influence: 2, ambition: 1, rebellion: 1 } }
          ]},
        { ch: 8, chName: "VALUE SYSTEM", chCn: "价值系统",
          q: "Power is:", qCn: "权力是：",
          opts: [
            { t: "A tool to do good", tCn: "行善的工具", s: { leader: 2, protector: 1, influence: 1 } },
            { t: "A game I play to win", tCn: "我玩来赢的游戏", s: { ambition: 3, influence: 1, wealth: 1 } },
            { t: "An illusion I reject", tCn: "我拒绝的幻觉", s: { rebellion: 2, independence: 1, freedom: 1 } },
            { t: "Something that corrupts", tCn: "腐蚀人的东西", s: { darkness: 2, independence: 1, natural: 1 } }
          ]},
        { ch: 8, chName: "VALUE SYSTEM", chCn: "价值系统",
          q: "The most important thing in life is:", qCn: "人生中最重要的东西是：",
          opts: [
            { t: "Security", tCn: "安全感", s: { wealth: 2, protector: 1, loyalty: 1 } },
            { t: "Experience", tCn: "体验", s: { exploration: 2, desire: 1, freedom: 1 } },
            { t: "Creation", tCn: "创造", s: { creation: 3, legacy: 1, independence: 1 } },
            { t: "Connection", tCn: "连接", s: { social: 2, loyalty: 1, romanticism: 1 } }
          ]},
        { ch: 8, chName: "VALUE SYSTEM", chCn: "价值系统",
          q: "You believe the universe is:", qCn: "你认为宇宙是：",
          opts: [
            { t: "A machine to be understood", tCn: "需要被理解的机器", s: { industrial: 2, creation: 1, cyber: 1 } },
            { t: "A dark and beautiful mystery", tCn: "黑暗而美丽的谜", s: { gothic: 2, darkness: 1, romanticism: 1 } },
            { t: "A simulation", tCn: "模拟", s: { cyber: 3, exploration: 1, rebellion: 1 } },
            { t: "Alive and conscious", tCn: "活着和有意识的", s: { natural: 3, exploration: 1, muse: 1 } }
          ]},
        { ch: 8, chName: "VALUE SYSTEM", chCn: "价值系统",
          q: "Rules of society are:", qCn: "社会规则是：",
          opts: [
            { t: "Necessary for order", tCn: "秩序所需", s: { loyalty: 2, protector: 1, wealth: 1 } },
            { t: "Meant to be subverted", tCn: "需要被颠覆", s: { rebellion: 3, independence: 1, darkness: 1 } },
            { t: "Data points to optimize around", tCn: "需要优化的数据点", s: { cyber: 2, ambition: 1, exploration: 1 } },
            { t: "Irrelevant to natural law", tCn: "与自然法则无关", s: { natural: 2, independence: 1, freedom: 1 } }
          ]},
        { ch: 8, chName: "VALUE SYSTEM", chCn: "价值系统",
          q: "What you value most in others:", qCn: "你最看重他人什么：",
          opts: [
            { t: "Loyalty", tCn: "忠诚", s: { loyalty: 3, protector: 1, natural: 1 } },
            { t: "Originality", tCn: "原创性", s: { creation: 2, rebellion: 1, independence: 1 } },
            { t: "Intelligence", tCn: "智慧", s: { cyber: 1, creation: 1, exploration: 1 } },
            { t: "Authenticity", tCn: "真实性", s: { independence: 2, darkness: 1, natural: 1 } }
          ]},
        { ch: 8, chName: "VALUE SYSTEM", chCn: "价值系统",
          q: "If you had unlimited resources, you would:", qCn: "如果有无限资源，你会：",
          opts: [
            { t: "Build something monumental", tCn: "建造不朽之物", s: { industrial: 2, legacy: 2, creation: 1 } },
            { t: "Disappear into beauty", tCn: "消失在美中", s: { gothic: 2, romanticism: 2, darkness: 1 } },
            { t: "Fund the future", tCn: "投资未来", s: { cyber: 2, influence: 1, ambition: 1 } },
            { t: "Buy land and go feral", tCn: "买地回归野性", s: { natural: 3, independence: 1, freedom: 1 } }
          ]},
        { ch: 8, chName: "VALUE SYSTEM", chCn: "价值系统",
          q: "Your relationship with death is:", qCn: "你与死亡的关系是：",
          opts: [
            { t: "I don't think about it", tCn: "我不去想", s: { wealth: 1, social: 1, protector: 1 } },
            { t: "It gives life meaning", tCn: "它赋予生命意义", s: { gothic: 2, romanticism: 1, legacy: 1 } },
            { t: "I plan to outlive it — technology", tCn: "我计划用科技超越它", s: { cyber: 3, ambition: 1, rebellion: 1 } },
            { t: "It's natural — I accept it", tCn: "它是自然的——我接受", s: { natural: 2, loyalty: 1, independence: 1 } }
          ]},

        /* ===== CHAPTER 9: SHADOW SELF (8) ===== */
        { ch: 9, chName: "SHADOW SELF", chCn: "阴影人格",
          q: "What you hide most is:", qCn: "你隐藏最多的是：",
          opts: [
            { t: "Ambition", tCn: "野心", s: { ambition: 3, influence: 1, darkness: 1 } },
            { t: "Vulnerability", tCn: "脆弱", s: { vulnerability: 3, romanticism: 1, loyalty: 1 } },
            { t: "Anger", tCn: "愤怒", s: { anger: 3, rebellion: 1, darkness: 1 } },
            { t: "Desire", tCn: "欲望", s: { desire: 3, darkness: 1, gothic: 1 } }
          ]},
        { ch: 9, chName: "SHADOW SELF", chCn: "阴影人格",
          q: "Your danger level is:", qCn: "你认为自己的危险性：",
          opts: [
            { t: "Low — I'm safe", tCn: "低——我很安全", s: { loyalty: 2, protector: 1, natural: 1 } },
            { t: "Unpredictable", tCn: "不可预测", s: { darkness: 2, rebellion: 1, exploration: 1 } },
            { t: "I get obsessed easily", tCn: "容易沉迷", s: { desire: 2, creation: 1, ambition: 1 } },
            { t: "I can go to extremes", tCn: "容易走极端", s: { darkness: 3, anger: 1, rebellion: 1 } }
          ]},
        { ch: 9, chName: "SHADOW SELF", chCn: "阴影人格",
          q: "Your darkest thought is about:", qCn: "你最黑暗的想法关于：",
          opts: [
            { t: "Power and control", tCn: "权力和控制", s: { ambition: 3, leader: 1, darkness: 1 } },
            { t: "Being unlovable", tCn: "不值得被爱", s: { vulnerability: 3, romanticism: 1, gothic: 1 } },
            { t: "Destroying what I build", tCn: "摧毁我建造的", s: { anger: 2, darkness: 2, rebellion: 1 } },
            { t: "Losing myself in pleasure", tCn: "在快感中迷失", s: { desire: 3, darkness: 1, gothic: 1 } }
          ]},
        { ch: 9, chName: "SHADOW SELF", chCn: "阴影人格",
          q: "When no one is watching, you:", qCn: "没人看到时，你：",
          opts: [
            { t: "Work on secret projects", tCn: "做秘密项目", s: { creation: 2, independence: 1, ambition: 1 } },
            { t: "Stare into the dark", tCn: "凝视黑暗", s: { darkness: 3, gothic: 1, romanticism: 1 } },
            { t: "Go down internet rabbit holes", tCn: "在网上深挖", s: { cyber: 2, exploration: 1, desire: 1 } },
            { t: "Walk alone in nature", tCn: "独自在自然中行走", s: { natural: 2, independence: 1, exploration: 1 } }
          ]},
        { ch: 9, chName: "SHADOW SELF", chCn: "阴影人格",
          q: "The part of yourself you dislike most is:", qCn: "你最不喜欢自己的部分是：",
          opts: [
            { t: "My need for validation", tCn: "对认可的渴望", s: { vulnerability: 2, social: 1, ambition: 1 } },
            { t: "My coldness", tCn: "我的冷漠", s: { darkness: 2, independence: 1, anger: 1 } },
            { t: "My impulsiveness", tCn: "我的冲动", s: { desire: 2, rebellion: 1, anger: 1 } },
            { t: "My fear", tCn: "我的恐惧", s: { vulnerability: 2, loyalty: 1, protector: 1 } }
          ]},
        { ch: 9, chName: "SHADOW SELF", chCn: "阴影人格",
          q: "Your relationship with destruction is:", qCn: "你与毁灭的关系是：",
          opts: [
            { t: "I build, never destroy", tCn: "我建造，从不毁灭", s: { creation: 2, industrial: 1, loyalty: 1 } },
            { t: "Destruction is creation", tCn: "毁灭即是创造", s: { darkness: 3, rebellion: 1, gothic: 1 } },
            { t: "I destroy data, not things", tCn: "我摧毁数据，不是物体", s: { cyber: 2, rebellion: 1, anger: 1 } },
            { t: "Nature destroys and renews", tCn: "自然毁灭又更新", s: { natural: 2, exploration: 1, independence: 1 } }
          ]},
        { ch: 9, chName: "SHADOW SELF", chCn: "阴影人格",
          q: "What addiction are you most susceptible to?", qCn: "你最容易上瘾的是什么？",
          opts: [
            { t: "Work", tCn: "工作", s: { creation: 2, ambition: 1, industrial: 1 } },
            { t: "A person", tCn: "一个人", s: { desire: 3, romanticism: 1, vulnerability: 1 } },
            { t: "Information", tCn: "信息", s: { cyber: 2, exploration: 1, desire: 1 } },
            { t: "Solitude", tCn: "独处", s: { independence: 2, darkness: 1, natural: 1 } }
          ]},
        { ch: 9, chName: "SHADOW SELF", chCn: "阴影人格",
          q: "If your shadow could speak, it would say:", qCn: "如果你的阴影能说话，它会说：",
          opts: [
            { t: "Take what's yours", tCn: "拿走属于你的", s: { ambition: 3, anger: 1, leader: 1 } },
            { t: "They'll leave you", tCn: "他们会离开你", s: { vulnerability: 3, darkness: 1, gothic: 1 } },
            { t: "Burn it all down", tCn: "把一切烧掉", s: { anger: 3, rebellion: 1, darkness: 1 } },
            { t: "More — never enough", tCn: "更多——永远不够", s: { desire: 3, ambition: 1, darkness: 1 } }
          ]},

        /* ===== CHAPTER 10: DEEP DIVE (9) ===== */
        { ch: 10, chName: "DEEP DIVE", chCn: "随机深挖",
          q: "You find a door in a wall you've seen a thousand times. You:", qCn: "你在看过千次的墙上发现一扇门。你：",
          opts: [
            { t: "Open it immediately", tCn: "立刻打开", s: { exploration: 3, rebellion: 1, cyber: 1 } },
            { t: "Observe it for days first", tCn: "先观察几天", s: { darkness: 2, independence: 1, gothic: 1 } },
            { t: "Research its origin", tCn: "研究它的来历", s: { creation: 2, industrial: 1, loyalty: 1 } },
            { t: "Listen at the door", tCn: "贴门倾听", s: { desire: 2, darkness: 1, romanticism: 1 } }
          ]},
        { ch: 10, chName: "DEEP DIVE", chCn: "随机深挖",
          q: "A stranger hands you a sealed envelope. Inside is:", qCn: "陌生人递给你一个密封信封。里面是：",
          opts: [
            { t: "A map to something lost", tCn: "通往失落之物的地图", s: { exploration: 2, gothic: 1, natural: 1 } },
            { t: "A photograph of you from the future", tCn: "你未来的照片", s: { cyber: 2, darkness: 1, romanticism: 1 } },
            { t: "Blueprints for a machine", tCn: "一台机器的蓝图", s: { industrial: 3, creation: 1, ambition: 1 } },
            { t: "A single seed", tCn: "一粒种子", s: { natural: 3, loyalty: 1, muse: 1 } }
          ]},
        { ch: 10, chName: "DEEP DIVE", chCn: "随机深挖",
          q: "You're offered one choice — you can only keep one:", qCn: "你只能保留一个：",
          opts: [
            { t: "All your memories", tCn: "所有记忆", s: { loyalty: 2, romanticism: 1, gothic: 1 } },
            { t: "All your skills", tCn: "所有技能", s: { industrial: 2, creation: 1, ambition: 1 } },
            { t: "All your connections", tCn: "所有人脉", s: { social: 2, influence: 1, leader: 1 } },
            { t: "Absolute freedom", tCn: "绝对的自由", s: { freedom: 3, independence: 1, exploration: 1 } }
          ]},
        { ch: 10, chName: "DEEP DIVE", chCn: "随机深挖",
          q: "The last sound you'd want to hear is:", qCn: "你想听到的最后一个声音是：",
          opts: [
            { t: "A machine powering down", tCn: "机器关闭的声音", s: { industrial: 2, creation: 1, loyalty: 1 } },
            { t: "A cathedral organ", tCn: "大教堂管风琴", s: { gothic: 3, darkness: 1, romanticism: 1 } },
            { t: "Static and code", tCn: "静电和代码", s: { cyber: 3, exploration: 1, rebellion: 1 } },
            { t: "Wind through trees", tCn: "穿过树林的风", s: { natural: 3, independence: 1, loyalty: 1 } }
          ]},
        { ch: 10, chName: "DEEP DIVE", chCn: "随机深挖",
          q: "If you could be one, you'd be:", qCn: "如果能成为其一，你会是：",
          opts: [
            { t: "The architect of a new world", tCn: "新世界的建筑师", s: { industrial: 2, ambition: 2, leader: 1 } },
            { t: "The keeper of a forgotten archive", tCn: "被遗忘档案的守护者", s: { gothic: 2, loyalty: 2, darkness: 1 } },
            { t: "The ghost in the machine", tCn: "机器中的幽灵", s: { cyber: 3, independence: 1, rebellion: 1 } },
            { t: "The wolf in the deep forest", tCn: "密林深处的狼", s: { natural: 3, independence: 1, protector: 1 } }
          ]},
        { ch: 10, chName: "DEEP DIVE", chCn: "随机深挖",
          q: "You wake up in a world where everyone is identical. You:", qCn: "你在一个所有人都一模一样的世界醒来。你：",
          opts: [
            { t: "Build something to stand out", tCn: "建造引人注目的东西", s: { creation: 2, industrial: 1, rebellion: 1 } },
            { t: "Seek the underground", tCn: "寻找地下世界", s: { darkness: 2, gothic: 1, rebellion: 1 } },
            { t: "Hack the system", tCn: "黑入系统", s: { cyber: 3, rebellion: 1, exploration: 1 } },
            { t: "Leave the city for the wild", tCn: "离开城市去荒野", s: { natural: 2, independence: 2, freedom: 1 } }
          ]},
        { ch: 10, chName: "DEEP DIVE", chCn: "随机深挖",
          q: "Your last meal would be:", qCn: "你的最后一餐是：",
          opts: [
            { t: "Something you cooked yourself", tCn: "你自己做的", s: { creation: 2, industrial: 1, independence: 1 } },
            { t: "Wine and bread, like a ritual", tCn: "酒和面包，像仪式", s: { gothic: 2, romanticism: 1, loyalty: 1 } },
            { t: "Something you've never tried", tCn: "你从未尝试的", s: { exploration: 2, cyber: 1, desire: 1 } },
            { t: "Something from the earth, raw", tCn: "来自大地的，生的", s: { natural: 3, independence: 1, exploration: 1 } }
          ]},
        { ch: 10, chName: "DEEP DIVE", chCn: "随机深挖",
          q: "You're given one word to carve into stone. It is:", qCn: "给你一个词刻在石头上。它是：",
          opts: [
            { t: "BUILD", tCn: "建造", s: { industrial: 3, creation: 1, legacy: 1 } },
            { t: "REMEMBER", tCn: "记住", s: { gothic: 2, loyalty: 2, romanticism: 1 } },
            { t: "BECOME", tCn: "成为", s: { cyber: 2, exploration: 1, ambition: 1 } },
            { t: "GROW", tCn: "生长", s: { natural: 3, independence: 1, muse: 1 } }
          ]},
        { ch: 10, chName: "DEEP DIVE", chCn: "随机深挖",
          q: "The question you're most afraid to answer is:", qCn: "你最害怕回答的问题是：",
          opts: [
            { t: "What do you actually want?", tCn: "你到底想要什么？", s: { desire: 2, vulnerability: 1, ambition: 1 } },
            { t: "Who are you without your work?", tCn: "没有作品的你是谁？", s: { vulnerability: 2, independence: 1, creation: 1 } },
            { t: "What would you do with no limits?", tCn: "没有限制你会做什么？", s: { darkness: 2, rebellion: 1, desire: 1 } },
            { t: "Are you truly free?", tCn: "你真的自由吗？", s: { freedom: 2, independence: 1, vulnerability: 1 } }
          ]}
    ];

    /* ================================================================
       ARCHETYPES
       ================================================================ */
    const ARCHETYPES = [
        {
            id: 'romantic_machine',
            name: 'THE ROMANTIC MACHINE DOG',
            nameCn: '机械浪漫犬',
            desc: '> TRAIT: PRECISION + EMOTION / OUTPUT: BRIDGE-TYPE / HABITAT: DARKNESS',
            descCn: '> 特质：精确+情感 / 输出：桥梁型 / 习性：黑暗中建造',
            match: 'THE DARK CURATOR',
            matchCn: '黑暗策展犬',
            conditions: { creation: 'high', industrial: 'high', romanticism: 'mid' }
        },
        {
            id: 'dark_curator',
            name: 'THE DARK CURATOR',
            nameCn: '黑暗策展犬',
            desc: '> TRAIT: ARCHIVE-OBSESSIVE / OUTPUT: CURATOR-TYPE / LOG: FINDS VALUE IN DISCARD',
            descCn: '> 特质：档案偏执 / 输出：策展型 / 日志：于遗弃中发现价值',
            match: 'THE ROMANTIC MACHINE DOG',
            matchCn: '机械浪漫犬',
            conditions: { darkness: 'high', gothic: 'high', loyalty: 'mid' }
        },
        {
            id: 'nocturnal_explorer',
            name: 'THE NOCTURNAL EXPLORER',
            nameCn: '夜行探索犬',
            desc: '> TRAIT: NOCTURNAL + EXPLORATORY / OUTPUT: SCOUT-TYPE / HABITAT: NIGHT',
            descCn: '> 特质：夜行+探索 / 输出：侦察型 / 习性：夜间活动',
            match: 'THE GHOST ARCHITECT',
            matchCn: '幽灵建筑师',
            conditions: { exploration: 'high', darkness: 'high', cyber: 'mid' }
        },
        {
            id: 'ghost_architect',
            name: 'THE GHOST ARCHITECT',
            nameCn: '幽灵建筑师',
            desc: '> TRAIT: INDEPENDENT + STRUCTURAL / OUTPUT: ARCHITECT-TYPE / LOG: BUILDS WITHOUT REQUEST',
            descCn: '> 特质：独立+结构 / 输出：建筑型 / 日志：无人请求亦建造',
            match: 'THE NOCTURNAL EXPLORER',
            matchCn: '夜行探索犬',
            conditions: { independence: 'high', creation: 'high', industrial: 'mid' }
        },
        {
            id: 'blood_poet',
            name: 'THE BLOOD POET',
            nameCn: '血液诗人',
            desc: '> TRAIT: EMOTIONAL + GOTHIC / OUTPUT: CONFESSION-TYPE / LOG: BLEEDS ON PAGE',
            descCn: '> 特质：情感+哥特 / 输出：忏悔型 / 日志：纸页流血',
            match: 'THE FERAL MUSE',
            matchCn: '野性缪斯',
            conditions: { romanticism: 'high', gothic: 'high', rebellion: 'mid' }
        },
        {
            id: 'cyber_shaman',
            name: 'THE CYBER SHAMAN',
            nameCn: '赛博萨满',
            desc: '> TRAIT: PATTERN-RECOGNITION + TECH / OUTPUT: ORACLE-TYPE / LOG: READS NOISE',
            descCn: '> 特质：模式识别+技术 / 输出：神谕型 / 日志：读取噪声',
            match: 'THE WILD SCHOLAR',
            matchCn: '野蛮学者',
            conditions: { creation: 'high', cyber: 'high', exploration: 'mid' }
        },
        {
            id: 'wild_scholar',
            name: 'THE WILD SCHOLAR',
            nameCn: '野蛮学者',
            desc: '> TRAIT: EARTH-BASED + HUNTER / OUTPUT: SCHOLAR-TYPE / HABITAT: FOREST',
            descCn: '> 特质：大地型+猎手 / 输出：学者型 / 习性：森林',
            match: 'THE CYBER SHAMAN',
            matchCn: '赛博萨满',
            conditions: { exploration: 'high', natural: 'high', independence: 'mid' }
        },
        {
            id: 'broken_god',
            name: 'THE BROKEN GOD',
            nameCn: '破碎之神',
            desc: '> TRAIT: AMBITIOUS + DARK / OUTPUT: PROPHET-TYPE / LOG: REMAKES WORLD',
            descCn: '> 特质：野心+黑暗 / 输出：先知型 / 日志：重塑世界',
            match: 'THE HOLLOW KNIGHT',
            matchCn: '空洞骑士',
            conditions: { darkness: 'high', influence: 'high', ambition: 'high' }
        },
        {
            id: 'silent_creator',
            name: 'THE SILENT CREATOR',
            nameCn: '沉默创造者',
            desc: '> TRAIT: SOLITARY + COMPULSIVE / OUTPUT: SILENT-TYPE / LOG: CREATES WITHOUT AUDIENCE',
            descCn: '> 特质：孤独+强迫 / 输出：沉默型 / 日志：无观众亦创造',
            match: 'THE ABYSS DREAMER',
            matchCn: '深渊梦者',
            conditions: { independence: 'high', legacy: 'high', social: 'low' }
        },
        {
            id: 'feral_muse',
            name: 'THE FERAL MUSE',
            nameCn: '野性缪斯',
            desc: '> TRAIT: INSPIRATIONAL + FERAL / OUTPUT: SPARK-TYPE / LOG: OTHERS CREATE BECAUSE EXISTS',
            descCn: '> 特质：激发+野性 / 输出：火花型 / 日志：因存在而激发他人',
            match: 'THE BLOOD POET',
            matchCn: '血液诗人',
            conditions: { muse: 'high', rebellion: 'high', romanticism: 'mid' }
        },
        {
            id: 'hollow_knight',
            name: 'THE HOLLOW KNIGHT',
            nameCn: '空洞骑士',
            desc: '> TRAIT: GUARDIAN + SCARRED / OUTPUT: SHIELD-TYPE / LOG: STANDS AT GATE',
            descCn: '> 特质：守护+伤疤 / 输出：盾牌型 / 日志：立于门前',
            match: 'THE BROKEN GOD',
            matchCn: '破碎之神',
            conditions: { protector: 'high', loyalty: 'high', darkness: 'mid' }
        },
        {
            id: 'abyss_dreamer',
            name: 'THE ABYSS DREAMER',
            nameCn: '深渊梦者',
            desc: '> TRAIT: DEEP + UNAFRAID / OUTPUT: DREAMER-TYPE / HABITAT: ABYSS',
            descCn: '> 特质：深层+无惧 / 输出：梦者型 / 习性：深渊',
            match: 'THE SILENT CREATOR',
            matchCn: '沉默创造者',
            conditions: { exploration: 'high', darkness: 'high', romanticism: 'mid' }
        }
    ];

    /* ================================================================
       SCORING ENGINE
       ================================================================ */

    function calculateScores(answers) {
        var scores = {};
        // Initialize all traits
        var allTraits = ['creation','exploration','loyalty','independence','romanticism',
                         'darkness','social','rebellion','industrial','gothic','cyber','natural',
                         'leader','explorer','protector','muse','wealth','freedom','influence','legacy',
                         'ambition','vulnerability','anger','desire'];
        allTraits.forEach(function(t) { scores[t] = 0; });

        // Accumulate
        answers.forEach(function(answer, idx) {
            var q = QUESTIONS[idx];
            if (!q || answer === null || answer === undefined) return;
            var opt = q.opts[answer];
            if (!opt || !opt.s) return;
            Object.keys(opt.s).forEach(function(trait) {
                scores[trait] = (scores[trait] || 0) + opt.s[trait];
            });
        });

        return scores;
    }

    function normalizeTrait(value, maxPossible) {
        if (maxPossible <= 0) return 0;
        var pct = Math.round((value / maxPossible) * 100);
        return Math.max(0, Math.min(100, pct));
    }

    function getMaxPossible(trait) {
        var max = 0;
        QUESTIONS.forEach(function(q) {
            q.opts.forEach(function(opt) {
                if (opt.s && opt.s[trait] && opt.s[trait] > 0) {
                    max += opt.s[trait];
                }
            });
        });
        return max;
    }

    function determineArchetype(scores) {
        // Normalize scores to 0-100 for comparison
        var normalized = {};
        var traits = Object.keys(scores);
        traits.forEach(function(t) {
            var max = getMaxPossible(t);
            normalized[t] = max > 0 ? (scores[t] / max) * 100 : 0;
        });

        // Score each archetype
        var bestMatch = null;
        var bestScore = -1;

        ARCHETYPES.forEach(function(arch) {
            var score = 0;
            var c = arch.conditions;

            // Check each condition
            Object.keys(c).forEach(function(trait) {
                var level = c[trait];
                var val = normalized[trait] || 0;

                if (level === 'high' && val > 60) score += val;
                else if (level === 'mid' && val > 35) score += val * 0.5;
                else if (level === 'low' && val < 30) score += 20;
            });

            if (score > bestScore) {
                bestScore = score;
                bestMatch = arch;
            }
        });

        // Fallback
        if (!bestMatch) bestMatch = ARCHETYPES[0];

        return bestMatch;
    }

    function getTopTraits(scores, traits, n) {
        var arr = traits.map(function(t) {
            return { trait: t, value: normalizeTrait(scores[t] || 0, getMaxPossible(t)) };
        });
        arr.sort(function(a, b) { return b.value - a.value; });
        return arr.slice(0, n);
    }

    function generateCreatureId() {
        var chars = '0123456789';
        var id = 'LD-';
        for (var i = 0; i < 6; i++) {
            id += chars[Math.floor(Math.random() * chars.length)];
        }
        return id;
    }

    function buildSoulCard(answers) {
        var scores = calculateScores(answers);
        var archetype = determineArchetype(scores);

        // Core traits (4)
        var coreTraits = [
            { key: 'creation', label: 'CREATION DRIVE', cn: '创造欲', val: normalizeTrait(scores.creation, getMaxPossible('creation')) },
            { key: 'exploration', label: 'EXPLORATION', cn: '探索欲', val: normalizeTrait(scores.exploration, getMaxPossible('exploration')) },
            { key: 'loyalty', label: 'LOYALTY', cn: '忠诚度', val: normalizeTrait(scores.loyalty, getMaxPossible('loyalty')) },
            { key: 'independence', label: 'INDEPENDENCE', cn: '独立性', val: normalizeTrait(scores.independence, getMaxPossible('independence')) }
        ];

        // Secondary traits (4)
        var secondaryTraits = [
            { key: 'romanticism', label: 'ROMANTICISM', cn: '浪漫主义', val: normalizeTrait(scores.romanticism, getMaxPossible('romanticism')) },
            { key: 'darkness', label: 'DARKNESS', cn: '黑暗倾向', val: normalizeTrait(scores.darkness, getMaxPossible('darkness')) },
            { key: 'rebellion', label: 'REBELLION', cn: '反叛度', val: normalizeTrait(scores.rebellion, getMaxPossible('rebellion')) },
            { key: 'social', label: 'SOCIAL NEED', cn: '社交需求', val: normalizeTrait(scores.social, getMaxPossible('social')) }
        ];

        // Aesthetic profile
        var aesthetics = getTopTraits(scores, ['industrial','gothic','cyber','natural'], 2);

        // Relationship dynamic
        var dynamics = getTopTraits(scores, ['leader','explorer','protector','muse'], 1);
        var dynamic = dynamics[0];

        // Value system
        var values = getTopTraits(scores, ['wealth','freedom','influence','legacy'], 1);
        var value = values[0];

        // Shadow self
        var shadows = getTopTraits(scores, ['ambition','vulnerability','anger','desire'], 1);
        var shadow = shadows[0];

        // Compatibility (pseudo-random based on scores)
        var compat = 70 + Math.floor(Math.random() * 29);

        // Shadow description
        var shadowMap = {
            ambition: { en: 'Hidden ambition drives you more than you admit. You want the throne, not just a seat at the table.', cn: '隐藏的野心比你承认的更驱动你。你想要王座，不只是桌旁的一个座位。' },
            vulnerability: { en: 'Beneath your armor lives a heart that fears being unlovable. You protect it with silence.', cn: '在你的盔甲下，跳动着一颗害怕不值得被爱的心。你用沉默保护它。' },
            anger: { en: 'A fire burns behind your calm. You could burn bridges you have not yet built.', cn: '在你平静的背后燃烧着火焰。你能烧毁尚未建造的桥梁。' },
            desire: { en: 'Your hunger has no bottom. You want to consume and be consumed. Enough is a word for others.', cn: '你的渴望没有底。你想要吞噬也被吞噬。满足是属于他人的词汇。' }
        };

        var dynamicMap = {
            leader: { en: 'THE DIRECTOR', cn: '导演型' },
            explorer: { en: 'THE SEEKER', cn: '探索者型' },
            protector: { en: 'THE GUARDIAN', cn: '守护者型' },
            muse: { en: 'THE CATALYST', cn: '催化剂型' }
        };

        var valueMap = {
            wealth: { en: 'SECURITY', cn: '安全感' },
            freedom: { en: 'FREEDOM', cn: '自由' },
            influence: { en: 'INFLUENCE', cn: '影响力' },
            legacy: { en: 'LEGACY', cn: '遗产' }
        };

        var aestheticLabels = {
            industrial: 'INDUSTRIAL',
            gothic: 'GOTHIC',
            cyber: 'CYBER',
            natural: 'NATURAL'
        };

        var shadowInfo = shadowMap[shadow.trait] || shadowMap.ambition;
        var dynamicInfo = dynamicMap[dynamic.trait] || dynamicMap.muse;
        var valueInfo = valueMap[value.trait] || valueMap.legacy;

        return {
            creatureId: generateCreatureId(),
            archetype: archetype,
            coreTraits: coreTraits,
            secondaryTraits: secondaryTraits,
            aesthetics: aesthetics,
            aestheticLabels: aestheticLabels,
            dynamic: dynamic,
            dynamicInfo: dynamicInfo,
            value: value,
            valueInfo: valueInfo,
            shadow: shadow,
            shadowInfo: shadowInfo,
            compatibility: compat,
            scanDate: new Date().toISOString()
        };
    }

    /* ================================================================
       UI CONTROLLER
       ================================================================ */

    var state = {
        currentQuestion: 0,
        answers: new Array(QUESTIONS.length).fill(null),
        phase: 'intro',
        soulCard: null
    };

    var els = {};

    function cacheElements() {
        els.overlay = document.getElementById('soul-overlay');
        els.closeBtn = document.getElementById('soul-overlay-close');
        els.triggerBtn = document.getElementById('soul-scan-trigger');
        els.phaseIntro = document.getElementById('soul-phase-intro');
        els.phaseQuestions = document.getElementById('soul-phase-questions');
        els.phaseAnalyzing = document.getElementById('soul-phase-analyzing');
        els.phaseResult = document.getElementById('soul-phase-result');
        els.beginBtn = document.getElementById('soul-begin-btn');
        els.qProgressFill = document.getElementById('soul-q-progress-fill');
        els.qChapter = document.getElementById('soul-q-chapter');
        els.qCounter = document.getElementById('soul-q-counter');
        els.qNumber = document.getElementById('soul-q-number');
        els.qText = document.getElementById('soul-q-text');
        els.qTextCn = document.getElementById('soul-q-text-cn');
        els.qOptions = document.getElementById('soul-q-options');
        els.qBack = document.getElementById('soul-q-back');
        els.qDots = document.getElementById('soul-q-dots');
        els.analyzingText = document.getElementById('soul-analyzing-text');
        els.analyzingSub = document.getElementById('soul-analyzing-sub');
        els.cardResult = document.getElementById('soul-card-result');
        els.resultSave = document.getElementById('soul-result-save');
        els.resultRescan = document.getElementById('soul-result-rescan');
        els.resultClose = document.getElementById('soul-result-close');
        els.previousResult = document.getElementById('soul-previous-result');
        els.rescanNotice = document.getElementById('soul-rescan-notice');
    }

    function showPhase(phase) {
        [els.phaseIntro, els.phaseQuestions, els.phaseAnalyzing, els.phaseResult].forEach(function(el) {
            el.classList.remove('active');
        });
        var map = {
            intro: els.phaseIntro,
            questions: els.phaseQuestions,
            analyzing: els.phaseAnalyzing,
            result: els.phaseResult
        };
        if (map[phase]) map[phase].classList.add('active');
        state.phase = phase;
    }

    function openOverlay() {
        els.overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        showPhase('intro');
        // Reset state
        state.currentQuestion = 0;
        state.answers = new Array(QUESTIONS.length).fill(null);
    }

    function closeOverlay() {
        els.overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    function renderQuestion() {
        var q = QUESTIONS[state.currentQuestion];
        if (!q) return;

        var pct = ((state.currentQuestion + 1) / QUESTIONS.length) * 100;
        els.qProgressFill.style.width = pct + '%';
        els.qChapter.textContent = 'CHAPTER ' + String(q.ch).padStart(2, '0') + ' / ' + q.chName;
        els.qCounter.textContent = String(state.currentQuestion + 1).padStart(2, '0') + ' / ' + QUESTIONS.length;
        els.qNumber.textContent = String(state.currentQuestion + 1).padStart(3, '0');
        els.qText.textContent = q.q;
        els.qTextCn.textContent = q.qCn;

        // Options
        els.qOptions.innerHTML = '';
        q.opts.forEach(function(opt, idx) {
            var btn = document.createElement('button');
            btn.className = 'soul-q-option';
            if (state.answers[state.currentQuestion] === idx) {
                btn.classList.add('selected');
            }
            btn.innerHTML = '<span class="soul-q-option-letter">' + opt.t.charAt(0) + '</span>' +
                           '<span class="soul-q-option-text">' + opt.t +
                           '<span class="soul-q-option-cn">' + opt.tCn + '</span></span>';
            btn.addEventListener('click', function() {
                selectAnswer(idx);
            });
            els.qOptions.appendChild(btn);
        });

        // Back button
        els.qBack.disabled = state.currentQuestion === 0;

        // Dots (compact, show chapter groups)
        renderDots();

        // Animate card
        if (typeof gsap !== 'undefined') {
            gsap.fromTo(els.qText, { opacity: 0, x: -20 }, { opacity: 1, x: 0, duration: 0.4 });
            gsap.fromTo(els.qOptions.children, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.08, delay: 0.1 });
        }
    }

    function renderDots() {
        els.qDots.innerHTML = '';
        // Show one dot per question, but compact
        QUESTIONS.forEach(function(_, idx) {
            var dot = document.createElement('span');
            dot.className = 'soul-q-dot';
            if (idx < state.currentQuestion) dot.classList.add('completed');
            if (idx === state.currentQuestion) dot.classList.add('current');
            els.qDots.appendChild(dot);
        });
    }

    function selectAnswer(idx) {
        state.answers[state.currentQuestion] = idx;

        // Visual feedback
        var options = els.qOptions.querySelectorAll('.soul-q-option');
        options.forEach(function(el, i) {
            el.classList.toggle('selected', i === idx);
        });

        // Advance after short delay
        setTimeout(function() {
            if (state.currentQuestion < QUESTIONS.length - 1) {
                state.currentQuestion++;
                renderQuestion();
            } else {
                // Check all answered
                var allAnswered = state.answers.every(function(a) { return a !== null; });
                if (allAnswered) {
                    startAnalysis();
                } else {
                    // Find first unanswered
                    for (var i = 0; i < state.answers.length; i++) {
                        if (state.answers[i] === null) {
                            state.currentQuestion = i;
                            renderQuestion();
                            break;
                        }
                    }
                }
            }
        }, 350);
    }

    function goBack() {
        if (state.currentQuestion > 0) {
            state.currentQuestion--;
            renderQuestion();
        }
    }

    var analyzeTexts = [
        { en: '> SCANNING SOUL STRUCTURE...', cn: '> 扫描灵魂结构...' },
        { en: '> MAPPING EMOTIONAL BONDS...', cn: '> 映射情感连接...' },
        { en: '> ANALYZING SHADOW PATTERNS...', cn: '> 分析阴影模式...' },
        { en: '> CALCULATING CREATIVE DNA...', cn: '> 计算创造DNA...' },
        { en: '> MATCHING ARCHETYPE...', cn: '> 匹配原型...' },
        { en: '> GENERATING SOUL CARD...', cn: '> 生成灵魂档案...' }
    ];

    function startAnalysis() {
        showPhase('analyzing');
        var idx = 0;

        function nextText() {
            if (idx < analyzeTexts.length) {
                els.analyzingText.textContent = analyzeTexts[idx].en;
                els.analyzingSub.textContent = analyzeTexts[idx].cn;
                idx++;
                setTimeout(nextText, 800);
            } else {
                showResult();
            }
        }

        nextText();
    }

    function showResult() {
        state.soulCard = buildSoulCard(state.answers);
        renderSoulCard(state.soulCard);
        showPhase('result');

        // Animate trait bars
        setTimeout(function() {
            var bars = els.cardResult.querySelectorAll('.soul-trait-fill');
            bars.forEach(function(bar, i) {
                var val = bar.getAttribute('data-val');
                setTimeout(function() {
                    bar.style.width = val + '%';
                }, i * 100);
            });
        }, 300);
    }

    function renderSoulCard(card) {
        var date = new Date(card.scanDate);
        var dateStr = date.getFullYear() + '.' + String(date.getMonth() + 1).padStart(2, '0') + '.' + String(date.getDate()).padStart(2, '0');

        var coreHtml = card.coreTraits.map(function(t) {
            return '<div class="soul-trait-row">' +
                '<span class="soul-trait-name">' + t.label + ' / ' + t.cn + '</span>' +
                '<div class="soul-trait-bar"><div class="soul-trait-fill" data-val="' + t.val + '"></div></div>' +
                '<span class="soul-trait-val">' + t.val + '%</span>' +
                '</div>';
        }).join('');

        var secondaryHtml = card.secondaryTraits.map(function(t) {
            return '<div class="soul-trait-row">' +
                '<span class="soul-trait-name">' + t.label + ' / ' + t.cn + '</span>' +
                '<div class="soul-trait-bar"><div class="soul-trait-fill" data-val="' + t.val + '"></div></div>' +
                '<span class="soul-trait-val">' + t.val + '%</span>' +
                '</div>';
        }).join('');

        var aestheticHtml = card.aesthetics.map(function(a, i) {
            var cls = i === 0 ? 'soul-aesthetic-tag primary' : 'soul-aesthetic-tag';
            return '<span class="' + cls + '">' + (card.aestheticLabels[a.trait] || a.trait) + ' ' + a.value + '%</span>';
        }).join('');

        var html =
            '<div class="soul-card-top">' +
                '<div class="soul-card-brand">' +
                    '<span class="soul-card-brand-name">LOVE DOG INTERNATIONAL</span>' +
                    '<span class="soul-card-brand-sub">SOUL ARCHIVE DIVISION</span>' +
                '</div>' +
                '<div class="soul-card-id-box">' +
                    '<span class="soul-card-id-label">CREATURE ID</span>' +
                    '<span class="soul-card-id">' + card.creatureId + '</span>' +
                    '<div class="soul-card-scan-date">SCANNED: ' + dateStr + '</div>' +
                '</div>' +
            '</div>' +

            '<div class="soul-card-archetype">' +
                '<div class="soul-archetype-label">ARCHETYPE</div>' +
                '<div class="soul-archetype-name">' + card.archetype.name + '</div>' +
                '<div class="soul-archetype-cn">' + card.archetype.nameCn + '</div>' +
                '<div class="soul-archetype-desc">' + card.archetype.desc + '</div>' +
                '<div class="soul-archetype-desc" style="margin-top:8px;color:#8A8580;">' + card.archetype.descCn + '</div>' +
            '</div>' +

            '<div class="soul-card-traits">' +
                '<div class="soul-traits-label">CORE TRAITS / 核心特质</div>' +
                coreHtml +
            '</div>' +

            '<div class="soul-card-traits">' +
                '<div class="soul-traits-label">SECONDARY / 次要特质</div>' +
                secondaryHtml +
            '</div>' +

            '<div class="soul-card-match">' +
                '<div class="soul-match-box">' +
                    '<div class="soul-match-label">RELATIONSHIP DYNAMIC</div>' +
                    '<div class="soul-match-value">' + card.dynamicInfo.en + '</div>' +
                    '<div class="soul-match-cn">' + card.dynamicInfo.cn + '</div>' +
                '</div>' +
                '<div class="soul-match-box">' +
                    '<div class="soul-match-label">CORE VALUE</div>' +
                    '<div class="soul-match-value">' + card.valueInfo.en + '</div>' +
                    '<div class="soul-match-cn">' + card.valueInfo.cn + '</div>' +
                '</div>' +
            '</div>' +

            '<div class="soul-card-match">' +
                '<div class="soul-match-box">' +
                    '<div class="soul-match-label">MASTER TYPE / MATCH</div>' +
                    '<div class="soul-match-value">' + card.archetype.match + '</div>' +
                    '<div class="soul-match-cn">' + card.archetype.matchCn + '</div>' +
                '</div>' +
                '<div class="soul-match-box">' +
                    '<div class="soul-match-label">COMPATIBILITY</div>' +
                    '<div class="soul-match-compat">' + card.compatibility + '%</div>' +
                '</div>' +
            '</div>' +

            '<div class="soul-card-aesthetic">' +
                '<div class="soul-aesthetic-label">AESTHETIC PROFILE / 审美基因</div>' +
                '<div class="soul-aesthetic-tags">' + aestheticHtml + '</div>' +
            '</div>' +

            '<div class="soul-card-shadow">' +
                '<div class="soul-shadow-label">SHADOW SELF / 阴影人格</div>' +
                '<div class="soul-shadow-text">' + card.shadowInfo.en + '</div>' +
                '<div class="soul-shadow-cn">' + card.shadowInfo.cn + '</div>' +
            '</div>' +

            '<div class="soul-card-footer">' +
                '<div class="soul-card-footer-text">> LD.INTL // SOUL ARCHIVE DIVISION // FILE PERMANENTLY LOGGED</div>' +
                '<div class="soul-card-footer-cn">> LD.INTL // 灵魂档案部门 // 文件已永久记录</div>' +
            '</div>';

        els.cardResult.innerHTML = html;
    }

    /* ================================================================
       LOCALSTORAGE PERSISTENCE
       ================================================================ */

    var STORAGE_KEY = 'lovedog_soul_scan';

    function saveScan(card) {
        try {
            var data = {
                card: card,
                timestamp: Date.now(),
                answers: state.answers
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
            loadPreviousResult();
        } catch(e) {
            console.error('Failed to save soul scan', e);
        }
    }

    function loadPreviousResult() {
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return;

            var data = JSON.parse(raw);
            var card = data.card;
            if (!card) return;

            var date = new Date(data.timestamp);
            var dateStr = date.getFullYear() + '.' + String(date.getMonth() + 1).padStart(2, '0') + '.' + String(date.getDate()).padStart(2, '0');

            // Check if 6 months have passed
            var sixMonths = 6 * 30 * 24 * 60 * 60 * 1000;
            var elapsed = Date.now() - data.timestamp;
            var canRescan = elapsed >= sixMonths;

            var html =
                '<div class="soul-prev-header">' +
                    '<span class="soul-prev-label">⚑ PREVIOUS SCAN ON FILE</span>' +
                    '<span class="soul-prev-date">' + dateStr + '</span>' +
                '</div>' +
                '<div class="soul-prev-archetype">' +
                    '<div class="soul-prev-archetype-label">YOUR ARCHETYPE</div>' +
                    '<div class="soul-prev-archetype-name">' + card.archetype.name + '</div>' +
                    '<div class="soul-prev-archetype-cn">' + card.archetype.nameCn + '</div>' +
                '</div>' +
                '<div class="soul-prev-traits">' +
                    card.coreTraits.map(function(t) {
                        return '<div class="soul-prev-trait">' +
                            '<span class="soul-prev-trait-label">' + t.cn + '</span>' +
                            '<span class="soul-prev-trait-val">' + t.val + '%</span>' +
                            '</div>';
                    }).join('') +
                '</div>';

            els.previousResult.innerHTML = html;
            els.previousResult.style.display = 'block';

            if (canRescan) {
                els.rescanNotice.style.display = 'block';
            } else {
                els.rescanNotice.style.display = 'none';
            }
        } catch(e) {
            console.error('Failed to load previous scan', e);
        }
    }

    /* ================================================================
       INIT
       ================================================================ */

    function init() {
        cacheElements();

        if (els.triggerBtn) {
            els.triggerBtn.addEventListener('click', openOverlay);
        }
        if (els.closeBtn) {
            els.closeBtn.addEventListener('click', closeOverlay);
        }
        if (els.beginBtn) {
            els.beginBtn.addEventListener('click', function() {
                showPhase('questions');
                renderQuestion();
            });
        }
        if (els.qBack) {
            els.qBack.addEventListener('click', goBack);
        }
        if (els.resultSave) {
            els.resultSave.addEventListener('click', function() {
                if (state.soulCard) {
                    saveScan(state.soulCard);
                    // Visual feedback
                    els.resultSave.querySelector('span:first-child').textContent = 'SAVED ✓';
                    setTimeout(function() {
                        els.resultSave.querySelector('span:first-child').textContent = 'SAVE TO ARCHIVE';
                    }, 2000);
                }
            });
        }
        if (els.resultRescan) {
            els.resultRescan.addEventListener('click', function() {
                state.currentQuestion = 0;
                state.answers = new Array(QUESTIONS.length).fill(null);
                showPhase('intro');
            });
        }
        if (els.resultClose) {
            els.resultClose.addEventListener('click', function() {
                closeOverlay();
                if (state.soulCard) {
                    saveScan(state.soulCard);
                }
            });
        }

        // ESC to close
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && els.overlay.classList.contains('active')) {
                closeOverlay();
            }
        });

        // Load previous result
        loadPreviousResult();

        console.log('%c⚑ SOUL SCANNER v2.035 — READY', 'color: #C4A35A; font-size: 11px; font-family: monospace;');
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
