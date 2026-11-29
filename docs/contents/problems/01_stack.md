---
title: 栈
order: 10
tags:
  - 题解
  - 栈
---
# 栈

[什么是栈？](../notes/algorithms/data-structures/05_栈.md);

## 一、括号匹配

### 1.P1241 括号序列

[题目](https://www.luogu.com.cn/problem/P1241)（**普及-**） | [code](https://github.com/lumikok/Problems/blob/main/01_date/2026-11/P1241.cpp)

**题目分析**：从左到右扫描字符串，右括号只能与左侧最近的未匹配左括号进行匹配，并补全未匹配的括号。

**思路**：
1. 用栈存储未匹配左括号下标；
2. 左括号入栈，右括号检查栈顶并标记是否成功，右括号不入栈；
3. 根据标记输出。

核心代码：
```cpp
void solve() {
    stack<int> st;
    string s;
    cin >> s;
    bool vis[105] = {};
    for(int i = 0;i < (int)s.size();i++) {
        if(s[i] == '(' || s[i] == '[') {
            st.push(i);
        } else {
            if(!st.empty()) {
                int j = st.top();
                if((s[j] == '(' && s[i] == ')') || (s[j] == '[' && s[i] == ']')) {
                    vis[i] = vis[j] = true;
                    st.pop();
                }
            }
        }
    }
    for(int i = 0;i < (int)s.size();i++) {
        if(vis[i]) {
            cout << s[i];
        } else {
            if(s[i] == '(' || s[i] == ')') {
                cout << "()";
            } else {
                cout << "[]";
            }
        }
    }
}
```

- 时间复杂度：O(n)
- 空间复杂度：O(n)