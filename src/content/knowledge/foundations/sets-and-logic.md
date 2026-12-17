---
title: 集合与逻辑记号
description: 学会读写集合、集合运算和量词，为函数定义与数学证明打基础。
stages: [高中, 本科]
branches: [集合论, 数学逻辑]
level: 入门
studyTime: 2 小时
prerequisites: [自然数, 整数, 不等式]
next: [函数与映射, 子集与幂集, 命题与证明方法]
nextArticle: functions/what-is-a-function
order: 5
status: ready
references:
  - title: OpenStax, Contemporary Mathematics, 1.1 Basic Set Concepts
    url: https://openstax.org/books/contemporary-mathematics/pages/1-1-basic-set-concepts
    note: 集合表示、元素、空集与基数。
  - title: OpenStax, Contemporary Mathematics, 1.4 Set Operations with Two Sets
    url: https://openstax.org/books/contemporary-mathematics/pages/1-4-set-operations-with-two-sets
    note: 并集、交集、补集与文氏图。
recommendedReading:
  - title: OpenStax, Contemporary Mathematics, Chapter 1
    url: https://openstax.org/books/contemporary-mathematics/pages/1-introduction
    note: 从集合语言继续到计数、概率和更多集合运算。
---
:::definition[集合与逻辑记号]

**集合**是由确定对象组成的整体，$A=\{x\mid P(x)\}$ 表示「所有满足性质 $P$ 的 $x$」；$x\in A$ 表示属于关系。量词 $\forall$（任意）与 $\exists$（存在）把命题写成可判定的形式，$P\Rightarrow Q$ 表示「若 $P$ 则 $Q$」。

**术语**：集合（set）、元素（element）、子集（subset）、量词（quantifier）、命题（proposition）、蕴含（implication）。

:::


## 为什么先学集合？

函数要说“从哪些输入到哪些输出”；解方程要说“哪些数满足条件”；概率要说“哪些结果属于事件”。这些问题都需要先明确对象的范围。集合就是把一批对象放在一起研究的语言。

例如 $A=\{2,4,6,8\}$ 表示四个偶数构成的集合。集合通常用大写字母表示，元素用小写字母表示。$4\in A$ 表示 4 属于 $A$；$5\notin A$ 表示 5 不属于 $A$。

## 两种常见写法

有限集合可以逐个列出元素：$A=\{2,4,6,8\}$。如果集合有规律，可以用描述法：

$$
A=\{x\in\mathbb Z: 2\le x\le 8,\ x\text{ 是偶数}\}.
$$

竖线或冒号读作“满足……条件的”。描述法必须给出清楚的条件；“比较大的偶数”不是一个定义明确的集合，因为“比较大”没有确定标准。

集合不记录顺序，也不重复计数：$\{1,2,3\}=\{3,2,1\}=\{1,1,2,3\}$。若两个集合含有完全相同的元素，它们就是相等的集合。

## 属于和包含不是一回事

$x\in A$ 说的是一个元素属于集合。$B\subseteq A$ 说的是一个集合 $B$ 的每个元素都属于 $A$。例如，若 $A=\{1,2,3\}$、$B=\{1,3\}$，则 $1\in A$，而 $B\subseteq A$。

空集 $\varnothing$ 没有任何元素。它是每个集合的子集：不存在一个元素能证明它不是子集，所以“空集包含于 $A$”这个命题对任意 $A$ 都成立。注意 $\varnothing$ 是一个集合，而不是“什么都没有写”。

## 集合的运算

设 $A=\{1,2,3,4\}$，$B=\{3,4,5\}$。

- **并集** $A\cup B$：属于 $A$ 或 $B$ 的元素，故 $A\cup B=\{1,2,3,4,5\}$。
- **交集** $A\cap B$：同时属于两者的元素，故 $A\cap B=\{3,4\}$。
- **差集** $A\setminus B$：属于 $A$ 但不属于 $B$ 的元素，故 $A\setminus B=\{1,2\}$。

