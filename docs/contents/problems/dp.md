# 动态规划

## 背包 DP

### 多重背包

[笔记](../notes/algorithms/dp/03_多重背包.md)

#### P1776 宝物筛选

[原题干](https://www.luogu.com.cn/problem/P1776)|[code(第一版)](https://github.com/lumikok/Problems/blob/main/01_date/2026-11/P1776.cpp)|[code(第二版)](https://github.com/lumikok/Problems/blob/main/01_date/2026-11/P1776-02.cpp);

**第一版（60 分）**：三层循环朴素解决多重背包。

状态转移方程：`dp[j] = max(dp[j],dp[j-k*w]+k*v)`（w、v为单件物品重量、价值）；
循环：`物品种类 -> 容量j从大到小 -> 枚举当前种类取k件`。

代码：

```cpp
typedef struct arr{
    int v,w,m;
} arr;

using ll = long long;

arr a[105];
ll dp[40010];

void solve() {
    int n,W;
    cin >> n >> W;
    for(int i = 1;i <= n;i++) {
        cin >> a[i].v >> a[i].w >> a[i].m;
    }
    for(int i = 1;i <= n;i++) {
        for(int j = W;j >= a[i].w;j--) {
            for(int k = 1;k <= a[i].m && k * a[i].w <= j;k++) {
                dp[j] = max(dp[j],dp[j-k*a[i].w] + k * a[i].v);
            }
        }
    }
    cout << dp[W] << '\n';
}
```

**问题**：三层循环，例如容量为 40000，某种物品每件重 1、库存至少 40000。容量 `j` 就要枚举 `j` 个取件数，单这一种物品就有约 **8 亿次**转移，直接超时。

**第二版（100 分）**：二进制拆分优化

把同一种物品拆成若干整包。比如 13 件拆成 1、2、4、6，前三包凑出 0～7 件，加上最后一包凑出 6～13 件。每包只能选一次，所以拆包后做 **01 背包**。

代码：

```cpp
void solve() {
    int n,W;
    cin >> n >> W;
    for(int i = 1;i <= n;i++) {
        cin >> a[i].v >> a[i].w >> a[i].m;
    }
    for(int i = 1;i <= n;i++) {
        int cnt = a[i].m;
        for(int k = 1;cnt > 0;k*=2) {
            int num = min(k,cnt);
            int v = num * a[i].v;
            int w = num * a[i].w;
            cnt -= num;
            for(int j = W;j >= w;j--) {
                dp[j] = max(dp[j],dp[j-w] + v);
            }
        }
    }
    cout << dp[W] << '\n';
}
```

### 多阶段完全背包

#### P2938 Stock Market G

[原题干](https://www.luogu.com.cn/problem/P2938) | [code（第一版）](https://github.com/lumikok/Problems/blob/b30740ba83ec3f00fb57a985c9d90c19c69e2029/01_date/2026-11/P2938.cpp)

**第一版**：每天做一次完全背包，把当天的最大利润加到下一天的本金。

**建模**：把第 `d` 天到第 `d+1` 天看成一轮。当前本金 `M` 是背包容量，第 `i` 种股票的今天价格 `w = p[i][d]` 是买入成本，明天价格与今天的差 `v = p[i][d+1] - p[i][d]` 是卖出利润。每种股票可以买多份，按完全背包更新。利润小于等于 0 的股票可以跳过。

跨天持有的股票，也可以看成每天按当日价格卖出再买回，总现金和持仓效果一样。这样两天之间只需传递卖出后的资金。次日本金越多，之后能做的交易就越多或相同，所以每轮把资金做到最大即可。

状态转移：`dp[j] = max(dp[j], dp[j-w] + v)`，其中 `dp[j]` 表示用不超过 `j` 的本金能赚到的最大利润。

循环：`交易日 -> 股票种类 -> 容量 j 从小到大`。每轮先清零；容量正序使 `dp[j-w]` 可以包含本轮已经买过的同种股票。一轮结束后做 `M += dp[M]`。题面例子中，第一轮买 A，资金从 10 到 15；第二轮买 B，资金从 15 到 24。

代码（节选自第一版的交易循环）：

```cpp
for(int d = 1;d < D;d++) {
    memset(dp,0,sizeof(dp));

    for(int i = 1;i <= S;i++) {
        int w = p[i][d];
        int v = p[i][d+1] - p[i][d];

        if(v <= 0) continue;
        for(int j = w;j <= M;j++) {
            dp[j] = max(dp[j],dp[j-w] + v);
        }
    }
    M += dp[M];
}
```

设 $C$ 为题目的最大资金上界（50 万）。每轮清空 DP 数组，再按股票种类和当日本金枚举，时间上界为 $O(DSC)$，包含价格表的空间为 $O(SD+C)$。

### 分组背包
