// 只存原始标题和定位信息。数组顺序是首页的阅读顺序。
const topics = [
 {id:'patterns',title:'自我认知',icon:'spark',color:'gold'},
 {id:'making',title:'游戏与创作',icon:'layers',color:'mint'},
 {id:'learning',title:'生活体验',icon:'book',color:'sky'},
 {id:'talk',title:'沟通与协作',icon:'heart',color:'peach'},
 {id:'work',title:'职业发展',icon:'plane',color:'gold'},
 {id:'friends',title:'朋友访谈',icon:'chat',color:'lilac'}
];
const wiki='https://my.feishu.cn/wiki/Ohhaw8Pw3ixh6hkibowcrg09neg';
const repo='https://github.com/suantou007/entp-notes/blob/main/';
const notes = [
 {"id": "promise", "topic": "patterns", "date": "2026-11-17", "title": "生日，进行一个更新的大动作", "block": "JR4Fdjh4YoSMd9xexSfcGg0Hn2g"},
 {"id": "folder", "topic": "patterns", "date": "2026-12-17", "title": "199 块的人格分析，跟 AI 聊完才知道值在哪", "file": "199块的人格分析，跟AI聊完才知道值在哪.md", "section": ""},
 {"id": "strength", "topic": "patterns", "date": "2026-10-18", "title": "个人优势、价值与资源盘点｜标准录音27分析", "file": "个人优势、价值与资源盘点-标准录音27分析.md", "section": ""},
 {"id": "room", "topic": "making", "date": "2026-06-07", "title": "🌟和AI打了一周架，并生成了一个自己的小房间", "block": "PqTpdi9iBoImj0xF4Drcpu9nnTc"},
 {"id": "after", "topic": "making", "date": "2026-12-17", "title": "个人意义设计手册｜找到突破口以后", "file": "个人意义设计手册-找到突破口以后.md", "section": "有时你已经拿到了自己想要的东西"},
 {"id": "drink", "topic": "learning", "date": "2026-03-29", "title": "📖2r/条的打标和一杯“阵雨过后”的酒", "block": "VR69dB5twoQvBXxV00tcmDi8nze"},
 {"id": "evening", "topic": "learning", "date": "2026-12-17", "title": "和 6.3 聊了半天职业规划，今天过得真他妈值", "file": "和6.3聊出了真他妈值的一天-随笔初稿.md", "section": "至于今天为什么过得很值"},
 {"id": "listening", "topic": "talk", "date": "2026-12-16", "title": "个人发展行动总清单", "file": "个人发展行动总清单-2026-12-16.md", "section": "02　怎么研究人｜从一件具体的事开始"},
 {"id": "roles", "topic": "work", "date": "2026-12-16", "title": "五年后，能自己决定下周做什么吗？", "file": "职业发展分析与副业试验-2026-12-16.md", "section": "二、这些职业各自会把你的一周变成什么样"},
 {"id": "interview", "topic": "friends", "date": "2026-12-20", "title": "朋友访谈计划｜同一件事，你看到了什么？", "file": "朋友访谈计划-同一件事你看到了什么.md", "section": "第一期｜一个想法，怎么就当真了？"}
];
// 场景仅作为原件索引，不重复统计。
const scenes=[
 {id:'ideas',name:'一起脑暴',doc:'after'},
 {id:'team',name:'一起做事',doc:'promise',block:'HO4ld0z6XoPpmPxR7VCcCSM5nBe',section:'关于我的底线是什么'},
 {id:'debate',name:'意见不同',doc:'listening',section:'同事追问“这个版本到底稳不稳”，怎么回？'},
 {id:'listen',name:'聊点心事',doc:'listening',section:'亲近的人在抱怨，怎么知道该不该给建议'},
 {id:'friends',name:'好久不见',doc:'interview',section:'从「我们一起玩的时候」聊到「平常没见面的日子」'},
 {id:'learn',name:'学新东西',doc:'drink',block:'JT2gdEabEo9RETxeIlQcfrv0nRf',section:'从打标到调酒：用体验填充人生'}
];
