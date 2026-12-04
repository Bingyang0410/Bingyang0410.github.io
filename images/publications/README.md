# 论文配图与条目维护

将每篇论文的示意图放入本目录，然后编辑 `_data/publications.json`：

- `image`：填写 `images/publications/your-paper.png`；留空时显示“论文配图待补充”。
- `paper_url`：论文原文地址；`arxiv_url` 为可选的额外预印本链接。
- `code_url`：对应论文的代码仓库地址；留空时不显示代码按钮或待补充标记，中英文页面同步生效。
- `code_label`：通常为 `code`；包含代码与数据的仓库可用 `code-data`。
- `group`：填写 `_data/publication_groups.yml` 中的分组 `id`。
- `status`：在审稿使用 `under-review`；已发表的论文留空。
- `id`：会议用 `c-pib` 前缀、期刊用 `j-pub` 前缀、未发表用 `u-pub` 前缀，各接一个唯一数字编号。当前编号分别为 `c-pib1`–`c-pib3`、`j-pub1`–`j-pub10` 和 `u-pub1`。

各研究分组内自动按 `year` 从新到旧显示；同一年保持 JSON 中的先后顺序，无年份的条目放在最后。

分组的中英文显示标题由 `_data/publication_groups.yml` 中的 `title_zh` 和 `title_en` 控制，论文归属通过各条目的 `group` 字段调整。

论文标题、作者和出版物名称保留原始学术信息，两个语言版本共用同一份论文数据。替换图片时应使用论文的真实示意图，不能用无关设备图片替代。

## Figure 1 来源记录

`sources.json` 记录各论文图 1 的原文来源、PDF 页码（从 1 开始计数）、图片尺寸和获取状态。已补入的图片使用 `<论文 id 小写>-fig1.webp` 命名；未取得可核验原图的条目继续保留空 `image` 字段。

2026-12-04 已补齐当前保留的全部 14 篇论文图 1。新增 6 张图片来自用户提供的 PDF；两篇 IECON 论文已按要求移出代表性论文列表，剩余会议论文连续编号为 `c-pib1`–`c-pib3`。

用户提供的原文只在本地工作目录用于核验和裁图，网页使用本目录中的 WebP 文件。`sources.json` 仅记录原文文件名、SHA256 和页码，不包含用户共享盘地址。
