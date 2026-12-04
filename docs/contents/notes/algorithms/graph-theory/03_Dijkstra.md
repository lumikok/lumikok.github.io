---
tags:
  - 图论
  - 最短路
title: Dijkstra
---
# Dijkstra(堆优化) | 单源最短路

## 什么时候用

给定一个起点，求它到其他点的最短距离，且所有边权都非负（允许存在环）。边权为 1 时使用 BFS 就够了。

## 核心思路

- `dist[u]` 记录目前找到的到 `u` 的最短距离；用小根堆存 `(距离，点)`，先弹出距离最小的记录。
- 起点距离设为 0，其余设为 INF，先把 `(0,起点)` 入堆。
- 弹出 `(d,u)`：如果 `d!=dist[u]`，说明旧记录（dist存的是最新的），跳过；否则枚举出边 `u->v`，若 `d+w<dist[v]`，就更新 `dist[v]`，并把新记录入堆。这一步——**松弛**

**注意**：
- 第一次入堆不代表距离确定。比如 `A → B = 5`，`A → C = 2`，`C → B = 1`：B 可以先以 5 入堆，之后以 3 再入堆。弹出 `(3, B)` 时才确定 B；之后弹到 `(5, B)` 就跳过。
- 为什么最小的有效记录可以确定？如果有一条更短的路，那条路上第一个没确定的点应该更早被弹出，因为后面的边权非负，不可能把距离变小。

## 代码实现

[C++堆优化模版](https://github.com/lumikok/Problems/blob/main/02_templates/02_dijkstra.md#模版)

[模版题](https://www.luogu.com.cn/problem/P4779) | [code](https://github.com/lumikok/Problems/blob/main/01_date/2026-12/P4779.cpp)；

核心代码：

```cpp
void dijkstra(int s) {
    fill(dist+1,dist+n+1,LINF);

    typedef pair<ll,int> P;
    priority_queue<P,vector<P>,greater<P>> q;
    q.push({0,s});
    dist[s] = 0;

    while(!q.empty()) {
        ll d = q.top().first;
        int u = q.top().second;
        q.pop();
		// 跳过过期数据
        if(d != dist[u]) continue;
        // 遍历所有出边，更新距离并入堆
        for(const Edge &e : g[u]) {
            int v = e.to;
            ll w = e.w;

            if(d + w < dist[v]) {
                dist[v] = d + w;
                q.push({dist[v],v});
            }
        }
    }
}
```

## 反向建图 | 固定终点的最短路

有时，可能会遇到多源但单终点的最短路问题，这时可利用逆向思维，**反向建图**，将其转化为一般的适用于 `Dijkstra` 算法解决的问题。

[典型题](https://www.luogu.com.cn/problem/P1629) | [code](https://github.com/lumikok/Problems/blob/main/01_date/2026-12/P1629.cpp)：原图算去程，反图算返程。