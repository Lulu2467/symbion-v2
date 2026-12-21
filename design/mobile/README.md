# Symbion 手机版设计参考（V2.0 蓝色）

对照线上：https://lulu2467.github.io/symbion-v2/

## 稿

| 文件 | 用途 |
| --- | --- |
| `board.html` | 工程对照。390×844。`?s=home` / `chats` / `thread` / `add-avatar` / `add-person` / `added` / `cosmo-home` / `cosmo-entry` / `cosmo` / `roland` / `schedule` / `mail` / `mail-detail` / `me`。 |
| `home.png` `chats.png` `thread.png` `add-avatar.png` `add-person.png` `added.png` `luo-cosmo-entry.png` `luo-cosmo.png` `me.png` | 各屏截图。 |
| `style-ref-job-app-me.jpg` `ref-symbion-home-phone.png` | 招聘 App 版式、线上 Phone 截屏。只作对照。 |

用户流程画布：https://lulu2467.github.io/symbion-v2/design/mobile/journey/ 。源文件在私有仓库 symbion-mobile-journey，这一页是公开的，方便手机打开。

在手机上打开 `design/mobile/board.html` 是一部可点的模拟器，画面铺满屏幕。电脑上仍是一部带圆角的手机，缩放到一屏里。底栏切 Home / Chats / Me。Chats 里点 Heavy-ion Physics 进会话，点 + 加好友，点加号之后可以 Open Cosmo。搜名字和搜邮箱这两屏可以互相点搜索条切换。要看这一排全部稿子，地址加上 `?board`。截图仍用 `?s=`。

首页从上往下排。左上是当前模型，右上是通知，没有搜索条，也没有菜单。点模型名会进入一整页，可以换模型、新开一个聊天、看历史，返回回到首页。问题在顶栏下面，输入框紧跟问题，不再居中。下面是 desk 和 Recommended。desk 左边是日程，点进去是一周的时间轴，可以换日期、勾完成、加一条待办。右上是 Cosmo，外面是白底，左边是较小的黑色线稿星球图标，右边标题 Cosmo，下面一行 Explore people，点进去是白底，没有蓝色渐变。还没加上的时候，中间是灰色星球和 Explore Cosmo。点进去顶栏返回在左，标题 Cosmo 居中，字号 17px。下面是搜索条 Search，再下面才是列表。搜索 Prof. Roland 或骆王宇才出现对应卡片，介绍只写 Heavy-ion physics 或 Skincare。加上之后卡片留在列表里，按钮变成 Open。打开骆王宇先到进入页：右上 SYMBION，中间是他的全身像，下面写 Symbion · 私屿、骆王宇，以及科学、极简、高效，底下是深蓝进入。点进入才到他原来的 Cosmo 主页。返回从进入页回到上一屏。打开 Prof. Roland 仍直接进他的私域。右下是 Email，外面是白底，左边是较小的黑色线稿信封图标，右边标题 Email，下面一行 Read and reply，点进去顶栏和 Cosmo 一样：返回在左，标题 Email 居中，字号 17px。下面是搜索条 Search mail，再下面是 Primary，然后是邮件列表。列表按收件箱排：左边圆头像，中间发件人、标题、摘要，右边时间和未读点。现在只有 Prof. Roland 的 Lab report，时间 9:12，摘要是 Reply to Prof. Roland about the lab report。点这一行才看正文：左上返回，下面是标题 Lab report，再下面是 GR 头像、Prof. Roland 和 9:12，正文是 Reply to Prof. Roland about the lab report。返回回到邮件列表。搜索会按发件人、标题和摘要过滤这一列。Recommended 仍是空卡片，点了没有去处。手机上打不开编辑器，所以没有 Doc、Deck、Numbers、SymTex、Code。输入框左右撑开。输入框右边是语音，点一下变成 Hold to talk，再点键盘回到打字。底栏位置不动。首页等页顶部有一点点很淡的蓝，很快淡成白。日程页是浅灰底，历史页是白底。底部的卡片带一点阴影。

底栏三项：Home · Chats · Me，只显示图标。没有 Cosmo 这一项。底栏是居中的短白胶囊，不铺满屏幕。当前项是一块几乎贴满栏高的浅灰胶囊，图标填成黑色，点选时这块胶囊滑过去。房子填黑之后，内部那条横线是白色。没选中的是灰色线稿。Home 是房子，Chats 是气泡，Me 是圆头带肩的人。Citta 仍在首页输入框里。

Chats 按微信：列表右上角 + 是 Add a friend；点进一条会话后底栏收起。二级页顶栏和一级页用同一套：返回、圆头像、名字。加好友结果右侧是加号圆钮，加上之后顶栏主操作是 Open Cosmo 胶囊。会话的内容是一块白卡片，带很轻的阴影，不用另一套气泡。邮件正文按标题、发件人、时间、正文排，不用卡片。邮件列表按发件人、标题、摘要排，时间和未读点在右边。加好友搜名字出 Avatar（骆王宇 · Skincare），搜邮箱出真人（Elena Voss · elena@symbion.test）。加上 Avatar 之后，顶栏的 Open Cosmo 进入骆王宇的进入页，点进入才到他的 Cosmo 主页。真人没有这条入口。

## 已定 / 未定

1. Home 顶栏：去掉搜索和菜单。左边是当前模型，右边是通知占位。已定。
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
