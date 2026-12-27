---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ now.Format "2006-01-02" }}
draft: true # 草稿
summary: "" # 概要
hide_title: false # 是否隐藏标题和日期（默认 false）
gallery_tags:
  - 标签1
  - 标签2
params:
  sort_by: "Date" # 排序字段：Name（默认）/ Title / Date
  sort_order: "desc" # 排序方向：asc（默认）/ desc
  remote_images:
    - url: ""
      title: ""
      date: {{ now.Format "2006-01-02" }}
      width: 800
      height: 600
    - url: ""
      title: ""
      date: {{ now.Format "2006-01-02" }}
      width: 800
      height: 600
---
