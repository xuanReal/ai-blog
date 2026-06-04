---
name: cute-travel-blog
overview: 使用 Vue + Nuxt 构建一个可爱卡通风格的个人旅行分享博客网站，支持 Markdown 写作、相册展示、评论系统和搜索功能，采用纯静态部署方式。
design:
  architecture:
    framework: vue
    component: tdesign
  styleKeywords:
    - Kawaii
    - Cartoon
    - Pastel
    - Playful
    - Rounded
    - Animated
  fontSystem:
    fontFamily: Nunito
    heading:
      size: 32px
      weight: 700
    subheading:
      size: 20px
      weight: 600
    body:
      size: 16px
      weight: 400
  colorSystem:
    primary:
      - "#FF8FAB"
      - "#FFB3C6"
      - "#FF6B8A"
    background:
      - "#FFF5F7"
      - "#FFFFFF"
      - "#F0FFF4"
    text:
      - "#4A3728"
      - "#6B5344"
      - "#FFFFFF"
    functional:
      - "#81C995"
      - "#FFD166"
      - "#7EC8E3"
      - "#E8A0BF"
todos:
  - id: init-project
    content: 初始化Nuxt 3项目，配置Tailwind CSS、Nuxt Content、Nuxt Image、Nuxt Icon模块
    status: completed
  - id: theme-config
    content: 配置可爱卡通主题：Tailwind主题色、圆角、阴影、全局CSS动画和Nunito字体
    status: completed
    dependencies:
      - init-project
  - id: layout-components
    content: 创建默认布局、AppHeader导航栏、AppFooter底栏、CuteDecoration装饰组件
    status: completed
    dependencies:
      - theme-config
  - id: home-page
    content: 实现首页：Hero横幅、最新文章、精选相册、统计条，使用[skill:多模态内容生成]生成装饰插画
    status: completed
    dependencies:
      - layout-components
  - id: blog-pages
    content: 实现博客列表页和文章详情页：BlogCard、BlogList、TableOfContents、CommentSection(Giscus)组件
    status: completed
    dependencies:
      - layout-components
  - id: gallery-pages
    content: 实现相册列表页和详情页：GalleryGrid组件、灯箱查看、示例相册内容
    status: completed
    dependencies:
      - layout-components
  - id: search-about
    content: 实现搜索弹窗功能、标签云组件、关于页面，添加示例博客文章内容
    status: completed
    dependencies:
      - blog-pages
---

## 产品概述

一个可爱卡通风格的个人旅行分享博客网站，用户可以撰写和展示旅行文章、分享旅途照片，并支持读者互动评论和内容搜索。采用纯静态方案，Markdown写作，Git管理内容，可免费部署托管。

## 核心功能

- **博客文章展示**：支持Markdown写作，文章列表与详情页展示，支持文章封面图、发布日期、标签分类
- **相册/图库展示**：旅行照片以相册形式展示，支持按旅行目的地分组，瀑布流/网格布局，点击查看大图
- **评论系统**：基于GitHub Discussions的Giscus评论，无需后端服务，支持Markdown评论和表情回复
- **搜索功能**：全局文章搜索，支持标题、内容、标签检索，实时搜索结果展示
- **分类与标签**：文章按旅行目的地/主题分类，标签云展示
- **响应式设计**：适配桌面端和移动端浏览

## 技术栈

- **框架**：Nuxt 3 (Vue 3) + TypeScript
- **内容管理**：Nuxt Content v2（Markdown驱动，内置搜索API）
- **样式方案**：Tailwind CSS 3 + 自定义可爱主题变量
- **评论系统**：Giscus（基于GitHub Discussions，零后端）
- **搜索**：Nuxt Content内置querySearch + 前端搜索组件
- **图片处理**：Nuxt Image模块（自动优化、懒加载）
- **图标**：Nuxt Icon模块 + 自定义SVG卡通装饰
- **构建部署**：nuxt generate静态生成，可部署到Vercel/Netlify/GitHub Pages
- **动画**：CSS动画 + Vue Transition（浮动、弹跳、渐入效果）

## 实现方案

采用Nuxt Content作为核心内容引擎，所有博客文章和相册数据均以Markdown文件存储在`content/`目录下，通过Git管理版本。Nuxt Content提供内容查询API、Markdown渲染、代码高亮和搜索功能，无需数据库。相册通过Markdown的frontmatter定义图片列表，图片存放于`public/images/`目录。评论采用Giscus组件集成GitHub Discussions，完全静态化。整体通过`nuxt generate`生成纯静态站点，可直接托管于任何静态托管平台。

