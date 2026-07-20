import StarCloud from './components/StarCloud'
import PoemPanel from './components/PoemPanel'
import SearchBar from './components/SearchBar'
import DynastyFilter from './components/DynastyFilter'

export default function App() {
  return (
    <div className="app">
      <StarCloud />

      <div className="title-bar">
        <h1>诗 云</h1>
        <p>把中国古诗词放进一片三维星系</p>
      </div>

      <SearchBar />
      <DynastyFilter />
      <PoemPanel />

      <div className="hint">
        鼠标拖拽旋转 · 滚轮缩放<br />
        点击星点查看诗词 · 搜索诗人定位
      </div>
    </div>
  )
}
