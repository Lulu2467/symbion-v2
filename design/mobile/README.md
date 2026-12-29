# Symbion 手机版设计参考（V2.0 蓝色）

对照线上：https://lulu2467.github.io/symbion-v2/

## 稿

| 文件 | 用途 |
| --- | --- |
| `board.html` | 工程对照。390×844。`?s=chats` / `thread` / `add-avatar` / `add-person` / `added` / `cosmo-home` / `cosmo` / `roland` / `schedule` / `mail` / `mail-detail` / `me` / `profile` / `settings`。 |
| `board-v2.html` | 从 `board.html` 复制的新一版。打开：https://lulu2467.github.io/symbion-v2/design/mobile/board-v2.html 。首页是两张对话卡片，左右滑动切换 Prof. Roland's avatar 和骆王宇。在卡片里发出的内容会进 Chats。 |
| `home.png` `chats.png` `thread.png` `add-avatar.png` `add-person.png` `added.png` `luo-cosmo.png` `me.png` | 各屏截图。 |
| `style-ref-job-app-me.jpg` `ref-symbion-home-phone.png` | 招聘 App 版式、线上 Phone 截屏。只作对照。 |

用户流程画布：https://lulu2467.github.io/symbion-v2/design/mobile/journey/ 。源文件在私有仓库 symbion-mobile-journey，这一页是公开的，方便手机打开。

在手机上打开 `design/mobile/board.html` 是一部可点的模拟器，画面铺满屏幕。默认进 Cosmo 列表。登录看 `?login`，onboarding 看 `?onboarding`。登录沿用手机号或邮箱和密码；格式对了就进入现在的 Lulu 原型。第一次从登录进来会走 onboarding：一句说明、选 Gunther Roland 或骆王宇、看他的 Cosmo、再到 Chat。Roland 的会话里发出一句后回到 Cosmo 列表。骆王宇的会话现在还不能发消息，打开后回到 Cosmo 列表。每一步都可以跳过。电脑上仍是一部带圆角的手机，缩放到一屏里。底栏切 Chats / Cosmo / Me。Chats 里点 Heavy-ion Physics 进会话，点 + 可选 Create a group 或 Add a friend，加好友之后可以 Open Cosmo。搜名字和搜邮箱这两屏可以互相点搜索条切换。要看这一排全部稿子，地址加上 `?board`。截图仍用 `?s=`。

