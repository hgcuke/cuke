---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ now.Format "2006-01-02" }}
draft: true # 草稿
summary: "" # 概要
toc: false # 是否启用目录（站点默认 false）
hide_title: false # 是否隐藏标题和日期（默认 false）
math: false # 是否加载 KaTeX（默认 false）
post_tags:
  - 标签1
  - 标签2
---
