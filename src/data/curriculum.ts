export type StageName = '小学' | '初中' | '高中' | '本科' | '硕士';

export interface CurriculumLesson {
  title: string;
  article: string;
}

export interface CurriculumModule {
  title: string;
  lessons: CurriculumLesson[];
}

export interface CurriculumStage {
  name: StageName;
  note: string;
  modules: CurriculumModule[];
}

export const curriculum: CurriculumStage[] = [
  {
    name: '小学',
    note: '按《义务教育数学课程标准（2022 年版）》的四个学习领域组织。标题前的 [1–2]、[3–4]、[5–6] 表示学段，同一主题会在不同学段螺旋上升。',
    modules: [
      { title: '数与代数', lessons: [
        { title: '[1–2] 自然数与位值', article: 'arithmetic/place-value' },
        { title: '[1–2] 四则运算与估算', article: 'arithmetic/operations-and-estimation' },
        { title: '[3–4] 运算律与简便运算', article: 'arithmetic/operation-laws' },
        { title: '[3–4] 分数表示什么', article: 'arithmetic/fractions' },
        { title: '[3–4] 小数、百分数与数轴', article: 'arithmetic/decimals-and-percent' },
        { title: '[3–4] 比、比例与单位率', article: 'arithmetic/ratios-and-proportions' },
        { title: '[3–4] 单位换算与量感', article: 'arithmetic/measurement' },
        { title: '[5–6] 因数、倍数与质数', article: 'arithmetic/divisibility-and-primes' },
        { title: '[5–6] 用字母表示数与简易方程', article: 'arithmetic/letters-and-equations' },
      ]},
      { title: '图形与几何', lessons: [
        { title: '[1–2] 角与平面图形', article: 'geometry/plane-shapes' },
        { title: '[1–2] 观察物体、位置与运动', article: 'geometry/motion-and-position' },
        { title: '[3–4] 周长与面积', article: 'geometry/perimeter-and-area' },
        { title: '[3–4] 立体图形与体积', article: 'geometry/volume' },
        { title: '[5–6] 圆与多边形面积', article: 'geometry/circles-and-areas' },
      ]},
      { title: '统计与概率', lessons: [
        { title: '[1–6] 数据的收集、整理与统计图', article: 'statistics/data-and-charts' },
        { title: '[3–4] 平均数与简单统计', article: 'statistics/averages' },
        { title: '[5–6] 可能性与简单随机现象', article: 'probability/elementary-chance' },
      ]},
      { title: '综合与实践', lessons: [
        { title: '[1–6] 主题活动与数学广角', article: 'applied-math/primary-activities' },
      ]},
    ],
  },
  {
    name: '初中',
    note: '按《义务教育数学课程标准（2022 年版）》第四学段的四个学习领域组织：数与代数、图形与几何、统计与概率、综合与实践。',
    modules: [
      { title: '数与代数', lessons: [
        { title: '有理数与数轴', article: 'algebra/rational-numbers' },
        { title: '整式与因式分解', article: 'algebra/expressions-and-factoring' },
        { title: '实数与二次根式', article: 'algebra/real-numbers-and-radicals' },
        { title: '分式与分式方程', article: 'algebra/rational-expressions' },
        { title: '方程与不等式', article: 'algebra/equations-and-inequalities' },
        { title: '二元一次方程组', article: 'algebra/linear-systems' },
        { title: '一元一次不等式组', article: 'algebra/inequality-systems' },
        { title: '一元二次方程', article: 'algebra/quadratic-equations' },
        { title: '函数与映射', article: 'functions/what-is-a-function' },
        { title: '一次函数（加深）', article: 'functions/linear-functions' },
        { title: '反比例函数（加深）', article: 'functions/inverse-variation' },
        { title: '二次函数', article: 'functions/quadratic-functions' },
      ]},
      { title: '图形与几何', lessons: [
        { title: '相交线、平行线与基本作图', article: 'geometry/lines-and-angles' },
        { title: '三角形全等与证明', article: 'geometry/congruence-and-proof' },
        { title: '相似三角形', article: 'geometry/similar-triangles' },
        { title: '勾股定理', article: 'geometry/pythagorean-theorem' },
        { title: '锐角三角函数与解直角三角形', article: 'geometry/right-triangle-trig' },
        { title: '四边形与圆', article: 'geometry/quadrilaterals-and-circles' },
        { title: '图形的平移、旋转与轴对称', article: 'geometry/transformations' },
        { title: '投影与三视图', article: 'geometry/projections-and-views' },
        { title: '图形与坐标', article: 'geometry/coordinate-geometry' },
      ]},
      { title: '统计与概率', lessons: [
        { title: '抽样、方差与数据分析', article: 'statistics/sampling-and-data-analysis' },
        { title: '随机事件与概率', article: 'probability/random-events-and-probability' },
      ]},
      { title: '综合与实践', lessons: [
        { title: '项目式学习与数学建模', article: 'applied-math/project-based-learning' },
      ]},
    ],
  },
  {
    name: '高中',
    note: '系统研究函数、变化、空间关系与随机现象，开始使用更完整的证明方法。',
    modules: [
      { title: '代数与函数', lessons: [
        { title: '集合与逻辑记号', article: 'foundations/sets-and-logic' },
        { title: '多项式、方程与零点', article: 'algebra/polynomials-and-zeros' },
        { title: '指数与对数函数', article: 'functions/exponential-and-logarithmic' },
        { title: '复数：从二次方程的"没解"到平面上的旋转', article: 'algebra/complex-numbers' },
        { title: '数列与递推', article: 'algebra/sequences' },
        { title: '术语辨析：齐次、线性、次幂与阶', article: 'foundations/classification-terms' },
      ]},
      { title: '几何与三角', lessons: [
        { title: '三角函数与单位圆', article: 'geometry/trigonometric-functions' },
        { title: '向量与坐标', article: 'linear-algebra/vectors-and-linear-combinations' },
        { title: '圆锥曲线', article: 'geometry/conic-sections' },
        { title: '极坐标与参数方程', article: 'geometry/polar-coordinates' },
      ]},
      { title: '变化与数据', lessons: [
        { title: '导数的直观意义', article: 'calculus/derivative-intuition' },
        { title: '概率与随机变量', article: 'probability/random-variables' },
        { title: '数学归纳法', article: 'logic/mathematical-induction' },
      ]},
    ],
  },
  {
    name: '本科',
    note: '从会计算走向会定义、会证明；主干课程包括分析、代数、概率与离散数学。',
    modules: [
      { title: '分析基础', lessons: [
        { title: '数列与函数极限', article: 'analysis/limits' },
        { title: '连续性与完备性', article: 'analysis/continuity' },
        { title: '导数的定义与性质', article: 'calculus/derivative-intuition' },
        { title: '积分学与基本定理', article: 'calculus/integrals' },
        { title: '积分技巧：换元、分部积分与部分分式', article: 'calculus/integration-techniques' },
        { title: '微分中值定理与泰勒余项', article: 'calculus/mean-value-theorems' },
        { title: '向量分析', article: 'analysis/vector-calculus' },
        { title: '极坐标与参数方程', article: 'geometry/polar-coordinates' },
        { title: '重积分：二重、三重与坐标变换', article: 'calculus/multiple-integrals' },
        { title: '柱坐标与球坐标', article: 'analysis/cylindrical-and-spherical' },
        { title: '术语辨析：齐次、线性、次幂与阶', article: 'foundations/classification-terms' },
      ]},
      { title: '代数与结构', lessons: [
        { title: '向量与线性组合', article: 'linear-algebra/vectors-and-linear-combinations' },
        { title: '矩阵与线性方程组', article: 'linear-algebra/matrices-and-systems' },
        { title: '特征值与特征向量', article: 'linear-algebra/eigenvalues-and-eigenvectors' },
        { title: '正交投影与最小二乘', article: 'linear-algebra/orthogonality-and-least-squares' },
        { title: '线性空间与线性映射', article: 'linear-algebra/vector-spaces-and-linear-maps' },
        { title: '矩阵求导与矩阵微分', article: 'linear-algebra/matrix-calculus' },
        { title: '复数与复平面', article: 'algebra/complex-numbers' },
        { title: '群、环与域入门', article: 'algebra/abstract-algebra' },
      ]},
      { title: '微分方程', lessons: [
        { title: '常微分方程与数值方法', article: 'applied-math/ode-and-numerics' },
        { title: '拉普拉斯变换与线性系统', article: 'differential-equations/laplace-transforms' },
        { title: '相平面与稳定性', article: 'differential-equations/phase-plane-and-stability' },
        { title: '偏微分方程初步', article: 'differential-equations/pde-intro' },
      ]},
      { title: '概率、计算与证明', lessons: [
        { title: '概率空间与条件概率', article: 'probability/probability-spaces' },
        { title: '大数定律与中心极限定理', article: 'probability/laws-of-large-numbers-and-clt' },
        { title: '统计推断：估计、置信区间与假设检验', article: 'statistics/statistical-inference' },
        { title: '误差度量与模型评估', article: 'statistics/error-metrics' },
        { title: '离散数学与图论', article: 'discrete-mathematics/graph-theory' },
        { title: '组合计数：容斥、递推与生成函数', article: 'discrete-mathematics/combinatorics-counting' },
        { title: '数论基础：同余、欧拉定理与 RSA', article: 'discrete-mathematics/number-theory-basics' },
        { title: '地球坐标系与惯导坐标框架', article: 'applied-math/earth-coordinate-frames' },
      ]},
    ],
  },
  {
    name: '硕士',
    note: '按研究方向深入专题。以下是方向地图，具体选课应结合先修基础和导师/项目要求。',
    modules: [
      { title: '分析方向', lessons: [
        { title: '测度与勒贝格积分', article: 'graduate/measure-and-integration' },
        { title: '泛函分析', article: 'graduate/functional-analysis' },
        { title: '偏微分方程', article: 'graduate/partial-differential-equations' },
      ]},
      { title: '代数、几何与拓扑', lessons: [
        { title: '抽象代数与表示论', article: 'graduate/representation-theory' },
        { title: '拓扑空间与同伦', article: 'graduate/topology' },
        { title: '代数几何入门', article: 'graduate/algebraic-geometry' },
      ]},
      { title: '概率、统计与应用', lessons: [
        { title: '随机过程', article: 'graduate/stochastic-processes' },
        { title: '统计推断与学习理论', article: 'graduate/statistical-learning' },
        { title: '优化与最优控制', article: 'graduate/optimization-and-control' },
      ]},
    ],
  },
];
