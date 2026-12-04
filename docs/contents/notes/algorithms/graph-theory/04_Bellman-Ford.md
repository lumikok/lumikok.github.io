---
tags:
  - 图论
  - 最短路
title: Bellman-Ford
---
# Bellman-Ford | 单源最短路（负权边）

## 什么时候用

`Bellman-Ford` 是单源最短路算法，允许边权为负，还能判断**从起点可达的负环**。

### Dijkstra VS Bellman-Ford

[`Dijkstra`](./03_Dijkstra.md) 在非负权图里可以逐个确定点的最短距离；`Bellman–Ford` 不提前确定某个点，而是反复扫边，允许距离继续变小。

## 普通版：反复松弛 | 判断负环

[模版代码](https://github.com/lumikok/Problems/blob/main/02_templates/04_bellman-ford.md#普通版)

和 `Dijkstra` 类似，但是不需要小根堆取点，需要多轮遍历所有边来更新 `dist` 数组，比较方式一样。

- **为什么扫 `n-1` 轮？** 没有可达负环时，最短路可以不重复经过顶点，最多有 `n-1` 条边。每扫一轮，距离至少能沿最短路往前传一条边。
- **为什么第 `n` 轮还能更新就是负环？** 如果没有可达负环，前 `n-1` 轮就已经算完，第 `n` 轮不可能再变短（有的话，就能够继续执行回路来递减了）。不可达的点要跳过，否则可能误判。
- **记 `changed` 优化**：一整轮没有任何更新的话，下一轮也不会更新，可优化提前结束。

## 限边数版：最多走 `k` 条边

**带附加条件的最短路**：多轮扫边天然适合逐边拓展。

[模版代码](https://github.com/lumikok/Problems/blob/main/02_templates/04_bellman-ford.md#限边数版)

初始化是第 0 轮的结果：只走 0 条边时，只有起点可达。之后跑 `k` 轮，每轮先把 `dist` 复制到 `backup`（copy 语法），再扫边：

```cpp
if (backup[u] != LINF) {
    dist[v] = min(dist[v], backup[u] + w);
}
```

**读上一轮的 `backup[u]`，写这一轮的 `dist[v]`。** 如果直接读 `dist[u]`，扫完 `1 → 2` 后，紧接着扫 `2 → 3` 就能用到刚更新的距离，一轮实际上走了两条边。保留原来的 `dist[v]`，则是因为题目要求「最多」走 `k` 条，不是「恰好」


## 典型练习

针对上文两种用法：

- [U520022：限边数最短路](https://www.luogu.com.cn/problem/U520022) | [code](https://github.com/lumikok/Problems/blob/main/01_date/2026-12/U520022.cpp)：跑完看 `dist[n]`，不用额外判负环。
- [P3385：负环](https://www.luogu.com.cn/problem/P3385) | [code](https://github.com/lumikok/Problems/blob/main/01_date/2026-12/P3385.cpp)：只判从 `1` 可达的负环。按题意非负边存双向，负边只存单向；多组数据记得 `edges.clear() `。