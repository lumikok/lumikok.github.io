---
order: 140
title: 堆
tags:
  - 题解
  - 堆
---
# 堆

[堆与优先队列笔记](../notes/algorithms/data-structures/09_堆.md)

## P1090 合并果子

[题目](https://www.luogu.com.cn/problem/P1090) | [code](https://github.com/lumikok/Problems/blob/main/01_date/2026-10/P1090.cpp)

每轮从小根堆取出当前最轻的两堆，把合并重量加进答案，再放回堆里。比如 `2、3、6、8` 的三次合并成本是 `5、11、19`，总成本是 `35`。

把合并过程画成树，一堆果子的原始重量会被计入总成本，次数等于它在合并树中的深度。把最轻的两堆交换到最深的一对兄弟叶子处，总代价不会变大，因此有一个最优方案先合并它们。将它们缩成一堆后，剩下的是同一个问题。总共做 O(n) 次堆操作，时间是 O(n log n)。

## P1631 序列合并

[题目](https://www.luogu.com.cn/problem/P1631) | [code](https://github.com/lumikok/Problems/blob/main/01_date/2026-10/P1631.cpp)

固定一个 `a[i]` 后，沿着已排序的 `b` 枚举得到一路非降的和。每路先把第一个和放入堆，弹出哪一路的和就补入那一路的下一项。堆元素要保存和与下标，才能定位补入位置。相同的和可以来自不同下标对，每个都要保留。输出前 `n` 项，时间 O(n log n)，空间 O(n)。

## P1168 中位数

[题目](https://www.luogu.com.cn/problem/P1168) | [code](https://github.com/lumikok/Problems/blob/main/01_date/2026-10/P1168.cpp)

左侧大根堆装较小的一半，右侧小根堆装较大的一半。每次插入后调整数量，使两侧相等或左侧多一个。奇数前缀时，左侧多出的那个边界值就是中位数，取左堆顶即可。偶数前缀也要完成调整，留给下一次插入。

## P1801 黑匣子

[题目](https://www.luogu.com.cn/problem/P1801) | [code](https://github.com/lumikok/Problems/blob/main/01_date/2026-11/P1801.cpp)

第 `i` 次查询要取第 `i` 小。插入本次新增的元素时，左侧仍保留最小的 `i-1` 个。查询时从右侧移一个最小值到左侧，于是左堆顶就是第 `i` 小。**即使这两次查询之间没有新元素，也要搬这一次。** 可以用连续两个相同的查询位置检查。
