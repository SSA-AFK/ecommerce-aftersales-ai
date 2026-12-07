# 电商售后 AI 客服工作台（Ecommerce Aftersales AI Workbench）

一个聚焦**多渠道电商售后处理、经营数据可视化、商品库管理与知识库流式问答**的纯原生零依赖可交互原型。打开单个 HTML 文件即可完整体验从经营总览发现异常、进入多渠道会话核验物流与破损照片、通过知识库 Chatbot 检索规范并一键填入话术，到提交退款与售后登记的端到端流程。

## 作品预览

### 1. 经营与售后可视化仪表盘（默认首页）
支持「今日对比昨日」「近 7 日对比」「自选两日」多维度日期对比，内置原生 SVG 双周期折线/分时段双柱对比图、三大品类营收占比环形图，以及 4 列分页热销商品与售后监控看板；工作台提交退款后，今日净收入与售后率实时联动更新。

![经营与售后仪表盘](docs/screenshots/dashboard.png)

### 2. 多渠道售后客服工作台 · 工单详情
采用「一级主导航 + 二级店铺渠道栏 + 买家会话队列 + 会话区 + 右侧辅助面板」结构，店铺渠道栏、买家队列与右侧面板均支持**自由拖拽调宽**与**一键收起/展开**；底部回复框支持**顶部拖拽调节高度**、本地文件/图片上传预览、表情包、快捷话术及商品推荐卡片发送。

![多渠道客服工作台与工单详情](docs/screenshots/workbench-case.png)

### 3. 知识库流式问答助手（Chatbot）
右侧辅助面板内置售后知识库 Chatbot，支持结合当前工单上下文进行**流式逐字问答**、随时停止生成、引用规范条文溯源（可点击展开）、一键复制或填入推荐对客话术，并支持**新建会话**、**历史会话关键词搜索与切换**及输入框随文字自适应高度。

![知识库流式问答助手](docs/screenshots/workbench-kb.png)

### 4. 商品中心（多规格商品库与模拟购物袋）
集中管理「茶具茶壶」「陶瓷水具」「居家衣架」三大类目共 8 款在售商品、23 个 SKU 与库存信息，支持按品类筛选、关键词检索、规格详情抽屉预览以及与仪表盘/工作台双向联动。

![商品中心](docs/screenshots/products.png)

---

## 核心特性

- **零依赖单文件架构**：纯原生 HTML / CSS / JavaScript 实现，无需安装依赖或构建打包，双击即可运行。
- **全站状态本地持久化**：基于 `localStorage` 自动保存当前视图、会话消息、工单处理进度、知识库历史会话、坐席偏好以及各侧边栏/输入框自定义尺寸，刷新页面不丢失。
- **自由可调工作台布局**：店铺渠道栏、买家队列、右侧辅助面板与底部回复输入框均支持鼠标拖拽调节、双击恢复默认及键盘无障碍微调。
- **坐席与工作台配置**：左下角点击客服头像可切换「在线 / 忙碌 / 隐身」接待状态、自定义 `Enter` / `Ctrl + Enter` 发送快捷键、开关知识库流式输出及一键恢复默认布局。
- **直达预览链接**：支持通过 URL 查询参数直达指定模块，例如：
  - `demo/index.html?view=dashboard` — 经营与售后仪表盘
  - `demo/index.html?view=workbench&panel=case` — 客服工作台（工单详情）
  - `demo/index.html?view=workbench&panel=kb&kbSample=1` — 客服工作台（知识库问答）
  - `demo/index.html?view=products` — 商品中心

## 快速运行

直接用任意现代浏览器打开 [demo/index.html](demo/index.html)，或在项目根目录启动本地静态服务：

```bash
python -m http.server 8080 --directory demo
```

然后在浏览器访问 `http://localhost:8080/index.html`。

## 目录结构

```text
.
├── README.md
├── demo/
│   ├── index.html                 # 单文件完整可交互原型
│   └── assets/
│       ├── avatars/               # 商务客服与生活化买家矢量头像
│       ├── brands/                # 淘宝、抖音、京东、苏宁、亚马逊渠道图标
│       ├── products/              # 8 款在售商品实拍图
│       ├── damage-evidence.png    # 商品破损照片样例
│       └── box-only-evidence.jpg  # 仅拍外箱局部照片样例
└── docs/
    ├── screenshots/               # 作品实机高清截图
    ├── decision-log.md            # 产品澄清与设计决策记录
    ├── review-playbook.md         # 商品破损退款审查规则表与 Prompt 规格
    └── swimlane.md                # 售后工单业务泳道图
```

## 相关设计文档

- [澄清与决策记录](docs/decision-log.md)
- [审查规则表与 Prompt 规格](docs/review-playbook.md)
- [售后工单业务泳道图](docs/swimlane.md)
