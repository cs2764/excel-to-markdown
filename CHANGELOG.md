# Changelog | 更新日志

All notable changes to this project will be documented in this file.

本项目的所有重要更改都将记录在此文件中。

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

格式基于[Keep a Changelog](https://keepachangelog.com/en/1.0.0/)，项目遵循[语义化版本](https://semver.org/spec/v2.0.0.html)。

## [1.0.0] - 2025-01-28

### Added | 新增功能
- **Excel File Import** | **Excel文件导入**
  - Drag-and-drop file upload support | 支持拖放文件上传
  - .xlsx file format parsing | 解析.xlsx文件格式
  - Multi-worksheet selection | 多工作表选择
  - File size validation (10MB limit) | 文件大小验证（10MB限制）

- **Data Management** | **数据管理**
  - Column selection/deselection | 列选择/取消选择
  - Advanced row filtering with multiple conditions | 多条件高级行筛选
  - AND/OR logic for filter combinations | 筛选条件的AND/OR逻辑
  - Real-time data preview (shows first 50 rows) | 实时数据预览（显示前50行）

- **Cell Selection** | **单元格选择**
  - Excel-like drag selection with Alt/Shift modifiers | 使用Alt/Shift修饰键的Excel式拖拽选择
  - Individual cell click for text copying | 单击单元格复制文本
  - Multi-selection with Ctrl key | 使用Ctrl键进行多选
  - Visual selection highlighting | 可视化选择高亮

- **Filtering System** | **筛选系统**
  - Multiple filter operators (contains, equals, starts with, ends with, greater than, less than, etc.) | 多种筛选操作符（包含、等于、开头、结尾、大于、小于等）
  - Manual filter application with "Apply Filters" button | 使用"应用筛选器"按钮手动应用筛选
  - Filter clear functionality | 筛选器清除功能
  - Empty/non-empty cell filtering | 空/非空单元格筛选

- **Markdown Export** | **Markdown导出**
  - Clean Markdown table generation | 生成干净的Markdown表格
  - Real-time Markdown preview | 实时Markdown预览
  - Copy to clipboard functionality | 复制到剪贴板功能
  - Download as .md file | 下载为.md文件
  - Automatic data selection when no cells are selected | 未选择单元格时自动选择所有数据

- **User Interface** | **用户界面**
  - Responsive design for mobile and desktop | 适配移动端和桌面端的响应式设计
  - Usage tips for each section | 每个部分的使用提示
  - Real-time status messages | 实时状态消息
  - Progress indicators | 进度指示器

- **Technical Features** | **技术特性**
  - Pure frontend implementation (no server required) | 纯前端实现（无需服务器）
  - Local file processing | 本地文件处理
  - No data upload to external servers | 不向外部服务器上传数据
  - Cross-browser compatibility | 跨浏览器兼容性

### Dependencies | 依赖库
- SheetJS (xlsx.min.js) for Excel file parsing | SheetJS用于Excel文件解析
- Marked.js for Markdown rendering | Marked.js用于Markdown渲染

### Browser Support | 浏览器支持
- Chrome 60+ | Chrome 60+
- Firefox 55+ | Firefox 55+
- Safari 12+ | Safari 12+
- Edge 79+ | Edge 79+