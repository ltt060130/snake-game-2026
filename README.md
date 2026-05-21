# 🐍 贪吃蛇小游戏

一个经典的贪吃蛇小游戏，使用 HTML + CSS + JavaScript 实现，支持通过 GitHub Pages 部署。

## 🎮 游戏特性

- 经典贪吃蛇玩法
- 支持方向键和 WASD 控制
- 空格键暂停/继续游戏
- 本地存储最高分记录
- 渐进式难度提升（每吃5个食物速度加快）
- 美观的深色主题界面
- 响应式设计，支持移动端

## 🕹️ 操作说明

| 操作 | 按键 |
|------|------|
| 向上移动 | ↑ 或 W |
| 向下移动 | ↓ 或 S |
| 向左移动 | ← 或 A |
| 向右移动 | → 或 D |
| 暂停/继续 | 空格键 |
| 开始游戏 | 点击「开始游戏」按钮 |
| 重新开始 | 点击「重新开始」按钮 |

## 🚀 快速开始

### 本地运行

```bash
# 克隆项目
git clone <repository-url>

# 进入项目目录
cd snake-game

# 使用浏览器打开 index.html
# 或者使用本地服务器
python -m http.server 8000
# 然后访问 http://localhost:8000
```

### GitHub Pages 部署

1. **创建 GitHub 仓库**
   - 在 GitHub 上创建一个新仓库
   - 将项目文件推送至仓库

2. **配置 GitHub Pages**
   - 进入仓库的 **Settings** 页面
   - 找到 **Pages** 选项
   - 在 **Source** 中选择 `main` 分支，点击 **Save**
   - 等待几分钟后，访问 `https://<username>.github.io/<repository-name>`

## 📁 项目结构

```
snake-game/
├── index.html          # 游戏主页面
├── style.css           # 样式文件
├── game.js             # 游戏核心逻辑
├── README.md           # 项目说明文档
└── docs/
    └── PRD.md          # 产品需求文档
```

## 🛠️ 技术栈

- HTML5 Canvas
- CSS3
- JavaScript (ES6+)

## 📝 游戏规则

1. 控制蛇吃掉红色食物获取分数
2. 每吃掉一个食物得10分
3. 蛇撞到墙壁或自身时游戏结束
4. 尝试获取更高分数并挑战最高分记录

## 📄 许可证

MIT License