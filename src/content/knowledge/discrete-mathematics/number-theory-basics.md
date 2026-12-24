---
title: 数论基础：同余、欧拉定理与 RSA
description: 从整除、带余除法与欧几里得算法出发，讲透同余与剩余类、模逆元、欧拉函数、欧拉定理与费马小定理、中国剩余定理和快速模幂，并完整走一遍 RSA 的密钥生成、加密与解密。
stages: [本科]
branches: [离散数学, 代数]
level: 进阶
studyTime: 5–6 小时
prerequisites: [因数、倍数与质数, 数学归纳法, 集合与逻辑记号, 抽象代数入门：群、环与域]
next: [抽象代数入门, 密码学, 编码理论, 组合计数]
previousArticle: discrete-mathematics/combinatorics-counting
nextArticle: applied-math/earth-coordinate-frames
order: 74
status: ready
references:
  - title: LibreTexts, Elementary Number Theory (Barrus and Clark)
    url: https://math.libretexts.org/Bookshelves/Combinatorics_and_Discrete_Mathematics/Elementary_Number_Theory_(Barrus_and_Clark)
    note: 开放初等数论教材，整除、同余、欧拉定理与数论应用讲解清晰。
  - title: MIT OCW 18.781 Theory of Numbers
    url: https://ocw.mit.edu/courses/18-781-theory-of-numbers-spring-2012/
    note: MIT 数论公开课，适合想进一步学习二次剩余、连分数与解析数论的读者。
  - title: "Oscar Levin, Discrete Mathematics: An Open Introduction (4th ed.)"
    url: https://discrete.openmathbooks.org/dmoi4.html
    note: 第 6 章有同余、模算术与 RSA 的初等介绍和练习。
recommendedReading:
  - title: MIT OCW 18.781 Theory of Numbers — course materials
    url: https://ocw.mit.edu/courses/18-781-theory-of-numbers-spring-2012/
    note: 若想把同余从“计算工具”上升到“数论结构”，可从习题与讲义继续。
---

## 引子：时钟上的算术

钟表每天走 12 小时，过了 15 点就是下午 3 点；你可以说 $15\equiv3\pmod{12}$。这种“只看余数”的运算并非简化后的权宜之计，而是一套完整的数学结构：

- 加法、乘法都相容：若 $a\equiv b$、$c\equiv d\pmod n$，则 $a+c\equiv b+d$、$ac\equiv bd\pmod n$；
- 我们只需要处理 $0,1,\dots,n-1$ 这 $n$ 个剩余类；
- 当 $n$ 为素数时，每个非零类还有乘法逆元，构成一个域 $\mathbb F_p$。

更令人惊讶的是，这些“余数规则”支撑着现代密码学：RSA 加密的安全性建立在“模 $n$ 的大数分解很困难”之上，而解密之所以正确，靠的正是欧拉定理。本文把这条链从带余除法一直铺到 RSA。

## 读前须知：符号与基础术语

- $\mathbb Z$ 是整数集，$\mathbb N$ 是自然数集；$a\mid b$ 读作“$a$ 整除 $b$”，即存在整数 $k$ 使 $b=ak$，否则记作 $a\nmid b$；$\gcd(a,b)$ 是最大公因数，$\gcd(a,b)=1$ 时称 $a,b$ **互素**。
- $a\bmod n$ 表示 $a$ 除以 $n$ 的余数（取 $0\le r<n$）；$a\equiv b\pmod n$ 表示 $n\mid(a-b)$，读作“$a$ 与 $b$ 模 $n$ 同余”。
- $\mathbb Z_n$ 是模 $n$ 的剩余类集合；$\mathbb Z_n^\times$ 是其中与 $n$ 互素、因而可逆的剩余类组成的乘法群；$a^{-1}\pmod n$ 表示 $a$ 模 $n$ 的乘法逆元。
- $\varphi(n)$ 是欧拉函数；$p,q$ 常表示素数；RSA 中 $n=pq$、$e$ 是加密指数、$d$ 是解密指数；$\operatorname{ord}$ 用于描述元素阶（后续展开）；$\lfloor x\rfloor$ 是向下取整。
- 术语：带余除法（division algorithm）、欧几里得算法（Euclidean algorithm）、贝祖定理（Bézout's identity）、同余（congruence）、剩余类（residue class）、模逆元（modular inverse）、欧拉函数（Euler's totient function）、中国剩余定理（Chinese remainder theorem）、模幂（modular exponentiation）。

