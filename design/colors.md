# V2.0 蓝色颜色

主题：`html[data-theme="blue"]`。
蓝色里 `--green` 是 `#3c7a94`。

## 用法

- 颜色用下面的变量或写明的色值。
- 页面和卡片用白、灰。`#3c7a94` 用在名字、强调字、选中描边、可发送按钮。

## 文字

| 用途 | 变量 | 值 |
| --- | --- | --- |
| 正文 | `--ink` | `#000000` |
| 次要字 | `--muted` | `#656d76` |
| 标签、弱字 | `--label` `--faint` | `#71777d` |
| 占位 | `--placeholder` | `#7b838d` |
| 首页输入占位 | | `#b0b4ba` |
| 强调字、问候里的名字 | `--green` `--info-em` | `#3c7a94` |
| 强调按下 | `--green-dark` | `#316479` |
| 顶栏、侧栏图标 | | `#5f6368` |
| 侧栏选中图标 | | `#1f1f1f` |
| 面板标题 | | `#1d1d1f` |
| 首页工具字 | | `#5f6670` |

## 面

| 用途 | 变量 | 值 |
| --- | --- | --- |
| 页面、主栏、卡片 | `--canvas` `--frame-bg` `--rail-bg` | `#ffffff` |
| 浅灰底 | `--surface` | `#f1f2f4` |
| 浅灰底 2 | `--surface-2` `--quiet-bg` | `#f0f2f4` |
| 强调浅底 | `--green-tint` | `#ebf5fa` |
| 强调浅底悬停 | `--green-tint-hover` | `#ddecf3` |
| 强调浅底强 | `--green-tint-strong` | `#d0e4ee` |
| 洗底 | `--green-wash` | `#f4f8fa` |
| 雾底 | `--green-mist` | `#f4f7f8` |
| 选中底、顶栏按钮打开 | `--ui-wash` | `#d4e4ee` |
| 侧栏悬停 | | `#e4e6ea` |
| 中性悬停 | | `#f6f7f8` |
| 菜单悬停 | | `#ececee` |

外框 `.frame`：

```css
background:
  radial-gradient(880px 240px at 0 0, rgba(186, 206, 218, .55), transparent 68%),
  linear-gradient(180deg, #e4eaee 0%, #eef1f3 100%);
```

`rgba(186, 206, 218, .55)`，`#e4eaee`，`#eef1f3`。

顶栏 `.osbar`：`rgba(255, 255, 255, .46)`，`backdrop-filter: blur(22px) saturate(1.45)`。
搜索框：`rgba(255, 255, 255, .78)`，描边 `0 0 0 1px rgba(20, 24, 28, .06)`。

## 线

| 用途 | 变量 | 值 |
| --- | --- | --- |
| 分割线 | `--line` | `#e6e8ec` |
| 强分割线 | `--line-strong` | `#d0d4d8` |
| 浅线 | `--quiet-line` `--chat-frame` | `#e2e4e7` |
| 浅线悬停 | `--quiet-line-hover` | `#d5d8dc` |
| 强调线 | `--green-line` | `#c5d6e0` |
| 胶囊描边 | `--ui-line-2` | `#c5d4de` |
| 胶囊描边悬停 | | `#9eb8c6` |

## 首页输入

`.ask-row`：底 `#ffffff`。阴影：

```css
0 10px 28px rgba(20, 24, 28, 0.08),
0 2px 6px rgba(20, 24, 28, 0.04),
0 0 0 1px rgba(20, 24, 28, 0.08);
```

`rgba(20, 24, 28, 0.08)`，`rgba(20, 24, 28, 0.04)`。

发送按钮默认：底 `#e6e8eb`，图标 `#6b7076`。悬停底 `#dadde1`。
发送按钮就绪：底 `--green` `#3c7a94`，图标 `#ffffff`。悬停底 `--green-dark` `#316479`。
首页工具默认：底 `#ffffff`，边 `#e6e8ec`，字 `#5f6670`。
首页工具悬停和选中：底 `--green-tint` `#ebf5fa`，边 `--green` `#3c7a94`，字 `--green-dark` `#316479`。

