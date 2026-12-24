export const BRANCHES = [
  { name: '数与运算', description: '数感、四则运算、分数小数、比与比例、单位换算' },
  { name: '代数', description: '代数式、方程与不等式、多项式、数列、复数与解析几何' },
  { name: '函数', description: '函数与映射、基本初等函数、图像与性质' },
  { name: '几何', description: '平面与立体图形、测量、三角、坐标与圆锥曲线' },
  { name: '数学分析', description: '极限、连续、导数与积分、多元微积分' },
  { name: '微分方程', description: '常微分方程、定性与数值解法' },
  { name: '线性代数', description: '向量、矩阵、线性变换与矩阵微积分' },
  { name: '概率与统计', description: '随机事件、随机变量、数据收集与统计分析' },
  { name: '数学语言与逻辑', description: '集合、逻辑、命题、证明与归纳法' },
  { name: '离散数学', description: '计数、图论、组合与离散结构' },
  { name: '应用数学', description: '数学建模、数值方法、坐标框架与实际应用' },
] as const;

export type BranchName = (typeof BRANCHES)[number]['name'];

export const BRANCH_NAMES = BRANCHES.map((branch) => branch.name) as [BranchName, ...BranchName[]];

export const plannedBranches = ['抽象代数', '拓扑学', '数值分析', '优化与运筹学'] as const;