## 整除、带余除法与欧几里得算法

设 $a,b\in\mathbb Z$，若存在整数 $q$ 使 $a=bq$，则称 $b$ 整除 $a$，记作 $b\mid a$。对任意整数 $a$ 与正整数 $b$，存在唯一的整数 $q,r$ 使

$$a=bq+r,\qquad 0\le r<b.$$

这里 $q$ 是商，$r$ 是余数。由它得到**欧几里得算法**：

$$\gcd(a,b)=\gcd(b,\ a\bmod b).$$

反复做带余除法，余数严格下降，最终得到最大公因数。例如求 $\gcd(252,105)$：

$$252=2\cdot105+42,\quad 105=2\cdot42+21,\quad 42=2\cdot21+0,$$

所以 $\gcd(252,105)=21$。

把带余除法的等式倒着回代，可以把最大公因数写成 $a,b$ 的整数线性组合。这就是**贝祖定理**：存在整数 $x,y$ 使

$$ax+by=\gcd(a,b).$$

对上例：

$$21=105-2\cdot42=105-2(252-2\cdot105)=5\cdot105-2\cdot252.$$

贝祖定理是求模逆元与解线性同余方程的关键工具。

## 同余与剩余类

:::definition[同余]

设 $n$ 为正整数。若 $n\mid(a-b)$，则称 $a$ 与 $b$ **模 $n$ 同余**，记作

$$a\equiv b\pmod n.$$

:::

同余是一种等价关系：自反、对称、传递。每个整数按模 $n$ 的余数落入 $n$ 个**剩余类**之一，记剩余类集合为 $\mathbb Z_n=\{0,1,\dots,n-1\}$（严格说每个元素代表一个类）。

同余运算与普通整数运算相容：

- 若 $a\equiv b\pmod n$、$c\equiv d\pmod n$，则 $a+c\equiv b+d$、$ac\equiv bd\pmod n$；
- 因此可以“先取余再计算”，也可以“先计算再取余”；
- 但**除法不能随意进行**：$ac\equiv bc\pmod n$ 不能直接推出 $a\equiv b$，除非 $\gcd(c,n)=1$。

这正是“模 $n$ 的数不能随便约分”的原因。

### 乘法逆元

若存在 $x$ 使 $ax\equiv1\pmod n$，称 $x$ 为 $a$ 模 $n$ 的**乘法逆元**，记作 $a^{-1}\pmod n$。

**存在条件**：$a$ 模 $n$ 可逆，当且仅当 $\gcd(a,n)=1$。

必要性：若 $ax\equiv1\pmod n$，则 $ax-1=kn$，任何 $a,n$ 的公因数都整除 $1$，故 $\gcd(a,n)=1$。充分性由贝祖定理：$\gcd(a,n)=1$ 给出 $ax+ny=1$，即 $ax\equiv1\pmod n$。逆元可用**扩展欧几里得算法**高效求出。

**例**：求 $7^{-1}\pmod{15}$。$7\times13=91=6\times15+1$，所以 $7^{-1}\equiv13\pmod{15}$。

## 质数、欧拉函数与欧拉定理

**算术基本定理**：每个大于 $1$ 的整数都能分解为质数的乘积，且不计顺序时分解唯一。质数有无穷多个——欧几里得的反证法：若只有有限个质数 $p_1,\dots,p_k$，则 $p_1p_2\cdots p_k+1$ 除以任一 $p_i$ 都余 $1$，必是新的质数或含有新的质因子，矛盾。

### 欧拉函数

设 $n\ge1$，**欧拉函数** $\varphi(n)$ 表示 $1\le k\le n$ 中与 $n$ 互素的整数个数。例如：

