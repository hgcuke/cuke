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
  toc = false                  # 全站默认开启目录，可用文章 front matter 的 toc 覆盖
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

## 文章

添加一篇文章

```
hugo new posts/标题.md
```

```
---
title: "标题"
date: 2026-01-21
toc: true # 是否启用目录（默认false）
hide_title: true # 是否隐藏标题（默认false）
math: true # 是否加载数学公式（默认false）
summary: "概要"
post_tags:
  - 标签1
  - 标签2
---
```

## 相册

添加一个相册

```
hugo new gallery/标题.md
```

```
---
title: "标题"
date: 2026-06-12
summary: "概要"
gallery_tags:
  - 标签1
  - 标签2
params:
  remote_images:
    - url: ""
    - url: ""
    - url: ""
    - url: ""
    - url: ""
    - url: ""
    - url: ""
    - url: ""
    - url: ""
    - url: ""
  sort_by: "Date"
  sort_order: "desc"
---
```
