# 论文配图与条目维护

将每篇论文的示意图放入本目录，然后编辑 `_data/publications.json`：

- `image`：填写 `images/publications/your-paper.png`；留空时显示“论文配图待补充”。
- `paper_url`：论文原文地址；`arxiv_url` 为可选的额外预印本链接。
- `code_url`：对应论文的代码仓库地址；留空时显示不可点击的待补充标记。
- `code_label`：通常为 `code`；包含代码与数据的仓库可用 `code-data`。
- `group`：填写 `_data/publication_groups.yml` 中的分组 `id`。
- `status`：在审稿使用 `under-review`；已发表的论文留空。

分组的中英文显示标题由 `_data/publication_groups.yml` 中的 `title_zh` 和 `title_en` 控制。当前三个分组及论文归属只是便于继续编辑的初始占位。

论文标题、作者和出版物名称保留原始学术信息，两个语言版本共用同一份论文数据。替换图片时应使用论文的真实示意图，不能用无关设备图片替代。
