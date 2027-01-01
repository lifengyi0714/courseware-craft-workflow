# Courseware Craft Workflow — 离线 HTML 交互课件制作工作流

> 不是把 PPT 简单搬进网页，也不是把每一页都做成圆角卡片，而是在 **100% 完整保留原课程内容** 的前提下，将培训资料重构为离线双击可用、适合教室投影与讲师现场操控的 HTML5 交互课件。

## 核心特点

- **内容零篡改保护**：完整读取文字、讲师备注、图片、音视频与原交互逻辑；严禁擅自删减、改写、概括或编造内容。
- **五步渐进式门禁**：资料盘点 → 视觉与交互规划 → 5 页代表性样页与真实截图确认 → 逐章全课生产 → 11 项讲师视角实测交付。
- **内核与内容分离**：将翻页、缩放、双屏、备课台抽离为标准化底座，AI 只生产课程数据（`slides-data.js`）与视觉主题（`theme.css`），兼顾高颜值与高稳定性。
- **16:9 精准等比缩放**：锁定 `1920×1080` 逻辑画布并全局等比自适应，杜绝换投影仪后文本溢出、元素遮挡或单字孤行。
- **纯原生离线交付**：仅用 HTML5 + CSS + 原生 JS，零 CDN、零登录、零数据库，在 Microsoft Edge 中双击即用。

## 开源版（GitHub）vs 商业版（Skill Pay Pro）

本工作流采用 **Open-Core（开源核心 + 托管 Pro 引擎）** 模式，付费卡点设在 **第 3 步（样页确认）与第 4 步（全课批量生产）之间**——你可以免费用自己的真实课程跑出 5 页可点击运行的交互样页，满意后再解锁全课交付与现场授课商业套件。

| 阶段 / 能力模块 | GitHub 开源版（免费） | Skill Pay Pro 订阅版（托管加密） |
| :--- | :---: | :---: |
| **Step 1**：原始资料解析、内容与媒体盘点（含 `content_audit.py`） | 完整开放 | 完整开放 |
| **Step 2**：视觉风格、版式规划与执行排期 | 完整开放 | 完整开放 + 行业主题皮肤库 |
| **Step 3**：5 页代表性样页生成（首页/章节/知识/案例/练习） | 完整开放（限 5 页） | 无页数限制 |
| **Step 4**：全课逐章批量生产 + `manifest.json` 防漏字自动校验 | 锁定 | 完整开放 |
| **基础单屏引擎**（16:9 等比缩放、翻页器、页内步进、全屏、黑屏、放大） | 完整开放 | 完整开放 |
| **备课台（`P`/`H`）**：隐藏/调序、备用知识库、多客户 JSON 方案 | 锁定 | 完整开放 |
| **客户案例 DIY**：4 版式 + `Ctrl+V` 贴图 + IndexedDB 自动压缩 | 锁定 | 完整开放 |
| **现场热改（`E`）& 客户定制（`D`）**：文字修改、三位置 Logo、签到/评估码 | 锁定 | 完整开放 |
| **双屏同步（`R`/`C`）+ 讲师提词器**：备注/下一页预览/计时/自动重连 | 锁定 | 完整开放 |
| **音视频与翻页笔防冲突驱动**（单击播停、快速双击翻页、双屏同步） | 锁定 | 完整开放 |
| **Step 5**：Playwright 11 项全自动质检 + 离线 ZIP 一键打包 | 手动清单 | 全自动脚本 + 质检报告 |

## 快速开始

### 1. 直接体验免费版离线引擎
下载本仓库后，直接用 **Microsoft Edge** 或 Chrome 双击打开：

```text
templates/engine-lite/index.html
```

即可体验 5 页代表性样页的 16:9 等比缩放、分步呈现、浮层放大、全屏（`F`）与黑屏（`B` / `.`）。

### 2. 作为 Agent Skill 安装使用
将本仓库目录放入你的 AI Agent Skills 目录（兼容 Claude Code / Cursor / OpenClaw 等支持 `SKILL.md` 的环境）：

```bash
# 示例：克隆到本地项目 skills 目录
git clone https://github.com/<your-org>/courseware-craft-workflow.git .agent/skills/courseware-craft
```

启动对话后，提供你的课程资料文件夹路径与基本信息（课程名称、授课对象、课程时长、设计倾向），AI 将严格按 Step 1 → Step 2 → Step 3 逐步推进。

### 3. 运行 Step 1 本地资料盘点脚本（可选）
```bash
python3 scripts/content_audit.py ./your_course_materials --out ./manifest.json
```

## 统一快捷键规范

| 快捷键 | 功能 | 版本支持 |
| :--- | :--- | :---: |
| `→` / `PageDown` / `Space` | 下一步 / 下一页 | Free & Pro |
| `←` / `PageUp` | 上一步 / 上一页 | Free & Pro |
| `Home` / `End` | 首页 / 末页 | Free & Pro |
| `1` – `9` / `#p=页码` | 快速跳页 / URL 锚点定位 | Free & Pro |
| `F` | 切换全屏 | Free & Pro |
| `B` / `.` | 切换黑屏 | Free & Pro |
| `Esc` | 关闭浮层或当前面板 | Free & Pro |
| `N` / `O` | 课程导航 / 页面缩略图总览 | Pro |
| `P` / `H` | 备课台（隐藏/调序/备用库/方案） | Pro |
| `E` | 现场文字修改后台 | Pro |
| `D` | 客户常用定制（Logo 与二维码） | Pro |
| `R` / `C` | 投影播放端 / 讲师控制端（双屏同步） | Pro |
| `Ctrl + V` | DIY 案例面板内直接粘贴图片 | Pro |

> 在任何输入框内打字时，所有授课快捷键必须自动屏蔽，严禁误触翻页或黑屏。

## 升级至 Skill Pay Pro

当你完成 Step 3 的 5 页样页验收、准备批量生成整门课程并解锁现场授课商业底座时，请参阅 [`pro-bridge/skillpay-upgrade.md`](pro-bridge/skillpay-upgrade.md) 完成 Skill Pay 订阅接入。

## License

开源部分（`github-public/`）采用 [MIT License](LICENSE)。商业 Pro 引擎与自动化质检套件由 Skill Pay 托管授权分发。
