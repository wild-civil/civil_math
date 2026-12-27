#!/usr/bin/env python3
"""生成《误差度量与模型评估》配图所需的数据与 SVG。

零第三方依赖：只用 Python 标准库 random / math / xml.etree，
固定随机种子保证每次运行得到完全相同的数据与数值，便于正文算例复核。

运行：
    python scripts/generate-error-metrics.py

输出：
    public/images/statistics/error-metrics-overview.svg
    public/images/statistics/rmse-vs-mae-outlier.svg
    public/images/statistics/bias-variance-decomposition.svg
"""

from __future__ import annotations

import math
import random
from pathlib import Path
from xml.etree import ElementTree

OUT_DIR = Path(__file__).resolve().parent.parent / "public" / "images" / "statistics"
SEED = 20261227

# 站点 SVG 配色（与 docs/svg-regeneration-prompts.md 保持一致）
BLUE = "#185FA5"
GREEN = "#0F6E56"
BROWN = "#854F0B"
PURPLE = "#993556"
GRAY = "#5F5E5A"
INK = "#2C2C2A"
PALE = "#F1EFE8"
LINE = "#B4B2A9"
BLUE_PALE = "#E8F0F8"
GREEN_PALE = "#EAF3EE"
FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"


# ---------------------------------------------------------------------------
# 统计量
# ---------------------------------------------------------------------------
def mean(xs: list[float]) -> float:
    return sum(xs) / len(xs)


def rms(xs: list[float]) -> float:
    return math.sqrt(mean([x * x for x in xs]))


def std(xs: list[float]) -> float:
    """描述性标准差（分母 n，与初中/本系列定义一致）。"""
    m = mean(xs)
    return math.sqrt(mean([(x - m) ** 2 for x in xs]))


def mse(errors: list[float]) -> float:
    return mean([e * e for e in errors])


def rmse(errors: list[float]) -> float:
    return math.sqrt(mse(errors))


def mae(errors: list[float]) -> float:
    return mean([abs(e) for e in errors])


# ---------------------------------------------------------------------------
# SVG 基本图元
# ---------------------------------------------------------------------------
def esc(s: str) -> str:
    return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def txt(x: float, y: float, s: str, size: int = 12, color: str = INK,
        weight: int = 400, anchor: str = "start") -> str:
    return (f'<text x="{x:.1f}" y="{y:.1f}" font-family="{FONT}" '
            f'font-size="{size}" font-weight="{weight}" fill="{color}" '
            f'text-anchor="{anchor}">{esc(s)}</text>')


def line(x1: float, y1: float, x2: float, y2: float, color: str = LINE,
         width: float = 1.0, dash: str | None = None) -> str:
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return (f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" '
            f'stroke="{color}" stroke-width="{width}"{d}/>')


def rect(x: float, y: float, w: float, h: float, fill: str = PALE,
         stroke: str | None = None, rx: float = 0) -> str:
    st = f' stroke="{stroke}" stroke-width="1"' if stroke else ""
    return (f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" '
            f'rx="{rx}" fill="{fill}"{st}/>')


def circle(cx: float, cy: float, r: float, fill: str = BLUE,
           stroke: str | None = None, width: float = 1.0) -> str:
    st = f' stroke="{stroke}" stroke-width="{width}"' if stroke else ""
    return f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r:.1f}" fill="{fill}"{st}/>'


def polyline(points: list[tuple[float, float]], color: str = BLUE, width: float = 2.0) -> str:
    pts = " ".join(f"{x:.1f},{y:.1f}" for x, y in points)
    return (f'<polyline points="{pts}" fill="none" stroke="{color}" '
            f'stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round"/>')


def svg_wrap(height: int, title: str, desc: str, body: list[str]) -> str:
    return "\n".join([
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 '
        f'{height}" width="680" height="{height}" role="img">',
        f"  <title>{esc(title)}</title>",
        f"  <desc>{esc(desc)}</desc>",
        f'  <rect x="0" y="0" width="680" height="{height}" fill="#FFFFFF"/>',
        *["  " + s for s in body],
        "</svg>",
        "",
    ])