默认打开 Cosmo 列表。点帖子上的头像进这个人的主页。Prof. Roland 和骆王宇进原来的 Cosmo。Jiaqi Li、Doudou 和 Maya 的主页用列表里已有的名字、字母头像和帖子。Jiaqi Li 的说明是 Product · Notes。没有帖子时写 No posts yet.返回回到上一屏。日程页、Cosmo 搜索列表、邮件列表仍在稿里，地址分别是 `?s=schedule`、`?s=cosmo-home`、`?s=mail`。Cosmo 仍是白底。顶上是 Following、Discover，选中的是黑字和黑色横线，没选中的是灰字。点另一项，或在列表上左右滑，横线跟着走，当前列表往一边滑出，新列表从另一边滑进来。右边是搜索按钮，点开后是搜索页：返回、搜索框里的 Search、History 线框胶囊和帖子标题。搜过的词会出现在 History，长的省略。Following 只显示已经 Follow 的人的帖子，还没关注时写 No posts from people you follow. Discover 是和桌面 Cosmo 主页相同的 threads：骆王宇、Jiaqi Li、Doudou、Prof. Roland 的帖子、引用、图片和点赞数。帖子正文和底部按钮与名字左对齐。单图铺满文字列：方图是正方形，竖图是 3:4。多图左右滑，每张同样是 3:4，下一张露出一截。名字加粗，正文是常规字重。蓝色认证标只出现在骆王宇和 Prof. Roland 的名字后面，Jiaqi Li、Doudou、Maya 和 Lulu 没有。名字后面是发帖距今的时间：一小时以内写 7m，一天以内写 7h，一年以内写 1d，更久写年/月/日。名字这一行右边是三点，点开后小卡片贴在三点上方，里面是 Not interested 和 Report，前面各有图标。底部是评论、分享、收藏和点赞，分享和收藏只留图标。收藏用 Hugeicons 的书签，点过是实心。名字下面不写 posts 和 likes。列表上不显示评论内容。点赞是爱心，点过是红心。点评论是帖子外面的回复：Cancel、Post，原帖缩略图在右边，下面写回复。点帖子进到里面：上面是原帖和评论，底下一条 Post your reply。点开后仍停在这篇帖子，底部写出 Replying to 和输入框，右边可以展开，有字才能 Post。返回先收起输入。列表上点评论仍是原来的回复页，Cancel 关掉，有字才能 Post。多图帖子可以左右滑，名字下面的短横对应现在这张，当前那根更深更长。滑过第一张后头像缩小，回到第一张再放大。单图帖子不变。公域列表不放 Follow。公域列表右下角一直显示圆形发帖按钮，黑底白加号，和底栏同一高度，停在底栏右侧，不挡住帖子上的按钮。点开后整页从底下滑上来：左边 Cancel，右边 Post，没有字也没有图时 Post 是灰的。中间是自己的头像和 Write a post。输入框跟着文字变高，不显示滚动条。键盘上方有添加图片和拍照，最多 4 张，点叉去掉。Cancel 关掉并清空。Post 后这一页滑下去，帖子出现在 Discover 和 Me 的 Posts。向下滑时，顶部导航和返回键会收起，向上滑再出现。公域列表的底部切换也一起收起，发帖按钮还在。搜索按帖子标题、引用和名字过滤。搜到之后，结果按 Discover 里同一套帖子列出：头像、名字、时间、正文、图片和底部按钮。人物页是封面、头像，头像右边是 Follow。下面是名字、Heavy-ion physics · MIT 或 Skincare、Following、Followers 和 Likes。再下面是 AI 卡片：AI 头像、名字、一句简介和 Chat。Threads 下面直接是帖子。点人物页的 Follow 后，这个人的帖子出现在 Following 里。系统里这两个人没有正在关注的名单，Following 是 0。Followers 在你关注后是 1，取消关注后是 0。Likes 是帖子点赞合计。Roland 有 Threads、Courses、Token Mall。骆王宇有 Threads、Archive、Vanity、Token Mall。选中的一项显示图标和文字，没选中的只显示图标。这几项横向排开，左右两端离边的距离一样，相邻两项之间的空隙也一样。切换时文字展开或收起，底下的横线滑过去，内容跟着滑到这一项。人物页右上角的群组图标是黑色线框，外面一圈浅灰圆框，点开整页 Groups。Roland 的群用系统里的名字、人数和简介。名字 16px，人数 14px 灰色，写成 (8)，和名字在同一行。简介 13px 灰色，在下一行。已加入的群是黑底白字，写立即聊天；Heavy-ion Physics 点进去是原来的群聊。没加入的是黑字和黑线框，写申请进群。Open QGP board 和 Heavy seminar 点申请进群后变成已加入。Office hours 仍不能加入。骆王宇没有群，写 No groups yet. 返回回到人物页。人物页右下角一直显示圆形发帖按钮，黑底白加号，位置和列表上的发帖按钮相同。点开后是同一套整页写帖。Token Mall 写 Token Mall waits for the Token wallet. AI 卡片上的 Chat 进和这个 AI 的会话。私聊从 Chats 进。Me 是个人主页：封面、头像、名字、邮箱和 Following。Posts 在没有帖子时写 No posts yet.，发出去的帖子会出现在这里。点 Following 打开三栏：Mutual、Following、Followers。Following 里是已关注的人，可以搜索，按钮是 Following。Mutual 和 Followers 按真实名单显示，没有人时写空状态。头像右侧是设置图标按钮和 Edit profile，两个都是白底浅灰描边。设置图标进 Settings，Edit profile 进 Profile。Profile 里是 Photo 和 Name。Settings 左边是齿轮。Settings 上面是当前名字和邮箱，Sign out 在最底下，文字居中。点 Sign out 先确认。确认后说明退出要等账号服务，人还留在当前账号。邮件列表顶栏返回在左，标题 Email 居中，字号 17px。下面是搜索条 Search mail，再下面是邮件列表。列表按收件箱排：左边圆头像，中间发件人、标题、摘要，右边时间和未读点。现在只有 Prof. Roland 的 Lab report，时间 9:12，摘要是 Reply to Prof. Roland about the lab report。点这一行才看正文：左上返回，下面是标题 Lab report，再下面是 GR 头像、Prof. Roland 和 9:12，正文是 Reply to Prof. Roland about the lab report。返回回到邮件列表。搜索会按发件人、标题和摘要过滤这一列。日程页仍是一周的时间轴，可以换日期、勾完成、加一条待办。手机上打不开编辑器，所以没有 Doc、Deck、Numbers、SymTex、Code。输入框左右撑开。底栏位置不动。日程页是浅灰底，历史页是白底。底部的卡片带一点阴影。

