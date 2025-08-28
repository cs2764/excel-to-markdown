# System Documentation | 系统文档

[中文文档](#中文文档) | English Documentation

---

## English Documentation

### System Architecture | 系统架构

Excel to Markdown Converter is a pure frontend web application built with vanilla JavaScript, HTML5, and CSS3. The application runs entirely in the client's browser without requiring any server-side processing.

#### Core Components

1. **File Handler (`app.js`)**
   - Handles Excel file upload and parsing using SheetJS
   - Manages worksheet selection and data extraction
   - Implements drag-and-drop functionality

2. **Data Manager (`app.js`)**
   - Manages data filtering and column selection
   - Handles cell and row selection logic
   - Maintains application state across user interactions

3. **UI Controller (`app.js`)**
   - Renders dynamic preview tables
   - Manages user interface updates
   - Handles event listeners and user interactions

4. **Export Engine (`app.js`)**
   - Converts selected data to Markdown format
   - Generates clean, formatted Markdown tables
   - Provides copy-to-clipboard and download functionality

#### Technical Specifications

- **Frontend Framework**: Vanilla JavaScript (ES6+)
- **File Processing**: SheetJS (xlsx.min.js) v0.18.5
- **Markdown Rendering**: Marked.js v4.0.10
- **Browser Requirements**: Modern browsers with ES6 support
- **File Size Limit**: 10MB (client-side processing limitation)
- **Supported Formats**: .xlsx (Excel 2007+)

#### Data Flow

1. **File Upload**: User selects or drags Excel file
2. **Parsing**: SheetJS parses the Excel file into JSON format
3. **Worksheet Selection**: User chooses which worksheet to process
4. **Column Configuration**: User selects which columns to include
5. **Filtering**: User applies row filters based on cell values
6. **Selection**: User selects specific cells or rows for export
7. **Export**: Application generates Markdown table from selected data

#### Security Considerations

- All processing happens client-side (no data sent to servers)
- No external API calls or network requests
- Files are processed in browser memory only
- No permanent storage of user data

### API Reference

#### ExcelToMarkdownConverter Class

The main application class that handles all functionality.

##### Constructor
```javascript
constructor()
```
Initializes the application with default settings and event listeners.

##### Key Methods

**File Processing:**
- `handleFileSelect(event)` - Processes selected Excel file
- `loadWorkbook(data)` - Loads Excel workbook data
- `loadWorksheet(sheetName)` - Loads specific worksheet data

**Data Management:**
- `updateColumnSelection()` - Updates column selection state
- `addFilter()` - Adds new data filter
- `applyFilters()` - Applies all active filters to data
- `clearFilters()` - Removes all data filters

**Selection Management:**
- `handleCellMouseDown(e)` - Initiates cell selection
- `handleCheckboxRowSelection(rowIndex, isChecked)` - Handles row selection via checkboxes
- `clearSelection()` - Clears all selections
- `selectAllFilteredData()` - Selects all filtered data

**Export Functions:**
- `generateMarkdown()` - Creates Markdown from selected data
- `copyToClipboard()` - Copies Markdown to clipboard
- `downloadMarkdown()` - Downloads Markdown as .md file

#### Configuration Options

The application includes several configurable parameters:

- `maxPreviewRows`: Maximum rows shown in preview (default: 50)
- `maxFileSize`: Maximum file size in bytes (default: 10MB)
- `filterLogic`: Filter combination logic ('AND' or 'OR')

### Development Guide

#### Setting Up Development Environment

1. Clone or download the project files
2. Ensure all files are in the same directory:
   - `index.html` (main application)
   - `app.js` (application logic)
   - `styles.css` (styling)
   - `libs/` directory with required libraries
3. Open `index.html` in a modern web browser
4. No build process or compilation required

#### File Structure

```
excel-to-md/
├── index.html              # Main application page
├── app.js                 # Core application logic (1000+ lines)
├── styles.css             # Application styles and layout
├── deployment.txt         # Deployment instructions
├── libs/                  # External libraries
│   ├── xlsx.min.js       # Excel file parser
│   └── marked.min.js     # Markdown renderer
├── CHANGELOG.md          # Version history
├── LICENSE               # MIT license
├── README.md             # User documentation
└── DOCUMENTATION.md      # This system documentation
```

#### Customization Points

**Styling**: Modify `styles.css` to change appearance
- Color scheme variables at the top of the file
- Layout adjustments in respective sections
- Responsive breakpoints for mobile support

**Functionality**: Extend `app.js` for additional features
- Add new filter operators in `renderFilterUI()`
- Modify export formats in `generateMarkdown()`
- Add new selection modes in selection handlers

**Libraries**: Upgrade or replace external libraries
- SheetJS for different Excel format support
- Marked.js for enhanced Markdown features

### Troubleshooting

#### Common Issues

1. **File Not Loading**
   - Verify file format is .xlsx
   - Check file size is under 10MB
   - Ensure JavaScript is enabled

2. **Preview Not Updating**
   - Check browser console for JavaScript errors
   - Verify all library files are loaded correctly
   - Clear browser cache and reload

3. **Export Issues**
   - Ensure data is selected before export
   - Check clipboard permissions in browser
   - Verify download permissions for file save

#### Performance Optimization

- Large files may cause browser slowdown
- Preview is limited to first 50 rows for performance
- Consider file splitting for very large datasets

---

## 中文文档

### 系统架构

Excel转Markdown转换器是一个使用原生JavaScript、HTML5和CSS3构建的纯前端Web应用程序。该应用程序完全在客户端浏览器中运行，无需任何服务器端处理。

#### 核心组件

1. **文件处理器 (`app.js`)**
   - 使用SheetJS处理Excel文件上传和解析
   - 管理工作表选择和数据提取
   - 实现拖放功能

2. **数据管理器 (`app.js`)**
   - 管理数据筛选和列选择
   - 处理单元格和行选择逻辑
   - 维护用户交互中的应用程序状态

3. **UI控制器 (`app.js`)**
   - 渲染动态预览表格
   - 管理用户界面更新
   - 处理事件监听器和用户交互

4. **导出引擎 (`app.js`)**
   - 将选定数据转换为Markdown格式
   - 生成干净、格式化的Markdown表格
   - 提供复制到剪贴板和下载功能

#### 技术规格

- **前端框架**: 原生JavaScript (ES6+)
- **文件处理**: SheetJS (xlsx.min.js) v0.18.5
- **Markdown渲染**: Marked.js v4.0.10
- **浏览器要求**: 支持ES6的现代浏览器
- **文件大小限制**: 10MB（客户端处理限制）
- **支持格式**: .xlsx (Excel 2007+)

#### 数据流

1. **文件上传**: 用户选择或拖拽Excel文件
2. **解析**: SheetJS将Excel文件解析为JSON格式
3. **工作表选择**: 用户选择要处理的工作表
4. **列配置**: 用户选择要包含的列
5. **筛选**: 用户根据单元格值应用行筛选
6. **选择**: 用户选择特定单元格或行进行导出
7. **导出**: 应用程序从选定数据生成Markdown表格

#### 安全考虑

- 所有处理都在客户端进行（不向服务器发送数据）
- 无外部API调用或网络请求
- 文件仅在浏览器内存中处理
- 不永久存储用户数据

### API参考

#### ExcelToMarkdownConverter类

处理所有功能的主要应用程序类。

##### 构造函数
```javascript
constructor()
```
使用默认设置和事件监听器初始化应用程序。

##### 关键方法

**文件处理:**
- `handleFileSelect(event)` - 处理选定的Excel文件
- `loadWorkbook(data)` - 加载Excel工作簿数据
- `loadWorksheet(sheetName)` - 加载特定工作表数据

**数据管理:**
- `updateColumnSelection()` - 更新列选择状态
- `addFilter()` - 添加新数据筛选器
- `applyFilters()` - 将所有活动筛选器应用于数据
- `clearFilters()` - 删除所有数据筛选器

**选择管理:**
- `handleCellMouseDown(e)` - 启动单元格选择
- `handleCheckboxRowSelection(rowIndex, isChecked)` - 通过复选框处理行选择
- `clearSelection()` - 清除所有选择
- `selectAllFilteredData()` - 选择所有筛选数据

**导出功能:**
- `generateMarkdown()` - 从选定数据创建Markdown
- `copyToClipboard()` - 将Markdown复制到剪贴板
- `downloadMarkdown()` - 将Markdown下载为.md文件

#### 配置选项

应用程序包含几个可配置参数：

- `maxPreviewRows`: 预览中显示的最大行数（默认：50）
- `maxFileSize`: 最大文件大小（字节）（默认：10MB）
- `filterLogic`: 筛选器组合逻辑（'AND'或'OR'）

### 开发指南

#### 设置开发环境

1. 克隆或下载项目文件
2. 确保所有文件都在同一目录中：
   - `index.html`（主应用程序）
   - `app.js`（应用程序逻辑）
   - `styles.css`（样式）
   - `libs/`目录及所需库
3. 在现代Web浏览器中打开`index.html`
4. 无需构建过程或编译

#### 文件结构

```
excel-to-md/
├── index.html              # 主应用程序页面
├── app.js                 # 核心应用程序逻辑（1000+行）
├── styles.css             # 应用程序样式和布局
├── deployment.txt         # 部署说明
├── libs/                  # 外部库
│   ├── xlsx.min.js       # Excel文件解析器
│   └── marked.min.js     # Markdown渲染器
├── CHANGELOG.md          # 版本历史
├── LICENSE               # MIT许可证
├── README.md             # 用户文档
└── DOCUMENTATION.md      # 本系统文档
```

#### 自定义要点

**样式**: 修改`styles.css`以更改外观
- 文件顶部的颜色方案变量
- 各部分的布局调整
- 移动端支持的响应式断点

**功能**: 扩展`app.js`以获得额外功能
- 在`renderFilterUI()`中添加新的筛选器操作符
- 在`generateMarkdown()`中修改导出格式
- 在选择处理器中添加新的选择模式

**库文件**: 升级或替换外部库
- SheetJS用于不同Excel格式支持
- Marked.js用于增强Markdown功能

### 故障排除

#### 常见问题

1. **文件无法加载**
   - 验证文件格式为.xlsx
   - 检查文件大小是否在10MB以下
   - 确保JavaScript已启用

2. **预览未更新**
   - 检查浏览器控制台是否有JavaScript错误
   - 验证所有库文件是否正确加载
   - 清除浏览器缓存并重新加载

3. **导出问题**
   - 确保导出前已选择数据
   - 检查浏览器中的剪贴板权限
   - 验证文件保存的下载权限

#### 性能优化

- 大文件可能导致浏览器变慢
- 预览限制为前50行以提高性能
- 对于非常大的数据集，考虑文件分割