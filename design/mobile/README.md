# Symbion 手机版设计参考（V2.0 蓝色）

对照线上：https://lulu2467.github.io/symbion-v2/

## 两套稿，用途不同

| 类型 | 文件 | 用途 |
| --- | --- | --- |
| **可改 HTML** | `board.html` + `home.png` … `me.png` | 工程对照：390×844，iconfont 线性图标，文案与线上一致。浏览器打开 `board.html`，或 `?s=home` / `chats` / `cosmo` / `me` 单屏。 |
| **氛围参考图** | `symbion-mobile-*.jpg` | 给 Reddick 看版式与手感（AI 出图）；Me 三格在图里是 Desk / Settings / Tokens，工程稿以 `board.html` 的 Desk / Edit profile / Settings 为准。 |
| **对照** | `style-ref-job-app-me.jpg`、`ref-symbion-home-phone.png` | 招聘 App 版式参考、线上 Phone 截屏。 |

底栏：悬浮胶囊 Home · Cosmo · Chats · Me。当前项钢青 `#316479`；`board.html` 里 Cosmo 用站内 spark，其余 tab 用 iconfont 线性。

参考来源：招聘 App「我的」、Pinterest soft floating tab、小红书「底部导航」胶囊底栏。颜色仅蓝色版，不带招聘稿绿色。

## 待拍板（与 [Symbion mobile design refs](8d0df6da-cd44-4d19-8638-ef6382bdccfe) 一致）

1. Home 顶栏：全宽 Search 还是收成图标。  
2. Chats：列表与动态是否分子 tab。  
3. Me 三格：固定 Desk / 设置 / 代币，还是随角色变。  
4. 底栏文案：全英文或中英混排。

```
涵盖：手机四屏的信息架构和主视觉
改现有的：无（设计参考，不进 index.html）
对照设计稿的只有这几处：浅钢青渐变顶、Me 三格（Desk / Edit profile / Settings）、悬浮胶囊底栏
沿用现有系统：Home、Cosmo、Chats、Me，Good afternoon、Citta、Doc/Deck/Numbers/SymTex/Code，Inter
数据从系统来：Lulu、2849182439@qq.com、Heavy-ion Physics、Lecture 5、Chris Dalton、Maya Chen、Section notes、Following
不要从稿子带入：招聘文案、绿色、假百分比
没写的不要补
```
