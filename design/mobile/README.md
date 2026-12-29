# Symbion 手机版设计参考（V2.0 蓝色）

对照线上：https://lulu2467.github.io/symbion-v2/

## 稿

| 文件 | 用途 |
| --- | --- |
| `board.html` | 工程对照。390×844。`?s=home` / `chats` / `thread` / `add-avatar` / `add-person` / `added` / `cosmo-home` / `cosmo-entry` / `cosmo` / `roland` / `schedule` / `mail` / `mail-detail` / `me` / `profile` / `settings`。 |
| `board-v2.html` | 从 `board.html` 复制的新一版。打开：https://lulu2467.github.io/symbion-v2/design/mobile/board-v2.html 。首页是两张对话卡片，左右滑动切换 Prof. Roland's avatar 和骆王宇。在卡片里发出的内容会进 Chats。 |
| `home.png` `chats.png` `thread.png` `add-avatar.png` `add-person.png` `added.png` `luo-cosmo-entry.png` `luo-cosmo.png` `me.png` | 各屏截图。 |
| `style-ref-job-app-me.jpg` `ref-symbion-home-phone.png` | 招聘 App 版式、线上 Phone 截屏。只作对照。 |

用户流程画布：https://lulu2467.github.io/symbion-v2/design/mobile/journey/ 。源文件在私有仓库 symbion-mobile-journey，这一页是公开的，方便手机打开。

在手机上打开 `design/mobile/board.html` 是一部可点的模拟器，画面铺满屏幕。默认仍进 Home。登录看 `?login`，onboarding 看 `?onboarding`。登录沿用手机号或邮箱和密码；格式对了就进入现在的 Lulu 原型。第一次从登录进来会走 onboarding：一句说明、选 Gunther Roland 或骆王宇、看他的 Cosmo、再到 Chat。Roland 的会话里发出一句后回到 Home。骆王宇的会话现在还不能发消息，打开后回到 Home。每一步都可以跳过。电脑上仍是一部带圆角的手机，缩放到一屏里。底栏切 Home / Chats / Cosmo / Me。Chats 里点 Heavy-ion Physics 进会话，点 + 可选 Create a group 或 Add a friend，加好友之后可以 Open Cosmo。搜名字和搜邮箱这两屏可以互相点搜索条切换。要看这一排全部稿子，地址加上 `?board`。截图仍用 `?s=`。

首页从上往下排。左上是当前模型 Citta，没有通知铃，没有搜索条，也没有菜单。点 Citta 打开切换层：Citta、骆王宇、Prof. Roland、Add avatar。问题 What do you want to work on? 在顶栏下面。问题下面是两张并排的人：Gunther Roland · Heavy-ion physics，骆王宇 · Skincare，左边是圆头像。点 Gunther Roland 直接进他的 Cosmo。点骆王宇先到进入页：右上 SYMBION，中间是他的全身像，下面写 Symbion · 私屿、骆王宇，以及科学、极简、高效，底下是深蓝进入。点进入才到他原来的 Cosmo 主页。返回从进入页回到上一屏。中间留白。Ask Citta 停在底栏上方，输入框是半透明玻璃，对话可以从底下滚过去。对话滚到输入框上方时，底部渐变和线上右侧 Citta 对话框一样。点输入框进入打字页，点加号出照片层。拍照在左，右边排着几张照片，点一张就附上。图片是缩略图，叉号在角上。手机端 AI 对话还不能处理文件，加号层里先不放文件。点语音进入 Hold to talk。输入框聚焦时边框、底色、阴影不变。首页不再放 desk 和 Recommended。日程页、Cosmo 搜索列表、邮件列表仍在稿里，地址分别是 `?s=schedule`、`?s=cosmo-home`、`?s=mail`。Cosmo 仍是白底。搜索下面是 Gunther Roland 和骆王宇两张卡片，介绍只写 Heavy-ion physics 或 Skincare，右边是 Follow。点 Follow 变成 Following，再点回到 Follow。点卡片：Prof. Roland 直接进他的私域，骆王宇先到进入页。返回回到 Cosmo。搜索按名字和介绍过滤这两张卡片。人物页是封面、头像、Heavy-ion physics · MIT 或 Skincare、帖子和点赞数、Chat with Avatar 和 Follow。Roland 有 Threads、Courses、Token Mall。骆王宇有 Threads、档案、化妆台、Token Mall。Token Mall 写 Token Mall waits for the Token wallet. Chat with Avatar 进现有会话。私聊从 Chats 进。Me 上面是 Profile 和 Settings 两行。Profile 左边是证件卡图标。Profile 里是 Photo 和 Name。Settings 左边是齿轮。Settings 上面是当前名字和邮箱，Sign out 在最底下，文字居中。点 Sign out 先确认。确认后说明退出要等账号服务，人还留在当前账号。邮件列表顶栏返回在左，标题 Email 居中，字号 17px。下面是搜索条 Search mail，再下面是邮件列表。列表按收件箱排：左边圆头像，中间发件人、标题、摘要，右边时间和未读点。现在只有 Prof. Roland 的 Lab report，时间 9:12，摘要是 Reply to Prof. Roland about the lab report。点这一行才看正文：左上返回，下面是标题 Lab report，再下面是 GR 头像、Prof. Roland 和 9:12，正文是 Reply to Prof. Roland about the lab report。返回回到邮件列表。搜索会按发件人、标题和摘要过滤这一列。日程页仍是一周的时间轴，可以换日期、勾完成、加一条待办。手机上打不开编辑器，所以没有 Doc、Deck、Numbers、SymTex、Code。输入框左右撑开。底栏位置不动。首页等页顶部有一点点很淡的蓝，很快淡成白。日程页是浅灰底，历史页是白底。底部的卡片带一点阴影。

