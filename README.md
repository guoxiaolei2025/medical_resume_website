# 郭晓磊 · 个人专业档案网站

面向合作机会与职业机会的单页简历网站，中英双语，内容全部来自已核实的个人档案。

> **唯一数据源**：`src/data/content.json`。页面（`index.html`）不写死任何文案，全部由 `src/js/main.js` 从数据层渲染。改内容只动 JSON，改样式只动 CSS。

## 本地运行

```bash
npm install
npm run dev        # http://127.0.0.1:8080/
npm run build      # 产物输出到 dist/
npm run preview
```

语言切换：右上角「中 / EN」，或用 `?lang=en` 直接进入英文版，选择记入 `localStorage`。

## GitHub Pages 发布

站点由 `.github/workflows/deploy.yml` 自动发布：推送到 `main` 即触发 `npm ci → npm run build → deploy-pages`，无需手动上传 `dist/`。

- 站点地址：`https://guoxiaolei2025.github.io/medical_resume_website/`
- 项目站点带 `/<repository>/` 子路径。`vite.config.js` 从 `PAGES_BASE` 读取 `actions/configure-pages` 输出的 `base_path`，避免 CSS/JS/图片回落到域名根而 404；本地开发不设该变量，`base` 保持 `/`。`index.html` 的 favicon 用相对路径 `./favicon.ico`，同理。
- 绑定自定义域名后 `base_path` 会变为 `/`，无需改代码；CNAME 在仓库 Settings → Pages 配置。
- 站点以 **GitHub Actions** 为发布源（已通过 API 预设 `build_type: workflow`）。

> ⚠️ **本仓库须保持 public**：GitHub Free 个人账户的 Pages 仅支持公开仓库；改为私有后站点会停止发布（需升级 Pro/Team，或另建公开仓库只放构建产物）。私有仓库发布出的 Pages 站点同样是公开的，只有 Enterprise Cloud 组织才能设私密站点。

## 目录结构

```
index.html                 页面骨架（仅结构，无文案）
src/
  css/style.css            设计系统（墨蓝 / 青 / 铜金，低饱和）
  js/main.js               数据渲染、双语切换、筛选、滚动动效
  data/content.json        唯一内容源，每条文案 { "zh": "…", "en": "…" }
  assets/portrait-photo.webp    Hero 白底证件照单圆肖像（当前使用）
  assets/portrait-cartoon.webp  卡通肖像（备用，公众号联动）
  # 两者均由 .workbuddy/tools/prepare_portrait.py 生成
.github/workflows/deploy.yml   GitHub Pages 自动构建与部署
public/
  favicon.ico
  robots.txt
docs/                       需求与反馈材料（本地保留，不随代码发布）
简历网站信息清单与重构优先级.md   规格文档（本地保留，含隐私与内部决策，不随公开仓库发布）
.workbuddy/                 本地工作区数据（已 gitignore，禁止提交）
```

## 内容维护

1. 新增证书 / 成果 → 先核实原件与落款单位，按「识别 → 去重 → 更新条目与总数」流程处理，逐条补中英两版。
2. 所有新增文案必须同时提供中英两版；标准号、专利号、软著登记号、期刊名、论文原题、项目代号不翻译。
3. 改完跑一次 `npm run build` 确认 JSON 语法与构建通过。

## 隐私边界

- 身份证号、家庭住址、家属信息、银行卡照片、手机号、薪酬与内部审批表，**一律不入库、不上站**。
- 金墁利医药相关的兼职身份及带其标识的证书不展示；私有在研项目只写代号与一句不涉密简介，不附仓库深链、不写技术栈与部署细节。
- `.workbuddy/tmp/extracted/` 存有档案原件提取文本（含敏感信息），`.gitignore` 已排除整个 `.workbuddy/`；**推送到公开仓库前务必确认该目录未被强制加入**。
- 规格文档 `简历网站信息清单与重构优先级.md` 记录了不公开邮箱、兼职单位、内部任职与外部项目内部信息，同样由 `.gitignore` 排除，**不随公开仓库发布**；其 Q1–Q33 决策记录仅在本地留存。
- 页眉、页脚与联系区不体现任职单位；单位全称仅出现在「关于」正文。

## 规格文档

完整的信息来源、现状差异对照、P0–P2 优先级、已锁定决策（Q1–Q33）、双语术语表与视觉设计规范，记录在本地规格文档 `简历网站信息清单与重构优先级.md` 中。该文档含个人档案与内部决策，**按隐私边界不纳入公开仓库**；如需查阅请在本机项目目录打开。

2025 年及更早的 `README.md`、`简历网站需求文档.md`、`开发计划.md`、`材料准备清单.md`、`202511012206.sh` 含大量虚构占位内容，已全部归档到 `.workbuddy/backup/2026-12-05-legacy/`，不再作为开发依据。