## 架构设计

```mermaid
graph TB
    subgraph 内容层
        MD[Markdown文件<br/>content/blog/]
        GAL[相册数据<br/>content/gallery/]
        IMG[图片资源<br/>public/images/]
    end
    subgraph Nuxt应用层
        NC[Nuxt Content<br/>内容引擎]
        TW[Tailwind CSS<br/>可爱主题]
        NV[Nuxt Image<br/>图片优化]
        GI[Giscus<br/>评论组件]
    end
    subgraph 页面层
        HOME[首页]
        BLOG[博客列表/详情]
        GALLERY[相册页]
        ABOUT[关于页]
    end
    subgraph 部署层
        GEN[nuxt generate<br/>静态生成]
        HOST[Vercel/Netlify<br/>免费托管]
    end
    MD --> NC
    GAL --> NC
    IMG --> NV
    NC --> HOME
    NC --> BLOG
    NC --> GALLERY
    NC --> ABOUT
    TW --> HOME
    TW --> BLOG
    TW --> GALLERY
    TW --> ABOUT
    GI --> BLOG
    GEN --> HOST
```

## 目录结构

```
e:/study-test/ai-blog/
├── nuxt.config.ts              # [NEW] Nuxt配置：注册Content/Image/Icon模块，配置Giscus主题
├── app.vue                     # [NEW] 根组件：布局入口，过渡动画
├── tailwind.config.ts          # [NEW] Tailwind配置：可爱卡通主题色、圆角、阴影、动画
├── package.json                # [NEW] 依赖管理
├── tsconfig.json               # [NEW] TypeScript配置
├── content/
│   ├── blog/                   # [NEW] 博客文章Markdown目录
│   │   ├── kyoto-trip.md       # [NEW] 示例文章：京都旅行
│   │   └── chengdu-food.md     # [NEW] 示例文章：成都美食
│   └── gallery/                # [NEW] 相册数据Markdown目录
│       ├── kyoto-photos.md     # [NEW] 示例相册：京都照片集
│       └── chengdu-photos.md   # [NEW] 示例相册：成都照片集
├── public/
│   ├── images/
│   │   ├── blog/               # [NEW] 文章封面图
│   │   └── gallery/            # [NEW] 相册照片
│   ├── decorations/            # [NEW] 卡通装饰SVG素材（云朵、星星、花朵等）
│   └── favicon.ico             # [NEW] 可爱风格favicon
├── assets/
│   └── css/
│       └── main.css            # [NEW] 全局样式：可爱字体导入、自定义动画、主题变量
├── components/
│   ├── AppHeader.vue           # [NEW] 顶部导航栏：可爱Logo、导航链接、搜索入口
│   ├── AppFooter.vue           # [NEW] 底部栏：可爱装饰、版权信息
│   ├── BlogCard.vue            # [NEW] 博客卡片：封面图、标题、摘要、标签、日期
│   ├── BlogList.vue            # [NEW] 博客列表：卡片网格布局，分类筛选
│   ├── SearchModal.vue         # [NEW] 搜索弹窗：实时搜索输入与结果展示
│   ├── GalleryGrid.vue         # [NEW] 相册网格：瀑布流/网格布局，点击放大
│   ├── CommentSection.vue      # [NEW] Giscus评论组件集成
│   ├── TagCloud.vue            # [NEW] 标签云：可爱胶囊标签展示
│   ├── CuteDecoration.vue      # [NEW] 可爱装饰组件：浮动云朵、旋转星星、飘落花瓣
│   └── TableOfContents.vue     # [NEW] 文章目录：锚点导航
├── layouts/
│   └── default.vue             # [NEW] 默认布局：Header + 主内容区 + Footer + 装饰
├── pages/
│   ├── index.vue               # [NEW] 首页：Hero横幅、最新文章、精选相册、可爱动画
│   ├── blog/
│   │   ├── index.vue           # [NEW] 博客列表页：全部文章、分类筛选、标签过滤
│   │   └── [...slug].vue       # [NEW] 文章详情页：Markdown渲染、目录、评论
│   ├── gallery/
│   │   ├── index.vue           # [NEW] 相册列表页：相册封面卡片
│   │   └── [...slug].vue       # [NEW] 相册详情页：照片网格、灯箱查看
│   └── about.vue               # [NEW] 关于页：个人介绍、旅行足迹
├── composables/
│   ├── useSearch.ts            # [NEW] 搜索逻辑：调用Content querySearch，防抖处理
│   └── useCuteAnimation.ts     # [NEW] 动画控制：IntersectionObserver触发入场动画
├── server/
│   └── api/
│       └── search.ts           # [NEW] 搜索API端点（Nuxt Content服务端搜索）
└── utils/
    └── format.ts               # [NEW] 工具函数：日期格式化、文本截断
```