- $\varphi(6)=2$（只有 $1,5$ 与 $6$ 互素）；
- $\varphi(7)=6$；
- 若 $p$ 为质数，$\varphi(p)=p-1$；
- 若 $p$ 为质数、$k\ge1$，则 $\varphi(p^k)=p^k-p^{k-1}$（$1$ 到 $p^k$ 中不与 $p^k$ 互素的恰好是 $p$ 的倍数，共 $p^{k-1}$ 个）；
- 若 $\gcd(m,n)=1$，则 $\varphi(mn)=\varphi(m)\varphi(n)$（中国剩余定理给出双射）。

由此，若 $n=p_1^{a_1}\cdots p_k^{a_k}$，则

$$\varphi(n)=n\prod_{i=1}^k\left(1-\frac1{p_i}\right).$$

例如 $\varphi(15)=15(1-\frac13)(1-\frac15)=8$。

### 欧拉定理与费马小定理

:::definition[欧拉定理]

若 $a$ 与 $n$ 互素，则

$$a^{\varphi(n)}\equiv1\pmod n.$$

特别地，当 $n=p$ 为质数且 $p\nmid a$ 时，

$$a^{p-1}\equiv1\pmod p\qquad\text{（费马小定理）}.$$

:::

证明思路（群论视角）：模 $n$ 的可逆剩余类在乘法下构成一个群 $\mathbb Z_n^\times$，它有 $\varphi(n)$ 个元素。$\mathbb Z_n^\times$ 中所有元素乘积为 $P$，若把每个元素都乘以 $a$，得到的仍是同一组元素，所以 $a^{\varphi(n)}P\equiv P\pmod n$；两边乘 $P$ 的逆元即得 $a^{\varphi(n)}\equiv1$。这正体现了[抽象代数入门](/knowledge/algebra/abstract-algebra/)里拉格朗日定理的应用。

**例**：求 $3^{100}\bmod7$。$\varphi(7)=6$，$100=16\times6+4$，所以

$$3^{100}\equiv3^4=81\equiv4\pmod7.$$

## 中国剩余定理

:::definition[中国剩余定理]

设 $m_1,\dots,m_k$ 两两互素。同余方程组

$$x\equiv a_i\pmod{m_i},\qquad i=1,\dots,k$$

在模 $M=m_1\cdots m_k$ 下有唯一解。

:::

它等价于环同构 $\mathbb Z_M\cong\mathbb Z_{m_1}\times\cdots\times\mathbb Z_{m_k}$。构造解的办法：令 $M_i=M/m_i$，$t_i$ 为 $M_i^{-1}\bmod m_i$，则

$$x\equiv\sum_{i=1}^k a_iM_it_i\pmod M.$$

**例**：解 $x\equiv2\pmod3$、$x\equiv3\pmod5$、$x\equiv2\pmod7$。用构造公式：$M=105$，

- $M_1=35$，$35\bmod3=2$，$2^{-1}\equiv2\pmod3$，取 $t_1=2$；
- $M_2=21$，$21\bmod5=1$，取 $t_2=1$；
- $M_3=15$，$15\bmod7=1$，取 $t_3=1$。

于是

$$x\equiv2\cdot35\cdot2+3\cdot21\cdot1+2\cdot15\cdot1=140+63+30=233\equiv23\pmod{105}.$$

验证：$23\bmod3=2$，$23\bmod5=3$，$23\bmod7=2$。构造公式中每一项只在一个模数下“起作用”而在其他模数下为 $0$，本质上是正交分解的算术版本。

中国剩余定理在密码学中用于加速 RSA 解密，也出现在多项式插值、并行计算与编码理论中。

## 快速模幂：加密为什么算得动

直接算 $a^{e}$ 再取模，数字会有天文位数。**平方–乘法**（反复平方法）利用

$$a^{2k}\equiv(a^k)^2,\qquad a^{2k+1}\equiv(a^k)^2a\pmod n,$$

把模幂运算转化为 $O(\log e)$ 次模乘。以 $3^{13}\bmod7$ 为例，$13=(1101)_2$：

$$3^1=3,\quad 3^2=2,\quad 3^4=4,\quad 3^8=2\pmod7,$$

