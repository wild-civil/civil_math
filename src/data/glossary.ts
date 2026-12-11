export interface GlossaryTerm {
  zh: string;
  en: string;
  aliases?: string[];
  note?: string;
  group?: string;
  article?: string;
}

export const glossary: GlossaryTerm[] = [
  // 数学语言与基础分类
  { zh: '定义', en: 'definition', group: '数学语言', note: '规定一个对象或术语的精确含义。' },
  { zh: '定理', en: 'theorem', group: '数学语言', note: '由公理、定义和已知定理严格推出的命题。' },
  { zh: '命题', en: 'proposition', group: '数学语言', note: '可判断真假的陈述。' },
  { zh: '证明', en: 'proof', group: '数学语言', note: '从前提推出结论的严格论证链条。' },
  { zh: '集合', en: 'set', group: '数学语言', article: '/knowledge/foundations/sets-and-logic/' },
  { zh: '映射', en: 'map / mapping', aliases: ['映射', '映射关系'], group: '数学语言', note: '从一个集合到另一个集合的规则。' },
  { zh: '函数', en: 'function', group: '数学语言', article: '/knowledge/functions/what-is-a-function/' },
  { zh: '定义域', en: 'domain', group: '数学语言', note: '允许输入的自变量集合。' },
  { zh: '值域', en: 'range', group: '数学语言', note: '实际输出值构成的集合；注意与 codomain 区分。' },
  { zh: '陪域', en: 'codomain', group: '数学语言', note: '声明函数时指定的目标集合，不一定等于值域。' },
  { zh: '原像', en: 'preimage', group: '数学语言', note: '被映射到某个集合的所有输入。' },
  { zh: '恒等式', en: 'identity', group: '数学语言', note: '对允许变量恒成立的等式。' },
  { zh: '方程', en: 'equation', group: '数学语言', note: '要求未知量满足的等式。' },

  // 术语辨析篇
  { zh: '齐次', en: 'homogeneous', group: '术语辨析', article: '/knowledge/foundations/classification-terms/', note: '看语境：齐次多项式、齐次线性方程、齐次微分方程不是同一个判别问题。' },
  { zh: '线性', en: 'linear', group: '术语辨析', article: '/knowledge/foundations/classification-terms/', note: '满足叠加原理；对象通常是一次且不相乘。' },
  { zh: '非线性', en: 'nonlinear', group: '术语辨析', article: '/knowledge/foundations/classification-terms/' },
  { zh: '次数', en: 'degree', aliases: ['次'], group: '术语辨析', note: '多项式项中各变量指数之和的最大值。' },
  { zh: '幂', en: 'power', aliases: ['乘方'], group: '术语辨析', note: '形如 a^n 的运算或表达式。' },
  { zh: '指数', en: 'exponent', group: '术语辨析', note: '幂 a^n 中的 n。' },
  { zh: '阶', en: 'order', group: '术语辨析', note: '看层级：导数阶、递推阶、数值方法精度阶、矩阵阶。' },
  { zh: '非齐次', en: 'nonhomogeneous / inhomogeneous', group: '术语辨析', note: '线性方程右端不为零；不等于非线性。' },
  { zh: '常系数', en: 'constant coefficient', group: '术语辨析', note: '微分方程或多项式中系数为常数。' },
  { zh: '叠加原理', en: 'superposition principle', group: '术语辨析', note: '线性齐次方程解的线性组合仍是解。' },

  // 微积分与微分方程
  { zh: '极限', en: 'limit', group: '分析', article: '/knowledge/analysis/limits/' },
  { zh: '连续', en: 'continuity', group: '分析', article: '/knowledge/analysis/continuity/' },
  { zh: '导数', en: 'derivative', group: '分析', article: '/knowledge/calculus/derivative-intuition/' },
  { zh: '积分', en: 'integral', group: '分析', article: '/knowledge/calculus/integrals/' },
  { zh: '微分方程', en: 'differential equation', group: '微分方程', article: '/knowledge/applied-math/ode-and-numerics/' },
  { zh: '常微分方程', en: 'ordinary differential equation (ODE)', aliases: ['ODE'], group: '微分方程', article: '/knowledge/applied-math/ode-and-numerics/' },
  { zh: '偏微分方程', en: 'partial differential equation (PDE)', aliases: ['PDE'], group: '微分方程' },
  { zh: '初值问题', en: 'initial value problem (IVP)', aliases: ['IVP'], group: '微分方程' },
  { zh: '通解', en: 'general solution', group: '微分方程', note: '包含任意常数的解族。' },
  { zh: '特解', en: 'particular solution', group: '微分方程', note: '满足某一个具体方程或条件的一个解。' },
  { zh: '积分因子', en: 'integrating factor', group: '微分方程' },
  { zh: '特征方程', en: 'characteristic equation', group: '微分方程' },
  { zh: '欧拉法', en: "Euler's method", aliases: ['Euler method'], group: '数值方法' },
  { zh: '龙格-库塔法', en: 'Runge-Kutta method', aliases: ['RK4'], group: '数值方法' },
  { zh: '局部截断误差', en: 'local truncation error', group: '数值方法' },
  { zh: '全局误差', en: 'global error', group: '数值方法' },
  { zh: '精度阶', en: 'order of accuracy', group: '数值方法' },

  // 线性代数与几何
  { zh: '向量', en: 'vector', group: '线性代数', article: '/knowledge/linear-algebra/vectors-and-linear-combinations/' },
  { zh: '线性组合', en: 'linear combination', group: '线性代数', article: '/knowledge/linear-algebra/vectors-and-linear-combinations/' },
  { zh: '线性无关', en: 'linear independence', group: '线性代数' },
  { zh: '张成', en: 'span', aliases: ['生成'], group: '线性代数', note: '所有线性组合构成的集合。' },
  { zh: '基', en: 'basis', group: '线性代数' },
  { zh: '矩阵', en: 'matrix', group: '线性代数', article: '/knowledge/linear-algebra/matrix-calculus/' },
  { zh: '秩', en: 'rank', group: '线性代数' },
  { zh: '特征值', en: 'eigenvalue', group: '线性代数' },
  { zh: '特征向量', en: 'eigenvector', group: '线性代数' },
  { zh: '二次型', en: 'quadratic form', group: '线性代数' },
  { zh: '圆锥曲线', en: 'conic section', aliases: ['二次曲线'], group: '几何', article: '/knowledge/geometry/conic-sections/' },
  { zh: '椭圆', en: 'ellipse', group: '几何', article: '/knowledge/geometry/conic-sections/' },
  { zh: '双曲线', en: 'hyperbola', group: '几何', article: '/knowledge/geometry/conic-sections/' },
  { zh: '抛物线', en: 'parabola', group: '几何', article: '/knowledge/geometry/conic-sections/' },
  { zh: '焦点', en: 'focus', aliases: ['foci'], group: '几何' },
  { zh: '准线', en: 'directrix', aliases: ['directrices'], group: '几何' },
  { zh: '离心率', en: 'eccentricity', group: '几何' },
  { zh: '渐近线', en: 'asymptote', group: '几何' },
  { zh: '母线', en: 'generator / generating line', group: '几何', note: '旋转生成锥面的直线。' },
  { zh: '半顶角', en: 'semi-vertical angle', aliases: ['half-angle'], group: '几何', note: '圆锥轴线与母线之间的角。' },
  { zh: '截平面', en: 'cutting plane', group: '几何' },
  { zh: 'Dandelin 双球', en: 'Dandelin spheres', group: '几何', note: '同时与圆锥面和截平面相切的球，用来解释焦点。' },
  { zh: '极坐标', en: 'polar coordinates', group: '几何', article: '/knowledge/geometry/polar-coordinates/' },
  { zh: '柱坐标', en: 'cylindrical coordinates', group: '几何' },
  { zh: '球坐标', en: 'spherical coordinates', group: '几何' },

  // 复数
  { zh: '复数', en: 'complex number', group: '复数', article: '/knowledge/algebra/complex-numbers/' },
  { zh: '复平面', en: 'complex plane', aliases: ['Argand plane'], group: '复数' },
  { zh: '模', en: 'modulus', aliases: ['absolute value'], group: '复数', note: '复平面上到原点的距离。' },
  { zh: '辐角', en: 'argument', group: '复数' },
  { zh: '共轭复数', en: 'complex conjugate', aliases: ['共轭'], group: '复数' },
  { zh: '三角形式', en: 'polar / trigonometric form', group: '复数' },
  { zh: '棣莫弗公式', en: "De Moivre's formula", group: '复数' },
  { zh: '欧拉公式', en: "Euler's formula", group: '复数' },

  // 概率统计
  { zh: '概率', en: 'probability', group: '概率统计' },
  { zh: '随机变量', en: 'random variable', group: '概率统计', article: '/knowledge/probability/random-variables/' },
  { zh: '分布', en: 'distribution', group: '概率统计' },
  { zh: '概率密度函数', en: 'probability density function (PDF)', aliases: ['PDF'], group: '概率统计' },
  { zh: '概率质量函数', en: 'probability mass function (PMF)', aliases: ['PMF'], group: '概率统计' },
  { zh: '累积分布函数', en: 'cumulative distribution function (CDF)', aliases: ['CDF'], group: '概率统计' },
  { zh: '期望', en: 'expectation / expected value', group: '概率统计' },
  { zh: '方差', en: 'variance', group: '概率统计' },
  { zh: '标准差', en: 'standard deviation', group: '概率统计' },
  { zh: '正态分布', en: 'normal distribution', aliases: ['Gaussian distribution'], group: '概率统计' },
  { zh: '二项分布', en: 'binomial distribution', group: '概率统计' },
  { zh: '泊松分布', en: 'Poisson distribution', group: '概率统计' },
  { zh: '指数分布', en: 'exponential distribution', group: '概率统计' },

  // 坐标与惯导
  { zh: '大地纬度', en: 'geodetic latitude', group: '坐标系', article: '/knowledge/applied-math/earth-coordinate-frames/' },
  { zh: '地心纬度', en: 'geocentric latitude', group: '坐标系' },
  { zh: '大地高', en: 'geodetic height / ellipsoidal height', aliases: ['椭球高'], group: '坐标系' },
  { zh: '参考椭球', en: 'reference ellipsoid', group: '坐标系' },
  { zh: '地心地固坐标系', en: 'Earth-Centered, Earth-Fixed (ECEF)', aliases: ['ECEF'], group: '坐标系' },
  { zh: '地心惯性坐标系', en: 'Earth-Centered Inertial (ECI)', aliases: ['ECI'], group: '坐标系' },
  { zh: 'WGS84', en: 'World Geodetic System 1984', group: '坐标系' },

  // 小学 · 数与运算
  { zh: '自然数', en: 'natural number', group: '小学·数与运算', note: '用来数个数和排顺序的非负整数。' },
  { zh: '位值', en: 'place value', group: '小学·数与运算', note: '同一个数字占在不同数位上代表不同数量。' },
  { zh: '数位', en: 'digit position', group: '小学·数与运算' },
  { zh: '加法', en: 'addition', group: '小学·数与运算' },
  { zh: '减法', en: 'subtraction', group: '小学·数与运算' },
  { zh: '乘法', en: 'multiplication', group: '小学·数与运算' },
  { zh: '除法', en: 'division', group: '小学·数与运算' },
  { zh: '估算', en: 'estimation', group: '小学·数与运算', note: '用便于口算的近似数先判断量级。' },
  { zh: '运算律', en: 'laws of operations', group: '小学·数与运算' },
  { zh: '交换律', en: 'commutative law', group: '小学·数与运算' },
  { zh: '结合律', en: 'associative law', group: '小学·数与运算' },
  { zh: '分配律', en: 'distributive law', group: '小学·数与运算' },
  { zh: '分数', en: 'fraction', group: '小学·数与运算', note: '把单位 1 平均分成若干份后取其中几份。' },
  { zh: '分子', en: 'numerator', group: '小学·数与运算' },
  { zh: '分母', en: 'denominator', group: '小学·数与运算' },
  { zh: '等值分数', en: 'equivalent fraction', group: '小学·数与运算' },
  { zh: '小数', en: 'decimal', group: '小学·数与运算' },
  { zh: '百分数', en: 'percentage', group: '小学·数与运算' },
  { zh: '比', en: 'ratio', group: '小学·数与运算' },
  { zh: '比例', en: 'proportion', group: '小学·数与运算' },
  { zh: '单位率', en: 'unit rate', group: '小学·数与运算' },
  { zh: '单位', en: 'unit', group: '小学·数与运算' },
  { zh: '质数', en: 'prime number', group: '小学·数与运算' },
  { zh: '因数', en: 'factor', group: '小学·数与运算' },
  { zh: '倍数', en: 'multiple', group: '小学·数与运算' },
  { zh: '数轴', en: 'number line', group: '小学·数与运算' },
  { zh: '浓度', en: 'concentration', group: '小学·数与运算' },
  { zh: '量纲', en: 'dimension', group: '小学·数与运算' },

  // 小学 · 图形与几何
  { zh: '角', en: 'angle', group: '小学·图形与几何' },
  { zh: '三角形', en: 'triangle', group: '小学·图形与几何' },
  { zh: '四边形', en: 'quadrilateral', group: '小学·图形与几何' },
  { zh: '圆', en: 'circle', group: '小学·图形与几何' },
  { zh: '周长', en: 'perimeter', group: '小学·图形与几何' },
  { zh: '面积', en: 'area', group: '小学·图形与几何' },
  { zh: '体积', en: 'volume', group: '小学·图形与几何' },
  { zh: '表面积', en: 'surface area', group: '小学·图形与几何' },

  // 小学 · 统计与概率
  { zh: '平均数', en: 'mean / average', group: '小学·统计与概率' },
  { zh: '中位数', en: 'median', group: '小学·统计与概率' },
  { zh: '众数', en: 'mode', group: '小学·统计与概率' },
  { zh: '可能性', en: 'likelihood', group: '小学·统计与概率' },
  { zh: '统计图', en: 'statistical chart', group: '小学·统计与概率' },

  // 初中 · 数与代数
  { zh: '实数', en: 'real number', group: '初中·数与代数' },
  { zh: '无理数', en: 'irrational number', group: '初中·数与代数' },
  { zh: '平方根', en: 'square root', group: '初中·数与代数' },
  { zh: '算术平方根', en: 'principal square root', group: '初中·数与代数' },
  { zh: '二次根式', en: 'radical expression', group: '初中·数与代数' },
  { zh: '一元二次方程', en: 'quadratic equation', group: '初中·数与代数' },
  { zh: '判别式', en: 'discriminant', group: '初中·数与代数' },
  { zh: '求根公式', en: 'quadratic formula', group: '初中·数与代数' },
  { zh: '配方法', en: 'completing the square', group: '初中·数与代数' },
  { zh: '抛物线', en: 'parabola', group: '初中·数与代数' },
  { zh: '对称轴', en: 'axis of symmetry', group: '初中·数与代数' },
  { zh: '顶点', en: 'vertex', group: '初中·数与代数' },
  { zh: '根与系数的关系', en: 'relation between roots and coefficients', group: '初中·数与代数' },

  { zh: '分式', en: 'rational expression', group: '初中·数与代数' },
  { zh: '分式方程', en: 'rational equation', group: '初中·数与代数' },
  { zh: '约分', en: 'reducing a fraction', group: '初中·数与代数' },
  { zh: '通分', en: 'common denominator', group: '初中·数与代数' },
  { zh: '增根', en: 'extraneous root', group: '初中·数与代数' },
  { zh: '二元一次方程组', en: 'system of linear equations in two variables', group: '初中·数与代数' },
  { zh: '代入消元', en: 'elimination by substitution', group: '初中·数与代数' },
  { zh: '加减消元', en: 'elimination by addition and subtraction', group: '初中·数与代数' },
  { zh: '一元一次不等式组', en: 'system of linear inequalities in one variable', group: '初中·数与代数' },
  { zh: '交集', en: 'intersection', group: '初中·数与代数' },

  // 初中 · 图形与几何
  { zh: '对顶角', en: 'vertical angles', group: '初中·图形与几何' },
  { zh: '邻补角', en: 'linear pair', group: '初中·图形与几何' },
  { zh: '同位角', en: 'corresponding angles', group: '初中·图形与几何' },
  { zh: '内错角', en: 'alternate interior angles', group: '初中·图形与几何' },
  { zh: '同旁内角', en: 'same-side interior angles', group: '初中·图形与几何' },
  { zh: '尺规作图', en: 'compass-and-straightedge construction', group: '初中·图形与几何' },
  { zh: '正弦', en: 'sine', group: '初中·图形与几何' },
  { zh: '余弦', en: 'cosine', group: '初中·图形与几何' },
  { zh: '正切', en: 'tangent', group: '初中·图形与几何' },
  { zh: '仰角', en: 'angle of elevation', group: '初中·图形与几何' },
  { zh: '俯角', en: 'angle of depression', group: '初中·图形与几何' },
  { zh: '解直角三角形', en: 'solving a right triangle', group: '初中·图形与几何' },
  { zh: '平行投影', en: 'parallel projection', group: '初中·图形与几何' },
  { zh: '中心投影', en: 'central projection', group: '初中·图形与几何' },
  { zh: '正投影', en: 'orthographic projection', group: '初中·图形与几何' },
  { zh: '三视图', en: 'three-view drawing / orthographic views', group: '初中·图形与几何' },
  { zh: '主视图', en: 'front view', group: '初中·图形与几何' },
  { zh: '左视图', en: 'side view', group: '初中·图形与几何' },
  { zh: '俯视图', en: 'top view', group: '初中·图形与几何' },
  { zh: '平行四边形', en: 'parallelogram', group: '初中·图形与几何' },
  { zh: '矩形', en: 'rectangle', group: '初中·图形与几何' },
  { zh: '菱形', en: 'rhombus', group: '初中·图形与几何' },
  { zh: '圆周角', en: 'inscribed angle', group: '初中·图形与几何' },
  { zh: '切线', en: 'tangent line', group: '初中·图形与几何' },
  { zh: '平移', en: 'translation', group: '初中·图形与几何' },
  { zh: '旋转', en: 'rotation', group: '初中·图形与几何' },
  { zh: '轴对称', en: 'axial symmetry / reflection', group: '初中·图形与几何' },
  { zh: '全等变换', en: 'rigid transformation', group: '初中·图形与几何' },
  { zh: '中心对称', en: 'central symmetry', group: '初中·图形与几何' },
  { zh: '平面直角坐标系', en: 'Cartesian coordinate system', group: '初中·图形与几何' },
  { zh: '位似', en: 'homothety / dilation', group: '初中·图形与几何' },

  // 初中 · 统计与概率
  { zh: '总体', en: 'population', group: '初中·统计与概率' },
  { zh: '样本', en: 'sample', group: '初中·统计与概率' },
  { zh: '抽样', en: 'sampling', group: '初中·统计与概率' },
  { zh: '频数', en: 'frequency count', group: '初中·统计与概率' },
  { zh: '频率', en: 'relative frequency', group: '初中·统计与概率' },
  { zh: '频数分布直方图', en: 'frequency histogram', group: '初中·统计与概率' },
  { zh: '随机事件', en: 'random event', group: '初中·统计与概率' },
  { zh: '树状图', en: 'tree diagram', group: '初中·统计与概率' },
  { zh: '列表法', en: 'listing method', group: '初中·统计与概率' },
  { zh: '用频率估计概率', en: 'estimating probability by frequency', group: '初中·统计与概率' },

  // 初中 · 综合与实践
  { zh: '数学建模', en: 'mathematical modeling', group: '初中·综合与实践' },
  { zh: '项目式学习', en: 'project-based learning', group: '初中·综合与实践' },
  { zh: '模型检验', en: 'model validation', group: '初中·综合与实践' },
];

export const glossaryByZh = new Map(glossary.map((item) => [item.zh, item]));
export const glossaryGroups = [...new Set(glossary.map((item) => item.group ?? '其他'))];

export function findGlossaryTerm(query: string): GlossaryTerm | undefined {
  const normalized = query.trim().toLocaleLowerCase();
  return glossary.find((item) =>
    item.zh === query ||
    item.en.toLocaleLowerCase() === normalized ||
    (item.aliases ?? []).some((alias) => alias.toLocaleLowerCase() === normalized),
  );
}