补集需要先指定全集 $U$。若 $U=\{1,2,3,4,5,6\}$，则 $A$ 在 $U$ 中的补集是 $U\setminus A=\{5,6\}$。换一个全集，补集也会变。

这几个运算对应逻辑里的“或”“且”“不”。因此集合运算和命题逻辑不是两套孤立技巧，而是用不同符号表达同样的结构。

## 命题、条件与结论

命题是可以判定真假的陈述。例如“8 是偶数”是真命题；“9 小于 4”是假命题。像 $x>3$ 这样的开放句子本身真假未定，给定 $x$ 或量化变量后才变成命题。

条件命题“若 $P$，则 $Q$”记作 $P\Rightarrow Q$。只有在 $P$ 为真而 $Q$ 为假时，这个蕴含才是假。它并不等于说“$P$ 导致 $Q$”的日常因果关系，而是一个逻辑真值关系。

例如“若整数 $n$ 是 4 的倍数，则 $n$ 是偶数”为真；反过来“若 $n$ 是偶数，则 $n$ 是 4 的倍数”为假，$n=2$ 就是反例。把条件和结论倒过来，通常不能假定仍然正确。

若 $P\Rightarrow Q$ 且 $Q\Rightarrow P$ 都成立，就可写作 $P\Leftrightarrow Q$，读作“$P$ 当且仅当 $Q$”。这表示两边等价，而不是只证明了一个方向。

## 全称与存在

量词说明命题讨论多少对象：

- $\forall x\in A,\ P(x)$：对 $A$ 中每个 $x$，$P(x)$ 都成立。
- $\exists x\in A,\ P(x)$：$A$ 中至少有一个 $x$ 使 $P(x)$ 成立。

“每个正整数都有后继”是全称命题；“存在一个正整数是平方数”是存在命题。读数学定义时，先圈出“任意”“存在”“唯一”等词，常常就能抓住证明的关键。

否定量词时，全称和存在互换：

$$
\neg(\forall x\in A\ P(x))\iff \exists x\in A\ \neg P(x).
$$

也就是说，“不是每一个都成立”只需找到一个反例；而要证明“每一个都成立”，必须覆盖定义域中的所有对象。

## 证明和反例的最小练习

要证明“所有偶数的平方都是偶数”，取任意偶数 $n$。按定义，$n=2k$，其中 $k$ 是整数，于是 $n^2=4k^2=2(2k^2)$，仍是偶数。因为 $2k^2$ 是整数，证明完成。

若要否定“所有奇数都是质数”，只需给出一个奇数反例：9 是奇数，但 $9=3\times3$，不是质数。一个反例能推翻全称命题；许多例子都成立却不能替代一般证明。

## 练习

### 1. 改写集合

把 $C=\{x\in\mathbb Z:-2\le x<3\}$ 用列举法写出。

<details><summary>查看解答</summary>

$C=\{-2,-1,0,1,2\}$。不等号 $x<3$ 是严格的，所以 3 不在集合中。
</details>

### 2. 计算集合运算

令 $A=\{1,2,3,4\}$，$B=\{3,4,5\}$。求 $A\cup B$、$A\cap B$ 和 $A\setminus B$。

<details><summary>查看解答</summary>

$A\cup B=\{1,2,3,4,5\}$，$A\cap B=\{3,4\}$，$A\setminus B=\{1,2\}$。
</details>

### 3. 找反例

判断“若 $n^2$ 是偶数，则 $n$ 是偶数”是否成立。试着用奇偶数的定义证明，或寻找反例。

<details><summary>查看提示</summary>

命题成立。反证法：若 $n$ 是奇数，则 $n=2k+1$，所以 $n^2=4k^2+4k+1=2(2k^2+2k)+1$，是奇数，与 $n^2$ 为偶数矛盾。因此 $n$ 必为偶数。
</details>

## 接下来：函数把两个集合连起来

集合提供输入和输出的范围，函数则为每个输入指定唯一输出。接着阅读[函数与映射](/knowledge/functions/what-is-a-function/)，留意“对每个”和“恰好一个”这两个量词如何构成函数的正式定义。