def card(x: float, y: float, w: float, h: float, lines: list[str]) -> list[str]:
    out = [rect(x, y, w, h, PALE, LINE, 6)]
    for i, s in enumerate(lines):
        out.append(txt(x + 12, y + 22 + i * 18, s, 12, INK))
    return out


# ---------------------------------------------------------------------------
# 数据生成
# ---------------------------------------------------------------------------
def build_datasets() -> dict:
    rng = random.Random(SEED)
    n = 24
    truth = [10.0] * n
    noise = [rng.gauss(0.0, 1.0) for _ in range(n)]
    pred = [t + e for t, e in zip(truth, noise)]
    errors = [p - t for p, t in zip(pred, truth)]

    return {
        "n": n,
        "truth": truth,
        "noise": noise,
        "pred": pred,
        "errors": errors,
    }


# ---------------------------------------------------------------------------
# 图 1：RMS / 标准差 / 均值 / RMSE / MAE 同图对照
# ---------------------------------------------------------------------------
def draw_overview(data: dict) -> str:
    pred = data["pred"]
    errors = data["errors"]
    xbar = mean(pred)
    s = std(pred)
    r = rms(pred)
    e_rmse = rmse(errors)
    e_mae = mae(errors)

    H = 480
    b: list[str] = []
    b.append(txt(30, 30, "同一组数据：RMS 量到 0，标准差量到均值", 14, INK, 500))
    b.append(txt(30, 50, "24 个预测值，真值恒为 10；噪声 σ=1、无系统偏差（Python 固定种子生成）", 12, GRAY))

    # 上半：散点与水平参考线
    x0, x1 = 62.0, 520.0
    y_top, y_bot = 82.0, 250.0
    vmin, vmax = 0.0, 16.0

    def sy(v: float) -> float:
        return y_bot - (v - vmin) / (vmax - vmin) * (y_bot - y_top)

    # 刻度网格
    for v in (0, 4, 8, 12, 16):
        y = sy(v)
        b.append(line(x0, y, x1, y, PALE if v else INK, 1.0 if v else 1.4))
        b.append(txt(x0 - 8, y + 4, str(v), 11, GRAY, 400, "end"))
    b.append(txt(30, 72, "预测值", 11, GRAY))

    # ±1 标准差带
    b.append(rect(x0, sy(xbar + s), x1 - x0, sy(xbar - s) - sy(xbar + s), BLUE_PALE))
    # 均值线、RMS 线、真值线
    b.append(line(x0, sy(xbar), x1, sy(xbar), BLUE, 1.8, "6 4"))
    b.append(line(x0, sy(r), x1, sy(r), BROWN, 1.8, "3 3"))
    b.append(line(x0, sy(10.0), x1, sy(10.0), GREEN, 1.2, "2 3"))

    # 24 个散点
    for i, p in enumerate(pred):
        px = x0 + (i + 0.5) / len(pred) * (x1 - x0)
        b.append(circle(px, sy(p), 3.4, GREEN, "#FFFFFF", 0.8))

    # 右侧独立图例卡片（与数据区隔开，三条近乎重合的线不硬挤标签）
    b.append(rect(535, 88, 125, 126, PALE, LINE, 6))
    b.append(txt(547, 108, "参考线与数值", 12, INK, 500))
    b.append(line(547, 126, 575, 126, BROWN, 1.8, "3 3"))
    b.append(txt(582, 130, f"RMS {r:.2f}", 11, BROWN))
    b.append(line(547, 148, 575, 148, BLUE, 1.8, "6 4"))
    b.append(txt(582, 152, f"均值 {xbar:.2f}", 11, BLUE))
    b.append(line(547, 170, 575, 170, GREEN, 1.4, "2 3"))
    b.append(txt(582, 174, "真值 10.00", 11, GREEN))
    b.append(rect(547, 186, 28, 10, BLUE_PALE, LINE))
    b.append(txt(582, 195, f"±1σ = {s:.2f}", 11, GRAY))

    # 下半：五个指标横向条形
    b.append(txt(30, 285, "五个指标在同一组数据上的读数", 13, INK, 500))
    rows = [
        ("均值  mean", xbar, BLUE),
        ("均方根  RMS", r, BROWN),
        ("标准差  std", s, GREEN),
        ("均方根误差  RMSE", e_rmse, PURPLE),
        ("平均绝对误差  MAE", e_mae, GRAY),
    ]
    bx0, bx1 = 175.0, 560.0
    scale = 12.0
    for i, (label, value, color) in enumerate(rows):
        y = 300 + i * 24
        b.append(txt(35, y + 12, label, 12, INK))
        w = max(1.0, (value / scale) * (bx1 - bx0))
        b.append(rect(bx0, y, w, 15, color, None, 2))
        b.append(txt(bx0 + w + 8, y + 12, f"{value:.2f}", 12, color, 500))
    b.append(line(bx0, 424, bx1, 424, LINE, 1.0))
    for v in (0, 4, 8, 12):
        x = bx0 + v / scale * (bx1 - bx0)
        b.append(line(x, 424, x, 428, LINE, 1.0))
        b.append(txt(x, 440, str(v), 11, GRAY, 400, "middle"))
    b.append(txt(30, 464, "均值与 RMS 含 10 的水平基准；标准差、RMSE、MAE 只刻画波动，且 RMSE ≈ 标准差。", 12, GRAY))

    return svg_wrap(
        480,
        "RMS、标准差、均值、RMSE 与 MAE 的对照",
        "固定种子生成的 24 个预测值及五个统计量的实算结果；上方为散点与均值、RMS 参考线，下方为指标条形对照。",
        b,
    )