按 12/29 评审调整的手机版规则，和上文冲突时以这一段为准：

- Discover 和 Following 只推荐各个 Cosmo 里的帖子，这里不能发帖。每条帖子顶上是所属的 Cosmo，发帖人放在正文下面的小字里。点帖子打开这条帖子，返回回到点进去之前的位置和滚动处。点帖子上的 Cosmo 名称才进入那个 Cosmo。只有点发帖人的小头像才弹出这个人的信息卡片；这个人有 Cosmo 时，卡片上有进入他 Cosmo 的按钮。Following 只显示已关注的 Cosmo 里的帖子。
- 发帖只能在 Cosmo 里面，发出的帖子进入这个 Cosmo 的 Threads。
- 帖子图片缩小：方图 168px，竖图 144×192，多图每张 132×176。
- Cosmo 的第一栏是 Spotlight，放主人自己的帖子和被精选的帖子。第二栏是 Threads，放所有人在这个 Cosmo 发的帖子。
- Follow 在人的头像旁边。下面是 AI avatar：更小的头像、自己的名字、简介、Token 倍率和订阅价格。还没订阅时是 + Add，点开选择 One month 或 Auto-renew monthly，订阅后变成 Chat。加好友里搜到 avatar 也走同一个订阅。订阅和 Follow 互不影响。价格和额度暂用会上举的例子：$3/月，含 3M tokens。
- 分组叫 Team。Chats 里的 Team 会话和其他群一样平铺。退出 Heavy-ion Physics 时，这个 Team 会话一起去掉。Groups 页上面是群，下面是 Teams，每人只能加入一个。
- Me 是个人信息和设置。头像右侧是设置图标按钮和 Edit profile，样式同为白底浅灰描边胶囊。设置图标进 Settings，Edit profile 进 Profile。下面一排小按钮进入 My Cosmo、My posts 和 Saved。

底栏三项：Chats · Cosmo · Me，只显示图标。底栏是居中的短白胶囊，不铺满屏幕。当前项是一块几乎贴满栏高的浅灰胶囊，图标填成黑色，点选时这块胶囊滑过去。没选中的是灰色线稿。Chats 是气泡，Cosmo 是行星，Me 是圆头带肩的人。Cosmo 选中时行星换成实心。点 Cosmo 进列表，列表上留着底栏，没有返回键。点进某个人的 Cosmo 后底栏收起，返回回到列表原来的位置。

Chats 按微信：列表右上角 + 打开 Create a group 和 Add a friend。Create a group 在上，左边是带加号的气泡图标。Add a friend 在下，左边是单人加号图标。点进一条会话后底栏收起。群聊顶栏右侧是三点，点进去是 Chat info：成员、群名、搜索聊天记录、显示成员名、置顶、清空记录和退出群聊。单聊顶栏右侧也是三点，点进去是 Chat info：对方头像后面有加号，点进去创建群聊，并带上这个人。下面是搜索聊天记录、置顶和清空记录。加上的好友在 Chat info 底下可以删除，删掉后这个人从 Chats 里去掉，加好友里可以再加。删除好友和退出群聊，以及这两处确认里的 Delete、Leave，都用和 Sign out 一样的红字。Prof. Roland's avatar 的名字下面有和骆王宇一样的 cosmo，点进去是他的 Cosmo，返回回到会话。二级页顶栏和一级页用同一套：返回、圆头像、名字。加好友结果右侧是加号圆钮，加上之后顶栏正中是骆王宇，cosmo 在名字下面，右上角三点打开 Chat info。会话的内容是一块白卡片，带很轻的阴影，不用另一套气泡。邮件正文按标题、发件人、时间、正文排，不用卡片。邮件列表按发件人、标题、摘要排，时间和未读点在右边。加好友搜名字出 Avatar（骆王宇 · Skincare），按钮是 Follow。搜邮箱出真人（Elena Voss · elena@symbion.test），按钮仍是 Add。加上之后，这个人出现在 Chats 列表里。同一页里再打开 Chats，这个人还在。加上 Avatar 之后，顶栏的 cosmo 进入骆王宇的 Cosmo。真人没有这条入口。

## 已定 / 未定

1. 默认打开 Cosmo 列表。已定。
2. Chats：微信式列表，点进会话。已定。
3. Me 是个人主页，头像右侧的设置图标进 Settings，Edit profile 进 Profile。已定。Desk 不在 Me 页。
4. 底栏：Chats / Cosmo / Me。已定。
5. Cosmo 列表下面是 Gunther Roland 和骆王宇。已定。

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
