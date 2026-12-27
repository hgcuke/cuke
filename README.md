# cuke

> 一个简洁的hugo主题，取名cuke以纪念我的狗子：黄瓜。

## 配置

站点 `hugo.toml` 的 `[params]` 支持以下参数（均可省略，站点配置优先于主题默认值）：

```toml
[params]
  favicon = "/favicon.png"     # 站点图标
  description = "站点描述"      # 用于 meta description 和 RSS
  author = "作者名"
  contact = "you@example.com"  # 页脚 CONTACT 邮箱；设为 "" 可隐藏
  imageZoom = true             # 正文和影集图片点击放大
  toc = false                  # 全站目录默认开关（front matter 的 toc 可单独覆盖）
  katexVersion = "0.16.9"      # KaTeX CDN 版本

# section 与分类的对应关系（键为站点 taxonomies 的 plural 名）
[params.taxonomies.gallery_tags]
  section = "gallery"
  label = "影集"
[params.taxonomies.post_tags]
  section = "posts"
  label = "文章"
```

数学公式按页面开启：文章 front matter 写 `math = true`，只有该页面会加载 KaTeX。

标签分类：影集用 `gallery_tags`，文章用 `post_tags`，在 front matter 中按需填写。

## 内容模板（Archetypes）

主题内置了三个 archetype，执行 `hugo new` 时会按内容所在目录自动套用，生成填好 front matter 的新文件：

| 模板 | 适用目录 |
|---|---|
| `archetypes/posts.md` | `content/posts/` |
| `archetypes/gallery.md` | `content/gallery/` |
| `archetypes/default.md` | 其他目录（兜底） |

新建的内容默认是草稿（`draft: true`），普通构建 `hugo` 不会输出，写作时用 `hugo server -D` 预览；完成后把 `draft` 改为 `false`（或删掉该字段）再发布。

想自定义字段时，在自己站点的 `archetypes/` 下放同名文件即可覆盖主题模板（站点目录优先于主题目录）。

## 文章

添加一篇文章：

```
hugo new content "posts/标题.md"
```

生成的 front matter（以下字段均可省略，保留默认值即可）：

```yaml
---
title: "标题"
date: 2026-01-21
draft: true          # 草稿；完成后改为 false
summary: ""          # 概要，用于 RSS
toc: false           # 是否启用目录（默认 false，也受站点参数 toc 影响）
hide_title: false    # 是否隐藏标题和日期（默认 false）
math: false          # 是否加载数学公式（默认 false）
post_tags:
  - 标签1
  - 标签2
---
```

## 影集

添加一本影集：

```
hugo new content "gallery/标题.md"
```

生成的 front matter（字段均可省略）：

```yaml
---
title: "标题"
date: 2026-06-12
draft: true          # 草稿；完成后改为 false
summary: ""          # 概要，用于 RSS
hide_title: false    # 是否隐藏标题和日期（默认 false）
gallery_tags:
  - 标签1
  - 标签2
params:
  sort_by: "Date"        # 排序字段：Name（默认，按 url 字符串）/ Title / Date
  sort_order: "desc"     # 排序方向：asc（默认）/ desc
  remote_images:         # 影集图片，仅支持远程 URL
    - url: "https://example.com/photo.jpg"
      title: "图片说明"   # 图片 alt 文本
      date: 2026-06-12   # 按 Date 排序时使用；不填视为 1970-01-01
      width: 1200        # 原图像素宽度
      height: 800        # 原图像素高度；不填默认 800×600
---
```

关于 `width` / `height`：写图片的实际像素尺寸（加载到页面的那张图的尺寸；若 URL 带缩放/裁切参数，以处理后的图为准），浏览器据此计算宽高比、在图片加载前预留空间，避免瀑布流图片加载后页面跳动。只需比例正确；不填时按 800×600（4:3）处理。

