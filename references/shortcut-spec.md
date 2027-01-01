# 统一快捷键与翻页器交互规范

## 1. 全局快捷键映射

| 按键 | 行为 | 所属版本 |
| :--- | :--- | :---: |
| `ArrowRight` / `PageDown` / `Space` | 页内下一步；若本页已无下一步则进入下一页 | Free & Pro |
| `ArrowLeft` / `PageUp` | 页内退回上一步；若已在初始态则返回上一页 | Free & Pro |
| `Home` | 跳转首页 | Free & Pro |
| `End` | 跳转末页 | Free & Pro |
| `1` – `9` | 快速跳转至第 1–9 页 | Free & Pro |
| `#p=页码` | URL Hash 直接定位页面（如 `index.html#p=12`） | Free & Pro |
| `F` | 切换全屏 | Free & Pro |
| `B` / `.` | 切换黑屏（再次按任意恢复键或同键解除） | Free & Pro |
| `Esc` | 关闭当前浮层放大、黑屏或任意后台面板 | Free & Pro |
| `N` | 打开/关闭课程导航（章节跳转、页码跳转、继续上次位置） | Pro |
| `O` | 打开/关闭页面缩略图总览 | Pro |
| `P` / `H` | 打开/关闭备课台 | Pro |
| `E` | 打开/关闭当前页文字修改后台（与 `D` 可直接互斥切换） | Pro |
| `D` | 打开/关闭客户常用定制面板（与 `E` 可直接互斥切换） | Pro |
| `R` | 进入/退出投影播放端（双屏同步） | Pro |
| `C` | 进入讲师控制端；重复按 `C` 刷新连接与全量状态同步 | Pro |
| `Ctrl + V` | DIY 案例面板内聚焦图片区时直接粘贴剪贴板图片 | Pro |

## 2. 输入框绝对隔离规则

全局 `keydown` 监听器首行必须执行焦点检查：

```javascript
function isTypingContext(e) {
  const el = e.target;
  if (!el) return false;
  const tag = el.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
}
```

当 `isTypingContext(e)` 为 `true` 时，除 `Esc` 外严禁触发任何翻页、黑屏或面板切换快捷键。

## 3. 视频页与翻页笔防冲突算法（Pro 核心）

在包含 `<video>` 的页面中：
- **单击下一页键（`→` / `PageDown` / `Space`）**：在 `320ms` 窗口期内等待二次按键；若超时未再按，则切换当前视频的 **播放 / 暂停 / 继续**。
- **快速连按两下下一页键（间隔 ≤ `320ms`）**：立即取消待执行的播停定时器，暂停视频并 **直接进入下一页**，绝不误判为两次播停。
- **上一页键（`←` / `PageUp`）**：不受影响，立即暂停视频并返回上一页。
- **防误播**：严禁因切换后台、刷新页面或关闭面板而触发自动出声。
