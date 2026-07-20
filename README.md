# 诗云 · Poetry Cloud

把中国古诗词放进一片三维星系。每位诗人是一颗星，每首诗都有空间坐标。

灵感来自 [刘慈欣《诗云》](https://github.com/Cohenjikan/shiyun) 和 vibecoding 大赏作品。

## 技术栈

- React 18 + TypeScript
- Vite 5
- Three.js + @react-three/fiber
- zustand

## 快速开始

```bash
npm install
npm run dev
```

浏览器打开 http://localhost:5199

## 功能

- 3D 粒子星云 — 124 首古诗词以星点形式分布在三维空间
- 朝代同心壳 — 11 个朝代按距离分层，颜色区分
- 点击看诗 — 点星点弹出诗歌全文
- 诗人搜索 — 输入诗人/诗名/诗句，镜头飞行定位
- 朝代筛选 — 点选朝代高亮对应星点
- 飞行控制 — 鼠标拖拽旋转 + 滚轮缩放

## 项目结构

```
poetry-cloud/
├── src/
│   ├── components/
│   │   ├── StarCloud.tsx      # 3D 星云核心
│   │   ├── PoemPanel.tsx       # 诗歌展示面板
│   │   ├── SearchBar.tsx       # 搜索栏
│   │   └── DynastyFilter.tsx   # 朝代筛选
│   ├── data/
│   │   └── poems.ts            # 诗歌数据 + 位置生成
│   ├── store/
│   │   └── useStore.ts         # zustand 状态管理
│   ├── App.tsx
│   ├── App.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 数据

内置 124 首精选古诗词，覆盖先秦到近现代：
- 先秦（诗经）、汉（曹操）、魏晋（陶渊明）
- 唐（李白/杜甫/王维/白居易/李商隐...）
- 宋（苏轼/李清照/辛弃疾/陆游...）
- 元明清、近现代（毛泽东/海子/北岛...）

## License

MIT
