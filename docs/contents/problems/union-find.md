---
tags:
  - 刷题
  - 并查集
---
# 并查集

代表元、路径压缩与按大小合并的共用机制见[并查集](../notes/algorithms/data-structures/12_并查集.md)。本页保留具体题目的建模与实现差异。

## P2097 资料分发 1

- **来源**：洛谷 [P2097 资料分发 1](https://www.luogu.com.cn/problem/P2097)，电脑之间用双向数据线连接，求至少向几台电脑输入数据才能覆盖全部电脑。
- **核心思路**：同一个连通分量内，输入一次即可互相传播；不同分量之间无法传播，所以每个分量至少需要输入一次，答案恰为连通分量数。初始化为 `n` 组，合并两个不同根时减一。
- **关键代码**：以下整理自训练文件 `01_date/2026-06/P2097.cpp`，补齐初始化与入口，保留原来的路径压缩和按秩合并。原变量 `size` 实际保存秩，不是集合元素数量，这里更名为 `treeRank`，同时避免与 C++17 的 `std::size` 同名。

```cpp
#include <iostream>
using namespace std;

int fa[100100], treeRank[100100];
int ans;

int find(int x) {
    if (x != fa[x]) fa[x] = find(fa[x]);
    return fa[x];
}

void unite(int x, int y) {
    int r1 = find(x), r2 = find(y);
    if (r1 == r2) return;
    if (treeRank[r1] < treeRank[r2]) {
        fa[r1] = r2;
    } else if (treeRank[r1] > treeRank[r2]) {
        fa[r2] = r1;
    } else {
        fa[r2] = r1;
        ++treeRank[r1];
    }
    --ans;
}

int main() {
    int n, m;
    cin >> n >> m;
    ans = n;
    for (int i = 1; i <= n; ++i) {
        fa[i] = i;
        treeRank[i] = 0;
    }
    while (m--) {
        int x, y;
        cin >> x >> y;
        unite(x, y);
    }
    cout << ans;
    return 0;
}
```

- **注意点**：只有两个根不同才减少分量数，重边、自环不会重复减一；相等秩合并后只增加新根的秩。这里的 `find` 使用**路径压缩**，不叫“状态压缩”。题目允许 `n=0`，此时无节点可合并，直接得到 `0`。
- **复杂度**：初始化 O(n)，路径压缩配合按秩合并后，每次操作摊还 O(α(n))，总时间 O(n+mα(n))，空间 O(n)。

## P1111 修复公路：按时间维护连通性

[原题](https://www.luogu.com.cn/problem/P1111)：每条双向公路在时刻 `t` 修好，求所有村庄最早能够互相通车的时刻；全部修完仍不连通则输出 `-1`。道路修好后持续可用。

按修复时刻升序处理道路，用并查集维护连通块。成功合并时块数减一，首次只剩一块时，当前道路的修复时刻就是答案。

此时已处理的道路都在当前时刻之前或当时修好，足以连通全部村庄，所以答案可行。若存在严格更早的可行时刻，其全部道路都会更早被处理，程序应已发现全连通，与“首次”矛盾。同一时刻的道路内部顺序不影响返回的时刻，无需强行规定并列顺序。

先检查初始状态：`n == 1` 时没有修任何道路也已满足目标，答案为 `0`。若只在读入一条道路后检查，就可能误把那条路的修复时间作为答案。重复边和自环不会减少连通块数。

下面从训练文件 `01_date/2026-11/P1111.cpp` 提取为函数，使用[概念页的 `DSU` 类](../notes/algorithms/data-structures/12_并查集.md)。原 `Node` 改名为 `Road`，原 `cnt` 由 `DSU` 维护，将未连通的输出统一放在循环结束后；核心排序、合并和初始边界保持一致。

```cpp
#include <algorithm>
#include <vector>
using namespace std;

// 与概念页 DSU 类一起使用；n >= 1，端点编号为 1..n。
struct Road {
    int x, y, time;
};

int earliestConnected(int n, vector<Road> roads) {
    if (n == 1) return 0;  // 1. 初始已经达到目标。

    // 2. 让可用道路随时间逐步加入。
    sort(roads.begin(), roads.end(), [](const Road& a, const Road& b) {
        return a.time < b.time;
    });
    DSU groups(n);
    for (const Road& road : roads) {
        groups.unite(road.x, road.y);  // 仅异根合并才减少内部块数。
        if (groups.count() == 1) return road.time;  // 3. 首次全连通。
    }
    return -1;  // 所有道路都已加入，仍有多个连通块。
}
```

初始化、排序、并查集操作分别为 O(n)、O(m log m)、O(mα(n))，总时间 O(n + m log m + mα(n))，空间 O(n + m)，其中 `m` 为道路数。要把道路数组及排序一起计入，不能只写一次合并的复杂度。
