# 蒜头的自我研究档案

[课题目录](https://suantou007.github.io/entp/) · [全部文档](https://suantou007.github.io/entp/#notes) · [相处指南](https://suantou007.github.io/entp/#guide)

每个课题列出做过的事、进展、最近记录日期和公开文档。可按进展筛选课题，按日期查看全部文档，搜索正文，或下载单篇 Markdown。所有内容静态托管在 GitHub Pages，查询只在浏览器内进行。

## 维护课题和记录

在 [stories.js](stories.js) 中编辑公开内容。每份文档只归入一个课题。已有的 id 用在分享链接中，更新标题时保留 id。

- 在 topics 添加课题。填写 id、title、stage、work、icon 和 color。work 记录实际做过的事，进展用「筹备中」「待验证」或「已复盘」。每个课题至少附一份文档。
- 在 notes 添加文档。topic 对应课题 id，date 是 YYYY-MM-DD 格式的原记录日期。另填 id、tag、title、intro 和 paragraphs。每段一行，段首的 `## ` 会显示成小标题。只有整理时间可考时，在正文标明日期依据。
- 课题数、文档数、各阶段课题数、最近记录时间和关联文档由页面计算。每次有新进展，更新课题的 stage 和 work，保留之前的记录。
- scenes 存放相处指南。旧地址仍可用，例如 [一起做事](https://suantou007.github.io/entp/#scene-team) 和 [游戏创作复盘](https://suantou007.github.io/entp/#note-after)。

## 发布前

在仓库内打开 index.html 或运行 `python3 -m http.server 8090 --bind 127.0.0.1` 预览。检查同一课题的文档链接、日期和手机排版。按需要更新 index.html 中的资源版本号。

本仓库和提交历史均公开。只放经审阅、允许公开的选编文稿和插图。逐项核对暂存文件后，推送 main 更新 GitHub Pages。
