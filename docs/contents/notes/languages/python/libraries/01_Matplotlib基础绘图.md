# Matplotlib基础绘图

## 用两组数据确定折线上的点

`matplotlib.pyplot` 提供绘图函数，通常以 `plt` 为别名导入。对一条折线，`plt.plot(x, y)` 按位置配对数据：第 `i` 个点是 `(x[i], y[i])`，两组一维数据应等长。

下面依据学习曲线实验的输出整理成可独立运行的示例，损失保留四位小数。实际实验中应直接收集计算返回值，避免手抄结果错位。

```python
import matplotlib.pyplot as plt

sample_sizes = [25, 50, 75]
train_losses = [0.0983, 0.1100, 0.0880]
val_losses = [0.3367, 0.1933, 0.1836]

plt.plot(sample_sizes, train_losses, marker="o", label="Train")
plt.plot(sample_sizes, val_losses, marker="o", label="Validation")
plt.title("Learning Curves")
plt.xlabel("Training samples")
plt.ylabel("Mean binary cross-entropy")
plt.legend()
plt.show()
```

连续两次 `plot` 会在当前坐标区域添加两条线，每条线使用自己的纵坐标数据。同一个 `sample_sizes` 表示两组结果对应相同的横坐标。

## 标签、图例与显示

| 写法 | 作用 |
| --- | --- |
| `marker="o"` | 在数据点处显示圆形标记 |
| `label="Train"` | 给这条线命名，供图例使用 |
| `plt.title(...)` | 设置图标题 |
| `plt.xlabel(...)`、`plt.ylabel(...)` | 分别设置横、纵坐标名称 |
| `plt.legend()` | 根据各条线的 `label` 显示图例 |
| `plt.show()` | 显示图形；这里放在绘图和标签设置之后 |

## 容易混淆的地方

- **横坐标应明确传入。** 若只写 `plt.plot(train_losses)`，横坐标默认是 `0、1、2`，不会自动知道真实样本数为 `25、50、75`。
- `label` 命名的是数据系列，坐标含义由 `xlabel`、`ylabel` 说明；设置 `label` 后还需调用 `legend()` 显示图例。
- 圆点标记对应输入的数据，连接圆点的线不意味着中间位置也做过测量。绘图库负责展示输入，实验结论仍需结合数据来源判断。

这个例子的曲线含义与对照方法见[泛化诊断与学习曲线](../../../ai/deep-learning/02_泛化诊断与学习曲线.md)。原实验为 AI 实验仓库的 `06-neural-network/04-learning-curves.py`。

参考：[Pyplot 入门](https://matplotlib.org/stable/tutorials/pyplot.html)、[`plot` 参数说明](https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.plot.html)。
