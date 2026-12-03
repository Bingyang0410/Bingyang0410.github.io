# 主页内容维护

首页 `/` 为中文版，`/en/` 为英文版。顶部语言按钮会切换到另一语言的相同章节；论文的正式标题、作者和出版物名称保留英文原文。

## 最新动态

编辑 `_data/news.json`，每条动态含 `date`、`zh`、`en` 三个字段。`date` 使用 `YYYY-MM-DD` 格式；只知道月份时用该月第一天，页面仅显示年月。`zh` 和 `en` 支持 Markdown 链接。

页面在构建时按日期倒序排列，始终只显示最近 10 条。新增动态无需手动删除旧条目；历史数据继续保留在文件中。

## 精选论文

- 分组标题：修改 `_data/publication_groups.yml` 的 `title_zh`、`title_en`。当前三个“研究对象”标题是占位，可增删组；`id` 必须唯一。
- 论文条目：编辑 `_data/publications.json`。`group` 必须匹配对应分组的 `id`，同一组中的显示顺序与数据文件一致。
- 论文配图：将真实论文图片放入 `images/publications/`，在 `image` 填写例如 `images/publications/example.png`。建议使用横向示意图；图片会完整显示，保留比例。
- 原文与代码：填写 `paper_url`、`code_url`；需要额外预印本链接时填 `arxiv_url`。未知链接留空，页面显示“待补充”，不生成无效跳转。
- 在审稿：`status` 使用 `under-review`，其余条目留空。

现有 18 篇论文全部保留；可在你决定精选范围后从数据文件中移除不展示的条目。当前图片均为明确标注的占位，等待补充真实论文配图。

## 其他双语内容

个人简介、教育、项目、服务和荣誉在 `_includes/home-content.html` 中，按 `page.lang` 分别维护中英文段落。侧栏的中英文机构、地点和简介位于 `_config.yml`；导航的中英文标题位于 `_data/navigation.yml`。

简历继续使用 `files/CV-BingyangGuo.pdf`，两个版本指向同一个文件。