## 阴影

| 用途 | 值 |
| --- | --- |
| 卡片 | `rgba(0, 0, 0, .05)` |
| 卡片 2 | `rgba(0, 0, 0, .06)` |
| 浮层 | `rgba(0, 0, 0, .06)` |
| 浮层深 | `rgba(0, 0, 0, .10)` |
| 菜单 | `0 10px 28px rgba(20, 24, 28, .12)` |

## 状态和分类

| 用途 | 底 | 字 |
| --- | --- | --- |
| 退出悬停 | `#fdeceb` | `#d93025` |
| 拒绝 | `#fdecea`，边 `#f3c1bc` | `#d93025` |
| 武汉 | `#e5f4ec` | `#1f6b4a` |
| 研究 | `#f3eaf8` | `#6a4c93` |
| 课程 | `#fbf0dc` | `#9a5b12` |
| 个人 | `--ui-soft-2` `#e7f2f7` | `--green-dark` `#316479` |
| Doc 图标 | `--blue-tint` `#e8eef9` | `--blue` `#3559a8` |
| Deck 图标 | `--amber-tint` `#fbf1de` | `--amber` `#9a5b07` |
| Numbers 图标 | `#e6f2eb` | `#008b68` |
| SymTex 图标 | `--purple-tint` `#f1eaf7` | `--purple` `#6b3fa0` |
| Code 图标 | `--slate-tint` `#eceff1` | `--slate` `#37474f` |
| 提醒 | `--amber-tint` `#fbf1de` | `--amber` `#9a5b07` |

`--amber` `#9a5b07`，`--amber-tint` `#fbf1de`，`--purple` `#6b3fa0`，`--purple-tint` `#f1eaf7`，`--slate` `#37474f`，`--slate-tint` `#eceff1`，`--blue` `#3559a8`，`--blue-tint` `#e8eef9`。

## 蓝色变量

| 变量 | 值 |
| --- | --- |
| `--green-bubble` | `#3c7a94` |
| `--green-mid` | `#8aa3b0` |
| `--green-soft` | `#d7e8f0` |
| `--green-soft-deep` | `#c9dfe9` |
| `--brand-rgb` | `60, 122, 148` |
| `--toast` | `#000000` |
| `--toast-link` | `#a9c7d4` |
| `--ui-wash-2` | `#e4eef6` |
| `--ui-wash-3` | `#dceef6` |
| `--ui-soft` | `#e8f3f8` |
| `--ui-draft` | `#d3e5ef` |
| `--ui-sky` | `#d7e6f6` |
| `--ui-mist` | `#d7e8f2` |
| `--ui-paper` | `#f3f8fb` |
| `--ui-doc` | `#dbe4f4` |
| `--ui-ice` | `#f7fbfd` |
| `--ui-ink` | `#183347` |
| `--ui-ink-2` | `#245a78` |
| `--ui-ink-3` | `#24566c` |
| `--ui-ink-4` | `#3c6ea8` |
| `--ui-ink-5` | `#5d7d8c` |
| `--ui-line` | `#e4eef3` |
| `--ui-line-3` | `#c5d5de` |
| `--ui-line-4` | `#d5e4ec` |
| `--ui-line-6` | `#8eb0c0` |
| `--ui-line-7` | `#b7cdd8` |
| `--ui-line-8` | `#9ec3d4` |
| `--ui-fade` | `#d5e3ea` |
| `--ui-dot` | `#5b9bb3` |
| `--ui-dot-2` | `#7eb0c4` |
| `--ui-dot-3` | `#b7c9d2` |
| `--ui-quiet` | `#8eb8c9` |
| `--ui-bloom` | `#7aa3b5` |
| `--ui-bloom-2` | `#5b93aa` |
| `--ui-bloom-3` | `#24566a` |
| `--ui-bloom-4` | `#8eb6c6` |
| `--ui-bloom-5` | `#4d8498` |
| `--ui-info` | `#eef3f8` |
| `--ui-mine` | `#e7f3f8` |
| `--ui-ring` | `#74c1e6` |
| `--ui-ring-rgb` | `116, 193, 230` |