所以 $3^{13}=3^8\cdot3^4\cdot3^1\equiv2\cdot4\cdot3=24\equiv3\pmod7$。

## RSA：把欧拉定理变成公钥密码

RSA 由 Rivest、Shamir 与 Adleman 在 1977 年提出，是第一种广泛使用的公钥加密算法。它的流程如下：

1. **密钥生成**：选取两个大素数 $p,q$，计算 $n=pq$ 与 $\varphi(n)=(p-1)(q-1)$；选加密指数 $e$ 使 $\gcd(e,\varphi(n))=1$；计算 $d\equiv e^{-1}\pmod{\varphi(n)}$。公开 $(n,e)$，保密 $(p,q,d)$。
2. **加密**：对消息 $m$（$0\le m<n$）计算 $c\equiv m^e\pmod n$。
3. **解密**：计算 $m\equiv c^d\pmod n$。

**正确性**：因为 $ed\equiv1\pmod{\varphi(n)}$，存在整数 $k$ 使 $ed=1+k\varphi(n)$。若 $\gcd(m,n)=1$，由欧拉定理

$$c^d\equiv m^{ed}=m\cdot(m^{\varphi(n)})^k\equiv m\pmod n.$$

若 $\gcd(m,n)>1$（即 $m$ 被 $p$ 或 $q$ 整除），仍然成立：分别模 $p$ 与模 $q$ 验证，再用中国剩余定理拼回模 $n$。

**经典算例**：取 $p=61$、$q=53$，则 $n=3233$，$\varphi(n)=60\times52=3120$。选 $e=17$（与 $3120$ 互素），求得 $d=2753$，因为 $17\times2753=46801=15\times3120+1$。对消息 $m=65$：

$$c\equiv65^{17}\equiv2790\pmod{3233},$$

解密

$$2790^{2753}\equiv65\pmod{3233}.$$

安全性来自：已知 $n$ 与 $e$，想求 $d$ 需要先求 $\varphi(n)=(p-1)(q-1)$，等价于分解 $n$。目前大整数分解没有已知多项式时间算法；但实际使用还需填充方案（如 OAEP）、足够长的密钥与侧信道防护，不能直接拿“教科书 RSA”裸用。

## 常见误区

- **把同余当普通等式随意约分**：$2\times3\equiv2\times0\pmod6$，但 $3\not\equiv0\pmod6$；只有在乘数可逆时才能约去。
- **以为所有非零数模 $n$ 都有逆元**：$\gcd(a,n)=1$ 才可逆；例如 $2$ 在模 $6$ 下没有逆元。
- **把欧拉函数写成 $\varphi(n)=n-1$**：那只是 $n$ 为质数时的特例；一般要按质因数公式计算。
- **忘记欧拉定理的条件**：$\gcd(a,n)=1$ 不可少；例如 $2^2\equiv4\not\equiv1\pmod4$。
- **把费马小定理当质数判定充分条件**：满足 $a^{p-1}\equiv1\pmod p$ 的数不一定是质数（卡迈克尔数），需要更严格的素性测试。
- **RSA 的 $d$ 是对 $n$ 取逆**：$d$ 是对 $\varphi(n)$ 取逆，$ed\equiv1\pmod{\varphi(n)}$，不是模 $n$。
- **以为 RSA 加密就是 $m^e$ 不取模**：必须取模，否则密文长度暴露且无法解密；同样，解密必须用私钥 $d$ 模 $n$。

## 知识脉络

1. 带余除法与欧几里得算法给出最大公因数；贝祖定理给出整数线性组合；
2. 同余把整数按余数分类，运算与加法乘法相容，但除法需要可逆条件；
3. 模逆元存在当且仅当与模数互素，可用扩展欧几里得算法求；
4. 欧拉函数计数互素剩余类；欧拉定理 $a^{\varphi(n)}\equiv1$，费马小定理是其特例；
5. 中国剩余定理把模互素因子的方程组合并，对应环的直积；
6. 快速模幂使大指数模运算可行；
7. RSA 用欧拉定理保证解密正确，用大整数分解困难保证安全性。

## 练习

