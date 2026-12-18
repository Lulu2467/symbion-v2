# Symbion 手机版设计参考（V2.0 蓝色）

对照线上：https://lulu2467.github.io/symbion-v2/

## 稿

| 文件 | 用途 |
| --- | --- |
| `board.html` | 工程对照。390×844。`?s=home` / `chats` / `thread` / `add-avatar` / `add-person` / `added` / `cosmo` / `me`。 |
| `home.png` `chats.png` `thread.png` `add-avatar.png` `add-person.png` `added.png` `luo-cosmo.png` `me.png` | 各屏截图。 |
| `style-ref-job-app-me.jpg` `ref-symbion-home-phone.png` | 招聘 App 版式、线上 Phone 截屏。只作对照。 |

用户流程画布：https://lulu2467.github.io/symbion-v2/design/mobile/journey/ 。源文件在私有仓库 symbion-mobile-journey，这一页是公开的，方便手机打开。

在手机上打开 `design/mobile/board.html` 是一部可点的模拟器，画面按屏幕缩放到一屏里。底栏切 Home / Chats / Me。Chats 里点 Heavy-ion Physics 进会话，点 + 加好友，Add 之后可以 Open Cosmo。搜名字和搜邮箱这两屏可以互相点搜索条切换。要看这一排全部稿子，地址加上 `?board`。截图仍用 `?s=`。

首页问候在画面中间。左上是菜单和当前模型，右上是通知，没有搜索条。点菜单或模型名会进入一整页，可以换模型、新开一个聊天、看历史，返回回到首页。Doc、Deck、Numbers、SymTex、Code 贴在输入框上沿，输入框跟在问候下面，放在画面中部、左右撑开，不再贴着底栏。点一个工具，芯片换成这个工具里已有的文件卡片，输入框长成图标、名字和关闭的卡片，问候换成这个工具的问题。点卡片会填上 Continue 那份文件。点关闭回到芯片。输入框右边是语音，点一下变成 Hold to talk，再点键盘回到打字。底栏位置不动。各页底部都是白的，和首页一样。底部的卡片带一点阴影。

底栏三项：Home · Chats · Me，只显示图标。没有 Cosmo 这一项。底栏是居中的短白胶囊，不铺满屏幕。当前项是一块几乎贴满栏高的浅灰胶囊，图标填成黑色，点选时这块胶囊滑过去。房子填黑之后，内部那条横线是白色。没选中的是灰色线稿。Home 是房子，Chats 是气泡，Me 是圆头带肩的人。Citta 仍在首页输入框里。

Chats 按微信：列表右上角 + 是 Add a friend；点进一条会话后底栏收起。二级页顶栏和一级页用同一套：返回、圆头像、名字，主操作是右侧胶囊。会话内容是一块浅钢青卡片，不用另一套气泡。加好友搜名字出 Avatar（骆王宇 · Skincare），搜邮箱出真人（Elena Voss · elena@symbion.test）。加上 Avatar 之后，顶栏的 Open Cosmo 进入他的 Cosmo 主页。真人没有这条入口。

## 已定 / 未定

1. Home 顶栏：去掉搜索。左边是菜单和当前模型。已定。
2. Chats：微信式列表，点进会话。已定。
3. Me 三格：固定 Desk / Edit profile / Settings，还是随角色变。未定。
4. 底栏：Home / Chats / Me。已定。

```
涵盖：手机 Chats 的会话、加好友、Avatar 的 Cosmo
改现有的：无（设计参考，不进 index.html）
对照设计稿的只有这几处：Chats 的 +、会话页、Add a friend 的两种结果、加上骆王宇之后的 Open Cosmo、他的 Cosmo 主页
沿用现有系统：Add a friend、Search name or email 的规则、Added、按钮胶囊、Inter
数据从系统来：Heavy-ion Physics、Chris Dalton、Lecture 5 is at 2:30 in 6-120.、骆王宇、Skincare、elena@symbion.test、Cover for the new skincare collection
不要从稿子带入：微信绿、扫一扫、假对话、底栏上的 Cosmo、首页的 Lecture 5 slides 卡片
没写的不要补
做完用真实账号看这几处
```