底栏四项：Home · Chats · Cosmo · Me，只显示图标。底栏是居中的短白胶囊，不铺满屏幕。当前项是一块几乎贴满栏高的浅灰胶囊，图标填成黑色，点选时这块胶囊滑过去。房子填黑之后，内部那条横线是白色。没选中的是灰色线稿。Home 是房子，Chats 是气泡，Cosmo 是行星，Me 是圆头带肩的人。Cosmo 选中时行星换成实心。点 Cosmo 进列表，列表上留着底栏，没有返回键。点进某个人的 Cosmo 后底栏收起，返回回到列表原来的位置。Citta 仍在首页输入框里。

Chats 按微信：列表右上角 + 打开 Create a group 和 Add a friend。Create a group 在上，左边是带加号的气泡图标。Add a friend 在下，左边是单人加号图标。点进一条会话后底栏收起。群聊顶栏右侧是三点，点进去是 Chat info：成员、群名、搜索聊天记录、显示成员名、置顶、清空记录和退出群聊。单聊顶栏右侧也是三点，点进去是 Chat info：对方头像后面有加号，点进去创建群聊，并带上这个人。下面是搜索聊天记录、置顶和清空记录。加上的好友在 Chat info 底下可以删除，删掉后这个人从 Chats 里去掉，加好友里可以再加。删除好友和退出群聊，以及这两处确认里的 Delete、Leave，都用和 Sign out 一样的红字。Prof. Roland's avatar 的名字下面有和骆王宇一样的 cosmo，点进去是他的 Cosmo，返回回到会话。二级页顶栏和一级页用同一套：返回、圆头像、名字。加好友结果右侧是加号圆钮，加上之后顶栏正中是骆王宇，cosmo 在名字下面，右上角三点打开 Chat info。会话的内容是一块白卡片，带很轻的阴影，不用另一套气泡。邮件正文按标题、发件人、时间、正文排，不用卡片。邮件列表按发件人、标题、摘要排，时间和未读点在右边。加好友搜名字出 Avatar（骆王宇 · Skincare），按钮是 Follow，和 Cosmo 列表一样。搜邮箱出真人（Elena Voss · elena@symbion.test），按钮仍是 Add。加上之后，这个人出现在 Chats 列表里。同一页里再打开 Chats，这个人还在。加上 Avatar 之后，顶栏的 cosmo 进入骆王宇的进入页，点进入才到他的 Cosmo 主页。真人没有这条入口。

## 已定 / 未定

1. Home 顶栏：去掉搜索和菜单。左边是当前模型 Citta，没有通知铃。已定。
2. Chats：微信式列表，点进会话。已定。
3. Me 两行：Profile / Settings。已定。Desk 不在 Me 页。
4. 底栏：Home / Chats / Cosmo / Me。已定。
5. Home 问题下面是 Gunther Roland 和骆王宇。Ask Citta 在底栏上方。已定。

```
涵盖：手机 Chats 的会话、加好友、Avatar 的 Cosmo
改现有的：无（设计参考，不进 index.html）
对照设计稿的只有这几处：Chats 的 +、会话页、Add a friend 的两种结果、加上骆王宇之后的 Open Cosmo、他的 Cosmo 主页
沿用现有系统：Add a friend、Search name or email 的规则、Me 页 cosmo 按钮、Inter
数据从系统来：Heavy-ion Physics、Chris Dalton、Lecture 5 is at 2:30 in 6-120.、骆王宇、Skincare、elena@symbion.test、Cover for the new skincare collection
不要从稿子带入：微信绿、扫一扫、假对话、底栏上的 Cosmo、首页的 Lecture 5 slides 卡片
没写的不要补
做完用真实账号看这几处
```
