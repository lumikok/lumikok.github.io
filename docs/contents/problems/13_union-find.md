---
order: 130
tags:
  - 并查集
  - 题解
title: 并查集
---
# 并查集

[并查集基础](../notes/algorithms/data-structures/12_并查集.md)

## P2097 资料分发 1

[题目](https://www.luogu.com.cn/problem/P2097) | [code](https://github.com/lumikok/Problems/blob/main/01_date/2026-06/P2097.cpp);

同一个连通块内，给一台电脑输入数据就能传遍整块。不同连通块各需要一次，所以答案就是连通块数。

块数从 `n` 开始，只有合并了两个不同的根才减一。重边和自环不会减少块数。代码中的 `size` 存的是合并用的秩。

## P1111 修复公路：按时间维护连通性

[题目](https://www.luogu.com.cn/problem/P1111) | [code](https://github.com/lumikok/Problems/blob/main/01_date/2026-11/P1111.cpp)

按修复时间从早到晚加边，维护连通块数。首次只剩一个连通块时，当前道路的修复时间就是答案，因为更早修好的路还不足以连通全图。同一时刻的道路按任意顺序处理都行。

`n == 1` 时一开始就满足条件，返回 `0`。处理完所有道路后仍有多个连通块，返回 `-1`。复杂度还要算上道路排序的 `O(m log m)`。

## P1455 搭配购买

[题目](https://www.luogu.com.cn/problem/P1455) | [代码](https://github.com/lumikok/Problems/blob/main/01_date/2026-11/P1455.cpp)

如果 `1` 和 `2` 要一起买，`2` 和 `3` 也要一起买，那么三件只能一起选或一起不选。**把每个连通块当成一件背包物品。**

先合并完所有搭配关系，再按最终根节点累加价格和价值。每个块只处理一次，容量倒序更新，做 0-1 背包。若有 `k` 个连通块、预算为 `W`，背包部分耗时 `O(kW)`。
