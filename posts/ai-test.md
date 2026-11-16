---
title: Claude Code 防风控探索
category: AI
date: "2026-11-15"
tags: [AI, Claude, agent]
summary: 一个使用
coverImage:
coverAlt: Claude Code 防风控探索
---

记录一下自己使用Claude code的心得吗？
第一次充值pro的时候稍稍尝试理解了一次逆向就被封了，也找不出什么原因。
第二次就稍微谨慎些了，已经一月有余。

## 容器篇

1. 放在docker容器中运行
   其实一开始是打算做一个类似虚拟机的产物？去限制一些网络请求 之类的，后来发现docker也能做到这样。就在docker里运行，一开始的网络策略我设置得很严格，后来发现使用也太不便了，于是放宽了策略，并配置了端口转发。
2. 直接放在wsl中运行，由于前文的放宽，我发觉docker越来越没必要了，并且由于某些原因 文件策略极其不变，因此简化了一些，直接放在wsl中运行，改了时区和语言翻译
