export const curriculum = [
  {
    name: '小学',
    note: '从数量、图形和日常问题出发，建立数感、运算习惯与表达能力。',
    modules: [
      { title: '数与运算', lessons: [
        { title: '自然数与位值', article: 'arithmetic/place-value' },
        { title: '四则运算与估算', article: 'arithmetic/operations-and-estimation' },
        { title: '分数表示什么', article: 'arithmetic/fractions' },
        { title: '小数、百分数与数轴', article: 'arithmetic/decimals-and-percent' },
      ]},
      { title: '数量关系', lessons: [
        { title: '比与比例', article: 'arithmetic/ratios-and-proportions' },
        { title: '单位换算与量感', article: 'arithmetic/measurement' },
        { title: '平均数与简单统计', article: 'statistics/averages' },
      ]},
      { title: '图形与空间', lessons: [
        { title: '角与平面图形', article: 'geometry/plane-shapes' },
        { title: '周长与面积', article: 'geometry/perimeter-and-area' },
        { title: '立体图形与体积', article: 'geometry/volume' },
      ]},
    ],
  },
  {
    name: '初中',
    note: '从算术过渡到代数，用符号表示关系，并学习用理由支撑几何结论。',
    modules: [
      { title: '数与代数', lessons: [
        { title: '有理数与数轴', article: 'algebra/rational-numbers' },
        { title: '整式与因式分解', article: 'algebra/expressions-and-factoring' },
        { title: '方程与不等式', article: 'algebra/equations-and-inequalities' },
      ]},
      { title: '函数与图像', lessons: [
        { title: '函数与映射', article: 'functions/what-is-a-function' },
        { title: '一次函数', article: 'functions/linear-functions' },
        { title: '反比例函数', article: 'functions/inverse-variation' },
      ]},
      { title: '几何推理', lessons: [
        { title: '三角形全等与证明', article: 'geometry/congruence-and-proof' },
        { title: '相似三角形', article: 'geometry/similar-triangles' },
        { title: '勾股定理', article: 'geometry/pythagorean-theorem' },
      ]},
    ],
  },
  {
    name: '高中',
    note: '系统研究函数、变化、空间关系与随机现象，开始使用更完整的证明方法。',
    modules: [
      { title: '代数与函数', lessons: [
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
        { title: '微分中值定理与泰勒余项', article: 'calculus/mean-value-theorems' },
        { title: '向量分析', article: 'analysis/vector-calculus' },
        { title: '极坐标与参数方程', article: 'geometry/polar-coordinates' },
        { title: '柱坐标与球坐标', article: 'analysis/cylindrical-and-spherical' },
        { title: '术语辨析：齐次、线性、次幂与阶', article: 'foundations/classification-terms' },
      ]},
      { title: '代数与结构', lessons: [
        { title: '向量与线性组合', article: 'linear-algebra/vectors-and-linear-combinations' },
        { title: '矩阵与线性方程组', article: 'linear-algebra/matrices-and-systems' },
        { title: '复数与复平面', article: 'algebra/complex-numbers' },
        { title: '群、环与域入门', article: 'algebra/abstract-algebra' },
      ]},
      { title: '概率、计算与证明', lessons: [
        { title: '概率空间与条件概率', article: 'probability/probability-spaces' },
        { title: '离散数学与图论', article: 'discrete-mathematics/graph-theory' },
        { title: '常微分方程与数值方法', article: 'applied-math/ode-and-numerics' },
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
