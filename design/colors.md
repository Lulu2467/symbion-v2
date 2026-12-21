# V2.0 蓝色颜色

主题：`html[data-theme="blue"]`。
蓝色里 `--green` 是 `#3c7a94` $\color{#3c7a94}{\blacksquare}$。

## 用法

- 颜色用下面的变量或写明的色值。
- 页面和卡片用白、灰。`#3c7a94` $\color{#3c7a94}{\blacksquare}$ 用在名字、强调字、选中描边、可发送按钮。

## 文字

| 用途 | 变量 | 值 |
| --- | --- | --- |
| 正文 | `--ink` | `#000000` $\color{#000000}{\blacksquare}$ |
| 次要字 | `--muted` | `#656d76` $\color{#656d76}{\blacksquare}$ |
| 标签、弱字 | `--label` `--faint` | `#71777d` $\color{#71777d}{\blacksquare}$ |
| 占位 | `--placeholder` | `#7b838d` $\color{#7b838d}{\blacksquare}$ |
| 首页输入占位 | | `#b0b4ba` $\color{#b0b4ba}{\blacksquare}$ |
| 强调字、问候里的名字 | `--green` `--info-em` | `#3c7a94` $\color{#3c7a94}{\blacksquare}$ |
| 强调按下 | `--green-dark` | `#316479` $\color{#316479}{\blacksquare}$ |
| 顶栏、侧栏图标 | | `#5f6368` $\color{#5f6368}{\blacksquare}$ |
| 侧栏选中图标 | | `#1f1f1f` $\color{#1f1f1f}{\blacksquare}$ |
| 面板标题 | | `#1d1d1f` $\color{#1d1d1f}{\blacksquare}$ |
| 首页工具字 | | `#5f6670` $\color{#5f6670}{\blacksquare}$ |

## 面

| 用途 | 变量 | 值 |
| --- | --- | --- |
| 页面、主栏、卡片 | `--canvas` `--frame-bg` `--rail-bg` | `#ffffff` $\color{#d0d4d8}{\square}$ |
| 浅灰底 | `--surface` | `#f1f2f4` $\color{#f1f2f4}{\blacksquare}$ |
| 浅灰底 2 | `--surface-2` `--quiet-bg` | `#f0f2f4` $\color{#f0f2f4}{\blacksquare}$ |
| 强调浅底 | `--green-tint` | `#ebf5fa` $\color{#ebf5fa}{\blacksquare}$ |
| 强调浅底悬停 | `--green-tint-hover` | `#ddecf3` $\color{#ddecf3}{\blacksquare}$ |
| 强调浅底强 | `--green-tint-strong` | `#d0e4ee` $\color{#d0e4ee}{\blacksquare}$ |
| 洗底 | `--green-wash` | `#f4f8fa` $\color{#f4f8fa}{\blacksquare}$ |
| 雾底 | `--green-mist` | `#f4f7f8` $\color{#f4f7f8}{\blacksquare}$ |
| 选中底、顶栏按钮打开 | `--ui-wash` | `#d4e4ee` $\color{#d4e4ee}{\blacksquare}$ |
| 侧栏悬停 | | `#e4e6ea` $\color{#e4e6ea}{\blacksquare}$ |
| 中性悬停 | | `#f6f7f8` $\color{#f6f7f8}{\blacksquare}$ |
| 菜单悬停 | | `#ececee` $\color{#ececee}{\blacksquare}$ |

外框 `.frame`：

```css
background:
  radial-gradient(880px 240px at 0 0, rgba(186, 206, 218, .55), transparent 68%),
  linear-gradient(180deg, #e4eaee 0%, #eef1f3 100%);
```

`rgba(186, 206, 218, .55)` $\color{#baceda}{\blacksquare}$，`#e4eaee` $\color{#e4eaee}{\blacksquare}$，`#eef1f3` $\color{#eef1f3}{\blacksquare}$。

顶栏 `.osbar`：`rgba(255, 255, 255, .46)` $\color{#d0d4d8}{\square}$，`backdrop-filter: blur(22px) saturate(1.45)`。
搜索框：`rgba(255, 255, 255, .78)` $\color{#d0d4d8}{\square}$，描边 `0 0 0 1px rgba(20, 24, 28, .06)` $\color{#14181c}{\blacksquare}$。

## 线

| 用途 | 变量 | 值 |
| --- | --- | --- |
| 分割线 | `--line` | `#e6e8ec` $\color{#e6e8ec}{\blacksquare}$ |
| 强分割线 | `--line-strong` | `#d0d4d8` $\color{#d0d4d8}{\blacksquare}$ |
| 浅线 | `--quiet-line` `--chat-frame` | `#e2e4e7` $\color{#e2e4e7}{\blacksquare}$ |
| 浅线悬停 | `--quiet-line-hover` | `#d5d8dc` $\color{#d5d8dc}{\blacksquare}$ |
| 强调线 | `--green-line` | `#c5d6e0` $\color{#c5d6e0}{\blacksquare}$ |
| 胶囊描边 | `--ui-line-2` | `#c5d4de` $\color{#c5d4de}{\blacksquare}$ |
| 胶囊描边悬停 | | `#9eb8c6` $\color{#9eb8c6}{\blacksquare}$ |

## 首页输入

`.ask-row`：底 `#ffffff` $\color{#d0d4d8}{\square}$。阴影：

```css
0 10px 28px rgba(20, 24, 28, 0.08),
0 2px 6px rgba(20, 24, 28, 0.04),
0 0 0 1px rgba(20, 24, 28, 0.08);
```

`rgba(20, 24, 28, 0.08)` $\color{#14181c}{\blacksquare}$，`rgba(20, 24, 28, 0.04)` $\color{#14181c}{\blacksquare}$。

发送按钮默认：底 `#e6e8eb` $\color{#e6e8eb}{\blacksquare}$，图标 `#6b7076` $\color{#6b7076}{\blacksquare}$。悬停底 `#dadde1` $\color{#dadde1}{\blacksquare}$。
发送按钮就绪：底 `--green` `#3c7a94` $\color{#3c7a94}{\blacksquare}$，图标 `#ffffff` $\color{#d0d4d8}{\square}$。悬停底 `--green-dark` `#316479` $\color{#316479}{\blacksquare}$。
首页工具默认：底 `#ffffff` $\color{#d0d4d8}{\square}$，边 `#e6e8ec` $\color{#e6e8ec}{\blacksquare}$，字 `#5f6670` $\color{#5f6670}{\blacksquare}$。
首页工具悬停和选中：底 `--green-tint` `#ebf5fa` $\color{#ebf5fa}{\blacksquare}$，边 `--green` `#3c7a94` $\color{#3c7a94}{\blacksquare}$，字 `--green-dark` `#316479` $\color{#316479}{\blacksquare}$。

## 阴影

| 用途 | 值 |
| --- | --- |
| 卡片 | `rgba(0, 0, 0, .05)` $\color{#000000}{\blacksquare}$ |
| 卡片 2 | `rgba(0, 0, 0, .06)` $\color{#000000}{\blacksquare}$ |
| 浮层 | `rgba(0, 0, 0, .06)` $\color{#000000}{\blacksquare}$ |
| 浮层深 | `rgba(0, 0, 0, .10)` $\color{#000000}{\blacksquare}$ |
| 菜单 | `0 10px 28px rgba(20, 24, 28, .12)` $\color{#14181c}{\blacksquare}$ |

## 状态和分类

| 用途 | 底 | 字 |
| --- | --- | --- |
| 退出悬停 | `#fdeceb` $\color{#fdeceb}{\blacksquare}$ | `#d93025` $\color{#d93025}{\blacksquare}$ |
| 拒绝 | `#fdecea` $\color{#fdecea}{\blacksquare}$，边 `#f3c1bc` $\color{#f3c1bc}{\blacksquare}$ | `#d93025` $\color{#d93025}{\blacksquare}$ |
| 武汉 | `#e5f4ec` $\color{#e5f4ec}{\blacksquare}$ | `#1f6b4a` $\color{#1f6b4a}{\blacksquare}$ |
| 研究 | `#f3eaf8` $\color{#f3eaf8}{\blacksquare}$ | `#6a4c93` $\color{#6a4c93}{\blacksquare}$ |
| 课程 | `#fbf0dc` $\color{#fbf0dc}{\blacksquare}$ | `#9a5b12` $\color{#9a5b12}{\blacksquare}$ |
| 个人 | `--ui-soft-2` `#e7f2f7` $\color{#e7f2f7}{\blacksquare}$ | `--green-dark` `#316479` $\color{#316479}{\blacksquare}$ |
| Doc 图标 | `--blue-tint` `#e8eef9` $\color{#e8eef9}{\blacksquare}$ | `--blue` `#3559a8` $\color{#3559a8}{\blacksquare}$ |
| Deck 图标 | `--amber-tint` `#fbf1de` $\color{#fbf1de}{\blacksquare}$ | `--amber` `#9a5b07` $\color{#9a5b07}{\blacksquare}$ |
| Numbers 图标 | `#e6f2eb` $\color{#e6f2eb}{\blacksquare}$ | `#008b68` $\color{#008b68}{\blacksquare}$ |
| SymTex 图标 | `--purple-tint` `#f1eaf7` $\color{#f1eaf7}{\blacksquare}$ | `--purple` `#6b3fa0` $\color{#6b3fa0}{\blacksquare}$ |
| Code 图标 | `--slate-tint` `#eceff1` $\color{#eceff1}{\blacksquare}$ | `--slate` `#37474f` $\color{#37474f}{\blacksquare}$ |
| 提醒 | `--amber-tint` `#fbf1de` $\color{#fbf1de}{\blacksquare}$ | `--amber` `#9a5b07` $\color{#9a5b07}{\blacksquare}$ |

`--amber` `#9a5b07` $\color{#9a5b07}{\blacksquare}$，`--amber-tint` `#fbf1de` $\color{#fbf1de}{\blacksquare}$，`--purple` `#6b3fa0` $\color{#6b3fa0}{\blacksquare}$，`--purple-tint` `#f1eaf7` $\color{#f1eaf7}{\blacksquare}$，`--slate` `#37474f` $\color{#37474f}{\blacksquare}$，`--slate-tint` `#eceff1` $\color{#eceff1}{\blacksquare}$，`--blue` `#3559a8` $\color{#3559a8}{\blacksquare}$，`--blue-tint` `#e8eef9` $\color{#e8eef9}{\blacksquare}$。

## 蓝色变量

| 变量 | 值 |
| --- | --- |
| `--green-bubble` | `#3c7a94` $\color{#3c7a94}{\blacksquare}$ |
| `--green-mid` | `#8aa3b0` $\color{#8aa3b0}{\blacksquare}$ |
| `--green-soft` | `#d7e8f0` $\color{#d7e8f0}{\blacksquare}$ |
| `--green-soft-deep` | `#c9dfe9` $\color{#c9dfe9}{\blacksquare}$ |
| `--brand-rgb` | `60, 122, 148` $\color{#3c7a94}{\blacksquare}$ |
| `--toast` | `#000000` $\color{#000000}{\blacksquare}$ |
| `--toast-link` | `#a9c7d4` $\color{#a9c7d4}{\blacksquare}$ |
| `--ui-wash-2` | `#e4eef6` $\color{#e4eef6}{\blacksquare}$ |
| `--ui-wash-3` | `#dceef6` $\color{#dceef6}{\blacksquare}$ |
| `--ui-soft` | `#e8f3f8` $\color{#e8f3f8}{\blacksquare}$ |
| `--ui-draft` | `#d3e5ef` $\color{#d3e5ef}{\blacksquare}$ |
| `--ui-sky` | `#d7e6f6` $\color{#d7e6f6}{\blacksquare}$ |
| `--ui-mist` | `#d7e8f2` $\color{#d7e8f2}{\blacksquare}$ |
| `--ui-paper` | `#f3f8fb` $\color{#f3f8fb}{\blacksquare}$ |
| `--ui-doc` | `#dbe4f4` $\color{#dbe4f4}{\blacksquare}$ |
| `--ui-ice` | `#f7fbfd` $\color{#f7fbfd}{\blacksquare}$ |
| `--ui-ink` | `#183347` $\color{#183347}{\blacksquare}$ |
| `--ui-ink-2` | `#245a78` $\color{#245a78}{\blacksquare}$ |
| `--ui-ink-3` | `#24566c` $\color{#24566c}{\blacksquare}$ |
| `--ui-ink-4` | `#3c6ea8` $\color{#3c6ea8}{\blacksquare}$ |
| `--ui-ink-5` | `#5d7d8c` $\color{#5d7d8c}{\blacksquare}$ |
| `--ui-line` | `#e4eef3` $\color{#e4eef3}{\blacksquare}$ |
| `--ui-line-3` | `#c5d5de` $\color{#c5d5de}{\blacksquare}$ |
| `--ui-line-4` | `#d5e4ec` $\color{#d5e4ec}{\blacksquare}$ |
| `--ui-line-6` | `#8eb0c0` $\color{#8eb0c0}{\blacksquare}$ |
| `--ui-line-7` | `#b7cdd8` $\color{#b7cdd8}{\blacksquare}$ |
| `--ui-line-8` | `#9ec3d4` $\color{#9ec3d4}{\blacksquare}$ |
| `--ui-fade` | `#d5e3ea` $\color{#d5e3ea}{\blacksquare}$ |
| `--ui-dot` | `#5b9bb3` $\color{#5b9bb3}{\blacksquare}$ |
| `--ui-dot-2` | `#7eb0c4` $\color{#7eb0c4}{\blacksquare}$ |
| `--ui-dot-3` | `#b7c9d2` $\color{#b7c9d2}{\blacksquare}$ |
| `--ui-quiet` | `#8eb8c9` $\color{#8eb8c9}{\blacksquare}$ |
| `--ui-bloom` | `#7aa3b5` $\color{#7aa3b5}{\blacksquare}$ |
| `--ui-bloom-2` | `#5b93aa` $\color{#5b93aa}{\blacksquare}$ |
| `--ui-bloom-3` | `#24566a` $\color{#24566a}{\blacksquare}$ |
| `--ui-bloom-4` | `#8eb6c6` $\color{#8eb6c6}{\blacksquare}$ |
| `--ui-bloom-5` | `#4d8498` $\color{#4d8498}{\blacksquare}$ |
| `--ui-info` | `#eef3f8` $\color{#eef3f8}{\blacksquare}$ |
| `--ui-mine` | `#e7f3f8` $\color{#e7f3f8}{\blacksquare}$ |
| `--ui-ring` | `#74c1e6` $\color{#74c1e6}{\blacksquare}$ |
| `--ui-ring-rgb` | `116, 193, 230` $\color{#74c1e6}{\blacksquare}$ |
