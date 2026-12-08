---
order: 150
tags:
  - 题解
  - 拓扑排序
title: 拓扑排序
---
# 拓扑排序

[拓扑排序笔记](../notes/algorithms/graph-theory/02_拓扑排序.md)

## P1347 排序 | 判断拓扑序是否唯一

[原题](https://www.luogu.com.cn/problem/P1347) | [code](https://github.com/lumikok/Problems/blob/main/01_date/2026-12/P1347.cpp)

每读入一条 `A<B`，就加边 `A → B`，再在当前图上跑一遍 Kahn。每轮用入度副本，累计入度留给下一轮。

队列里同时有多个点时，记下这一步有多个候选，继续排。**先看能否排完，再判唯一。** 排不完说明有环，立即报告矛盾。排完且每一步都只有一个候选，立即输出唯一顺序。直到读完所有关系仍未得出结论，就输出顺序无法确定。

第 `i` 轮检查前 `i` 条关系，耗时 $O(n+i)$。总时间为 $O(m(n+m))$，空间为 $O(n+m)$。