## 实现要点

- **内容规范**：Markdown文件frontmatter需定义title、date、cover、tags、category字段，Nuxt Content通过queryContent()查询
- **性能优化**：图片使用Nuxt Image自动优化（WebP、响应式尺寸）；博客列表分页加载；搜索输入300ms防抖
- **可爱风格一致性**：全局通过Tailwind主题配置统一圆角(2xl)、阴影(soft)、配色(pastel)，组件复用CuteDecoration装饰
- **评论配置**：Giscus需配置repo、repoId、category、categoryId，主题适配可爱风格
- **静态生成**：确保所有页面在generate时预渲染，动态路由通过crawlLinks或手动配置

## 设计风格

采用可爱卡通风格（Kawaii Style），整体视觉以柔和粉彩色调、大圆角、可爱装饰元素为核心。页面充满童趣与活力，搭配浮动动画、弹跳交互和手绘风格装饰，营造温馨愉悦的旅行分享氛围。

## 页面设计

### 首页

- **Hero横幅区**：全宽渐变背景（粉色到薄荷绿），中央可爱卡通旅行插画，浮动云朵和星星动画装饰，大标题手写风格字体"记录每一段旅程"，向下滚动指示箭头带弹跳动画
- **最新文章区**：3列博客卡片网格，每张卡片圆角大、柔和阴影、封面图上方带小标签角标，悬停时卡片微微上浮并放大
- **精选相册区**：横向滚动相册预览条，圆角照片带白色边框和胶片装饰，悬停旋转微倾
- **旅行数据统计条**：可爱图标+数字展示（去过的城市、文章数、照片数），数字带滚动递增动画
- **底部装饰**：波浪形分割线，小花朵和蝴蝶SVG装饰

### 博客列表页

- **顶部筛选栏**：分类标签按钮（胶囊形状，选中态填充渐变色），搜索图标打开搜索弹窗
- **文章卡片网格**：2-3列响应式网格，卡片包含封面图、标题、日期标签、摘要预览、标签胶囊，左上角可爱表情图标表示分类
- **侧边栏**：标签云（大小不一的胶囊标签）、归档月份列表，带可爱小图标

### 文章详情页

- **文章头部**：大封面图、标题、日期、标签，带面包屑导航
- **内容区**：左侧Markdown渲染内容（可爱引用块样式、圆角代码块），右侧浮动目录导航
- **评论区**：Giscus评论框，圆角容器，柔和背景色
- **底部导航**：上一篇/下一篇文章卡片，带箭头和可爱过渡

### 相册页

- **相册列表**：卡片展示每个旅行相册，封面图+目的地名称+照片数量标签，卡片底部波浪装饰
- **相册详情**：瀑布流/网格布局展示照片，点击打开灯箱（柔和阴影弹窗，左右切换带滑入动画），照片下方可选简短描述

### 关于页

- **个人介绍卡片**：圆角头像、可爱边框装饰、自我介绍文字
- **旅行足迹**：时间线形式展示旅行经历，每个节点带可爱图标和照片缩略图

## 通用组件

- **导航栏**：顶部固定，圆角胶囊Logo、导航链接带悬停下划线动画、右侧搜索和主题切换图标，背景毛玻璃效果
- **页脚**：波浪顶部边缘，可爱小插图装饰，链接和版权信息
- **装饰元素**：浮动云朵、旋转小星星、飘落花瓣、小飞机轨迹等SVG动画

## Agent Extensions

### Skill

- **多模态内容生成**
- Purpose: 为博客生成可爱卡通风格的装饰插画和封面图素材
- Expected outcome: 生成符合可爱卡通风格的旅行主题插画（如小飞机、云朵、行李箱等装饰SVG素材）