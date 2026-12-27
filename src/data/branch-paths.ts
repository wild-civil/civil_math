import type { BranchName } from './branches';

export interface BranchPathStep {
  title: string;
  articles: string[];
  note?: string;
}

/**
 * 每个一级分支的建议学习路线。
 * 校验：`npm run check:content` 会检查分支覆盖、文章是否存在/已发布，以及分支内文章是否都出现在路线里。
 */
export const BRANCH_PATHS: Record<BranchName, BranchPathStep[]> = {
  数与运算: [
    { title: '认识数与位值', articles: ['arithmetic/place-value', 'arithmetic/fractions', 'arithmetic/decimals-and-percent'], note: '从计数、分数到小数与百分数，先把“数怎么写、怎么比”说清楚。' },
    { title: '四则运算与数感', articles: ['arithmetic/operations-and-estimation', 'arithmetic/operation-laws', 'arithmetic/divisibility-and-primes'], note: '运算律让计算有结构，估算与整除特征建立数感。' },
    { title: '比、比例与测量', articles: ['arithmetic/ratios-and-proportions', 'arithmetic/measurement'], note: '从“几份”到“单位换算”，把数量关系与现实尺度接起来。' },
    { title: '数系扩充', articles: ['algebra/rational-numbers', 'algebra/real-numbers-and-radicals'], note: '数轴向左延长得到负数，向缝隙里填满得到实数。' },
    { title: '符号与综合应用', articles: ['arithmetic/letters-and-equations', 'applied-math/primary-activities', 'geometry/pythagorean-theorem'], note: '用字母表示数，进入方程与几何计算。' },
  ],
  代数: [
    { title: '从算术到代数', articles: ['arithmetic/operation-laws', 'arithmetic/letters-and-equations', 'algebra/expressions-and-factoring'], note: '字母不是符号游戏，而是把数量关系写成可操作的对象。' },
    { title: '方程与不等式', articles: ['algebra/equations-and-inequalities', 'algebra/linear-systems', 'algebra/inequality-systems', 'algebra/quadratic-equations'], note: '方程是“点”的约束，不等式是“范围”的约束。' },
    { title: '分式、根式与多项式', articles: ['algebra/rational-expressions', 'algebra/real-numbers-and-radicals', 'algebra/polynomials-and-zeros'], note: '把分式、根式与多项式统一到“式”的运算与零点理解。' },
    { title: '函数视角下的代数', articles: ['functions/linear-functions', 'functions/quadratic-functions'], note: '方程、不等式与图像是同一件事的三种写法。' },
    { title: '坐标、曲线与数列', articles: ['geometry/coordinate-geometry', 'geometry/conic-sections', 'geometry/polar-coordinates', 'algebra/sequences', 'algebra/complex-numbers'], note: '代数方法进入几何，离散与复数把结构继续推远。' },
    { title: '走向抽象结构', articles: ['discrete-mathematics/number-theory-basics', 'foundations/classification-terms', 'algebra/abstract-algebra'], note: '从数论的同余结构走到群、环、域的公理体系。' },
  ],
  函数: [
    { title: '函数与映射', articles: ['functions/what-is-a-function'], note: '先建立“输入—输出”的严确定义，再看图像与对应。' },
    { title: '基本初等函数', articles: ['functions/linear-functions', 'functions/inverse-variation', 'functions/quadratic-functions'], note: '一次、反比例、二次函数是变化率与形状的第一组模型。' },
    { title: '增长与周期', articles: ['functions/exponential-and-logarithmic', 'geometry/trigonometric-functions'], note: '指数描述增长与衰减，三角函数描述周期与圆上的位置。' },
    { title: '方程与离散视角', articles: ['algebra/polynomials-and-zeros', 'algebra/linear-systems', 'algebra/sequences'], note: '零点连接方程与图像，数列是定义在整数上的函数。' },
  ],
  几何: [
    { title: '图形与度量', articles: ['geometry/plane-shapes', 'geometry/lines-and-angles', 'arithmetic/measurement', 'geometry/perimeter-and-area', 'geometry/circles-and-areas'], note: '角、线、周长、面积：先建立空间语言与测量直觉。' },
    { title: '全等、相似与证明', articles: ['geometry/congruence-and-proof', 'geometry/similar-triangles', 'geometry/pythagorean-theorem', 'geometry/right-triangle-trig', 'geometry/quadrilaterals-and-circles'], note: '从“看起来一样”到“证明为什么一样”，并建立边角计算。' },
    { title: '空间与变换', articles: ['geometry/transformations', 'geometry/projections-and-views', 'geometry/volume', 'geometry/motion-and-position'], note: '用变换看不变量，用三视图连接二维与三维。' },
    { title: '坐标与解析几何', articles: ['geometry/coordinate-geometry', 'geometry/conic-sections', 'geometry/polar-coordinates', 'algebra/complex-numbers'], note: '把图形放到坐标系里，代数和几何开始互相翻译。' },
    { title: '三维坐标与应用', articles: ['geometry/trigonometric-functions', 'linear-algebra/vectors-and-linear-combinations', 'analysis/cylindrical-and-spherical', 'applied-math/earth-coordinate-frames'], note: '从平面极坐标走向球坐标、向量和真实地球坐标。' },
  ],
  数学分析: [
    { title: '极限与连续', articles: ['analysis/limits', 'analysis/continuity'], note: '把“越来越接近”变成严格语言，这是分析的地基。' },
    { title: '导数与中值定理', articles: ['calculus/derivative-intuition', 'calculus/mean-value-theorems'], note: '局部变化率如何决定整体行为。' },
    { title: '积分与计算技巧', articles: ['calculus/integrals', 'calculus/integration-techniques'], note: '先理解定积分与微积分基本定理，再系统掌握换元、分部积分、三角换元与部分分式。' },
    { title: '多元与坐标', articles: ['analysis/vector-calculus', 'geometry/polar-coordinates', 'calculus/multiple-integrals', 'analysis/cylindrical-and-spherical'], note: '偏导、梯度、散度、旋度，以及重积分在极/柱/球坐标下的体积元与雅可比。' },
    { title: '分析的应用：方程与极限定理', articles: ['differential-equations/phase-plane-and-stability', 'differential-equations/pde-intro', 'probability/laws-of-large-numbers-and-clt'], note: '把极限、导数与积分用到动力系统、偏微分方程与概率极限定理。' },
  ],
  微分方程: [
    { title: '常微分方程基础', articles: ['applied-math/ode-and-numerics'], note: '从可分离变量、一阶线性到数值解法，先学会“建方程、解方程、估计误差”。' },
    { title: '变换与稳定性', articles: ['differential-equations/laplace-transforms', 'differential-equations/phase-plane-and-stability'], note: '拉普拉斯变换把微分变成代数，相平面不解方程也能判断长期行为。' },
    { title: '偏微分方程初步', articles: ['differential-equations/pde-intro'], note: '从热传导、波动与拉普拉斯方程出发，掌握分离变量与傅里叶级数。' },
  ],
  线性代数: [
    { title: '向量与线性组合', articles: ['linear-algebra/vectors-and-linear-combinations'], note: '从箭头到线性组合，理解张成、基与线性相关。' },
    { title: '矩阵与线性方程组', articles: ['linear-algebra/matrices-and-systems'], note: '矩阵是线性变换的表格，也是方程组的系数表。' },
    { title: '特征值与正交结构', articles: ['linear-algebra/eigenvalues-and-eigenvectors', 'linear-algebra/orthogonality-and-least-squares'], note: '在不变方向上化简矩阵，再用正交投影理解最小二乘。' },
    { title: '抽象与微积分', articles: ['linear-algebra/vector-spaces-and-linear-maps', 'linear-algebra/matrix-calculus'], note: '把向量空间抽象化，并把微积分带入矩阵。' },
  ],
  概率与统计: [
    { title: '随机现象与数据', articles: ['probability/elementary-chance', 'statistics/data-and-charts', 'statistics/averages'], note: '先学会收集、整理数据，再区分可能与必然。' },
    { title: '概率入门', articles: ['probability/random-events-and-probability', 'probability/random-variables'], note: '样本空间、事件、条件概率与随机变量。' },
    { title: '公理化与极限定理', articles: ['probability/probability-spaces', 'probability/laws-of-large-numbers-and-clt'], note: '用测度论语言统一离散与连续，理解样本平均为何稳定、波动为何趋于正态。' },
    { title: '统计推断与抽样', articles: ['statistics/statistical-inference', 'statistics/sampling-and-data-analysis'], note: '从样本估计总体：置信区间、假设检验与抽样偏差。' },
    { title: '误差度量与模型评估', articles: ['statistics/error-metrics'], note: '从均值与方差推出 RMS、MSE、RMSE、MAE，用偏差—方差分解诊断误差来源。' },
  ],
  数学语言与逻辑: [
    { title: '集合与逻辑', articles: ['foundations/sets-and-logic'], note: '把“属于、包含、所有、存在”说精确。' },
    { title: '证明与归纳', articles: ['logic/mathematical-induction', 'geometry/lines-and-angles', 'geometry/congruence-and-proof'], note: '归纳法、反证法与几何证明的基本写法。' },
    { title: '概念辨析', articles: ['foundations/classification-terms'], note: '齐次、线性、次、幂、阶：把容易混淆的词拆开。' },
  ],
  离散数学: [
    { title: '图论入门', articles: ['discrete-mathematics/graph-theory'], note: '从握手定理、树与欧拉回路开始，建立离散结构的第一套工具。' },
    { title: '组合计数', articles: ['discrete-mathematics/combinatorics-counting'], note: '容斥、递推与生成函数：把“数得清”变成可验证的方法。' },
    { title: '数论基础', articles: ['discrete-mathematics/number-theory-basics'], note: '同余、模逆、欧拉定理与 RSA：模运算的代数结构与密码应用。' },
  ],
  应用数学: [
    { title: '数学建模起步', articles: ['applied-math/primary-activities', 'applied-math/project-based-learning'], note: '从数学广角到完整建模循环：假设、变量、求解、检验。' },
    { title: '工具与语言', articles: ['foundations/classification-terms', 'linear-algebra/matrix-calculus', 'linear-algebra/orthogonality-and-least-squares', 'calculus/multiple-integrals'], note: '把问题说清楚，再用矩阵、微积分、最小二乘与重积分工具求解。' },
    { title: '微分方程与真实坐标', articles: ['applied-math/ode-and-numerics', 'differential-equations/laplace-transforms', 'applied-math/earth-coordinate-frames'], note: '变化过程与空间定位：把数学落到工程与物理。' },
  ],
};