# ---------------------------------------------------------------------------
# 图 2：离群点幅度 a 扫过 0→10，比较 RMSE 与 MAE
# ---------------------------------------------------------------------------
def draw_outlier(data: dict) -> str:
    base = data["noise"]
    n = len(base)
    amps = [i * 0.2 for i in range(51)]  # 0.0 .. 10.0
    rmse_vals: list[float] = []
    mae_vals: list[float] = []
    for a in amps:
        e = base.copy()
        e[11] += a
        rmse_vals.append(rmse(e))
        mae_vals.append(mae(e))

    H = 420
    b: list[str] = []
    b.append(txt(30, 30, "一个离群点，怎样把 RMSE 拉得比 MAE 更高", 14, INK, 500))
    b.append(txt(30, 50, "沿用上一张的 24 个误差，只把第 12 个误差额外增大 a，其余保持不变", 12, GRAY))

    x0, x1 = 62.0, 465.0
    y0, y1 = 330.0, 84.0
    amax, vmax = 10.0, 4.0

    def sx(a: float) -> float:
        return x0 + a / amax * (x1 - x0)

    def sy(v: float) -> float:
        return y1 - v / vmax * (y1 - y0)

    for v in (0, 1, 2, 3, 4):
        y = sy(v)
        b.append(line(x0, y, x1, y, PALE if v else INK, 1.0 if v else 1.4))
        b.append(txt(x0 - 8, y + 4, str(v), 11, GRAY, 400, "end"))
    for a in (0, 2, 4, 6, 8, 10):
        x = sx(a)
        b.append(line(x, y1, x, y0, PALE, 1.0))
        b.append(txt(x, y0 + 18, str(a), 11, GRAY, 400, "middle"))
    b.append(txt(30, 72, "误差指标", 11, GRAY))
    b.append(txt((x0 + x1) / 2, 362, "离群点额外幅度 a", 12, GRAY, 400, "middle"))

    pts_rmse = [(sx(a), sy(v)) for a, v in zip(amps, rmse_vals)]
    pts_mae = [(sx(a), sy(v)) for a, v in zip(amps, mae_vals)]
    b.append(polyline(pts_rmse, BLUE, 2.4))
    b.append(polyline(pts_mae, GREEN, 2.4))
    b.append(circle(pts_rmse[-1][0], pts_rmse[-1][1], 3.6, BLUE))
    b.append(circle(pts_mae[-1][0], pts_mae[-1][1], 3.6, GREEN))
    b.append(txt(455, pts_rmse[-1][1] - 18, "RMSE", 12, BLUE, 500, "end"))
    b.append(txt(455, pts_mae[-1][1] + 26, "MAE", 12, GREEN, 500, "end"))

    # 右侧对照卡片
    b.append(rect(485, 84, 170, 246, PALE, LINE, 6))
    b.append(txt(497, 108, "a 取几个值时", 12, INK, 500))
    b.append(line(497, 118, 643, 118, LINE, 1.0))
    b.append(txt(497, 138, "a", 11, GRAY))
    b.append(txt(545, 138, "RMSE", 11, BLUE, 500))
    b.append(txt(603, 138, "MAE", 11, GREEN, 500))
    for i, a in enumerate((0.0, 4.0, 8.0)):
        idx = int(round(a / 0.2))
        y = 164 + i * 30
        b.append(txt(497, y, f"{a:.0f}", 12, INK))
        b.append(txt(545, y, f"{rmse_vals[idx]:.2f}", 12, BLUE, 500))
        b.append(txt(603, y, f"{mae_vals[idx]:.2f}", 12, GREEN, 500))
        b.append(line(497, y + 10, 643, y + 10, LINE, 0.6))
    b.append(txt(497, 266, "平方项让大误差按 a²", 11, GRAY))
    b.append(txt(497, 284, "进入 RMSE，而 MAE", 11, GRAY))
    b.append(txt(497, 302, "只按 a 线性增长。", 11, GRAY))

    b.extend(card(30, 374, 625, 34, [
        "同样一个离群点，RMSE 的涨幅明显快于 MAE：评价含异常值的系统时，二者给出的结论可能不同。",
    ]))

    return svg_wrap(
        420,
        "离群点幅度对 RMSE 与 MAE 的影响",
        "Python 逐点计算 a 从 0 到 10 时的 RMSE 与 MAE 曲线，并列出 a=0、4、8 的实算数值。",
        b,
    )