1. 用欧几里得算法求 $\gcd(1071,462)$，并用贝祖定理表示它。
2. 求 $2^{100}\bmod7$。
3. 求 $17^{-1}\pmod{60}$。
4. 解同余方程组 $x\equiv1\pmod4$、$x\equiv2\pmod3$、$x\equiv3\pmod5$。
5. 在 RSA 中取 $p=5,q=11,e=3$。求 $n,\varphi(n),d$，并验证消息 $m=7$ 的加密与解密。
6. 判断：若 $n=9$，哪些剩余类有乘法逆元？写出它们并求 $5^{-1}\pmod9$。

<details><summary>展开参考解答</summary>

1. $1071=2\times462+147$，$462=3\times147+21$，$147=7\times21$，所以 $\gcd=21$。回代：
$$21=462-3\times147=462-3(1071-2\times462)=7\times462-3\times1071.$$

2. $\varphi(7)=6$，$100\equiv4\pmod6$，所以 $2^{100}\equiv2^4=16\equiv2\pmod7$。

3. $17\times53=901=15\times60+1$，所以 $17^{-1}\equiv53\pmod{60}$。

4. 由 $x\equiv1\pmod4$ 设 $x=1+4k$。代入模 $3$：$1+k\equiv2\pmod3$，得 $k\equiv1\pmod3$，设 $k=1+3t$，则 $x=5+12t$。代入模 $5$：$5+12t\equiv3\pmod5$，即 $2t\equiv3\pmod5$，得 $t\equiv4\pmod5$。取 $t=4$ 得 $x=53$，所以解为 $x\equiv53\pmod{60}$。验证：$53\bmod4=1$，$53\bmod3=2$，$53\bmod5=3$。

5. $n=5\times11=55$，$\varphi(n)=4\times10=40$。$e=3$，$3\times27=81\equiv1\pmod{40}$，故 $d=27$。加密：$c\equiv7^3=343\equiv13\pmod{55}$；解密：$13^{27}\equiv7\pmod{55}$（可平方–乘法验证：$13^2=169\equiv4$，$13^4\equiv16$，$13^8\equiv256\equiv36$，$13^{16}\equiv36^2\equiv1296\equiv31$，再乘 $13^8\cdot13^2\cdot13$ 得 $31\cdot36\cdot16\cdot13$ 逐步取模 $=7$）。

6. 模 $9$ 可逆的剩余类是与 $9$ 互素的类：$1,2,4,5,7,8$，共 $\varphi(9)=6$ 个。$5\times2=10\equiv1\pmod9$，所以 $5^{-1}\equiv2\pmod9$。

</details>

## 想一想

1. 若模数 $n$ 是合数，$\mathbb Z_n$ 不是域；但其中可逆元组成的集合 $\mathbb Z_n^\times$ 是什么结构？这与“欧拉定理的群论证明”有什么关系？
2. 费马小定理的逆命题不成立（存在卡迈克尔数）。如果要设计一个“看起来随机但一定算得对”的素性测试，需要怎样绕开这些伪素数？

<details class="think-fold"><summary>展开提示</summary>

第 1 题把“可逆剩余类在乘法下封闭”逐条验证，会发现它们构成一个有限阿贝尔群，阶为 $\varphi(n)$；拉格朗日定理立刻给出欧拉定理。第 2 题可以了解米勒–拉宾测试把 $n-1$ 写成 $2^s d$ 并反复平方，以及为什么它仍可能被强伪素数欺骗，从而在工程上采用“多轮随机基 + 概率素性测试”的方案。

</details>

## 向前连接

- **抽象代数入门**：$\mathbb Z_n$ 是环，$p$ 为质数时是域；欧拉定理是拉格朗日定理的推论；
- **密码学**：RSA、Diffie–Hellman、椭圆曲线密码都建立在模运算与群结构之上；
- **编码理论**：有限域 $\mathbb F_{p^n}$ 上的线性码与里德–所罗门码；
- **组合计数**：模运算连接计数与同余，费马小定理有组合证明；
- **算法**：扩展欧几里得算法、快速模幂与概率素性测试是数论算法的核心工具。