# ---------------------------------------------------------------------------
# 图 3：固定真值下的 MSE = Bias² + Var 分解
# ---------------------------------------------------------------------------
def draw_bias_variance() -> str:
    rng = random.Random(SEED + 1)
    m = 40
    cases = [
        ("① 低偏差 / 低方差", 0.0, 0.8),
        ("② 高偏差 / 低方差", 2.0, 0.8),
        ("③ 低偏差 / 高方差", 0.0, 2.2),
    ]
    results = []
    for title, bias, sigma in cases:
        preds = [10.0 + bias + rng.gauss(0.0, sigma) for _ in range(m)]
        errs = [p - 10.0 for p in preds]
        bias_sq = (mean(preds) - 10.0) ** 2
        var = std(preds) ** 2
        mse_val = mse(errs)
        results.append((title, bias, sigma, preds, bias_sq, var, mse_val))

    H = 400
    b: list[str] = []
    b.append(txt(30, 30, "MSE 可拆成两块：偏差² + 方差", 14, INK, 500))
    b.append(txt(30, 50, "真值固定为 10，每组由 Python 生成 40 个预测值；黑线=真值 10，蓝虚线=预测均值", 12, GRAY))

    col_x = [40.0, 250.0, 460.0]
    col_w = 185.0
    y_top, y_bot = 92.0, 232.0
    vmin, vmax = 2.0, 18.0

    def sy(v: float) -> float:
        return y_bot - (v - vmin) / (vmax - vmin) * (y_bot - y_top)

    for (title, bias, sigma, preds, bias_sq, var, mse_val), cx in zip(results, col_x):
        b.append(txt(cx, 78, title, 12, INK, 500))
        # 真值线
        b.append(line(cx, sy(10.0), cx + col_w, sy(10.0), INK, 1.5))
        # 预测均值线
        pm = mean(preds)
        b.append(line(cx, sy(pm), cx + col_w, sy(pm), BLUE, 1.4, "5 4"))
        # 散点
        for i, p in enumerate(preds):
            px = cx + 8 + (i / (m - 1)) * (col_w - 16)
            b.append(circle(px, sy(p), 2.8, BLUE, "#FFFFFF", 0.6))
        # 下方水平堆叠条：偏差²（棕）+ 方差（蓝）
        bar_y = 266.0
        bar_h = 18.0
        scale = 6.0  # 0..6 映射到 185px
        b1 = min(bias_sq / scale * col_w, col_w)
        b2 = min(var / scale * col_w, col_w - b1)
        b.append(rect(cx, bar_y, b1, bar_h, BROWN))
        b.append(rect(cx + b1, bar_y, b2, bar_h, BLUE))
        b.append(txt(cx, bar_y + 36, f"偏差² = {bias_sq:.2f}", 11, BROWN))
        b.append(txt(cx, bar_y + 54, f"方差   = {var:.2f}", 11, BLUE))
        b.append(txt(cx, bar_y + 72, f"MSE    = {mse_val:.2f}", 12, INK, 500))
        b.append(txt(cx, bar_y + 90, f"RMSE   = {math.sqrt(mse_val):.2f}", 11, GRAY))

    b.append(line(30, 368, 650, 368, LINE, 1.0))
    b.append(txt(30, 386, "① 与 ③ 的 MSE 很接近，但病因不同：一个偏得准却很散，一个不偏却整体错位。", 12, GRAY))
    b.append(txt(30, 404, "偏差²（棕） + 方差（蓝） = MSE；RMSE 只是把 MSE 开方，量纲回到预测值本身。", 11, GRAY))

    return svg_wrap(
        416,
        "均方误差的偏差—方差分解",
        "三组固定种子生成的 40 个预测值，演示 MSE = 偏差² + 方差，并对比 RMSE 数值。",
        b,
    )


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    data = build_datasets()
    pred, errors = data["pred"], data["errors"]

    figures = [
        ("error-metrics-overview.svg", draw_overview(data)),
        ("rmse-vs-mae-outlier.svg", draw_outlier(data)),
        ("bias-variance-decomposition.svg", draw_bias_variance()),
    ]
    for name, content in figures:
        ElementTree.fromstring(content)  # XML 合法性校验
        (OUT_DIR / name).write_text(content, encoding="utf-8")
        print(f"OK {name} ({len(content)} bytes, XML valid)")

    # 数值核对表，供正文引用
    print("\n--- 数值核对（seed = %d, n = %d, 真值恒为 10）---" % (SEED, data["n"]))
    print(f"均值 mean(yhat)   = {mean(pred):.6f}")
    print(f"RMS  rms(yhat)    = {rms(pred):.6f}")
    print(f"标准差 std(yhat)   = {std(pred):.6f}")
    print(f"MSE  mse(e)       = {mse(errors):.6f}")
    print(f"RMSE rmse(e)      = {rmse(errors):.6f}")
    print(f"MAE  mae(e)       = {mae(errors):.6f}")
    print(f"恒等式 RMS² - 均值² = {rms(pred)**2 - mean(pred)**2:.6f}  vs  std² = {std(pred)**2:.6f}")
    print(f"恒等式 RMSE² - 偏差² = {rmse(errors)**2 - mean(errors)**2:.6f}  vs  Var(e) = {std(errors)**2:.6f}")
    print("\n--- 离群点幅度 a ---")
    for a in (0.0, 4.0, 8.0, 10.0):
        e = data["noise"].copy()
        e[11] += a
        print(f"a={a:4.1f}  RMSE={rmse(e):.6f}  MAE={mae(e):.6f}")
    print("\n--- 偏差—方差分解（m = 40）---")
    rng = random.Random(SEED + 1)
    for title, bias, sigma in [
        ("① 低偏差/低方差", 0.0, 0.8),
        ("② 高偏差/低方差", 2.0, 0.8),
        ("③ 低偏差/高方差", 0.0, 2.2),
    ]:
        preds = [10.0 + bias + rng.gauss(0.0, sigma) for _ in range(40)]
        errs = [p - 10.0 for p in preds]
        bs = (mean(preds) - 10.0) ** 2
        va = std(preds) ** 2
        print(f"{title}: Bias²={bs:.4f} Var={va:.4f} MSE={mse(errs):.4f} RMSE={rmse(errs):.4f}")


if __name__ == "__main__":
    main()
