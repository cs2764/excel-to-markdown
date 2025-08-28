# Excel to Markdown Converter

[中文](#中文) | English

A powerful and user-friendly web application that converts Excel (.xlsx) files to Markdown table format. Built with pure HTML, CSS, and JavaScript - no server required!

## 🚀 Features

- **Excel File Support**: Import .xlsx files with drag-and-drop or file selection
- **Multi-worksheet Support**: Choose from multiple worksheets in your Excel file
- **Column Selection**: Select/deselect specific columns to include in output
- **Advanced Filtering**: Filter rows based on custom conditions with AND/OR logic
- **Excel-like Selection**: Drag to select cells with Alt/Shift modifiers
- **Real-time Preview**: See your data as you make changes
- **Markdown Export**: Generate clean Markdown tables with copy/download options
- **Pure Frontend**: No server required - runs completely in your browser

## 🎯 Live Demo

Open `index.html` in your browser to start using the application immediately!

## 🛠️ Usage

1. **Upload File**: Click "Choose File" or drag an Excel file into the upload area
2. **Select Worksheet**: Choose which worksheet to convert (if multiple exist)
3. **Configure Columns**: Check/uncheck columns you want to include
4. **Filter Data**: Add filters to show only specific rows:
   - Choose column, operator (contains, equals, greater than, etc.)
   - Set filter value and logic (AND/OR for multiple filters)
   - Click "Apply Filters" to update preview
5. **Select Cells**: 
   - Hold Alt/Shift and drag to select specific cell ranges
   - Click individual cells to copy values
   - Use "Select All Visible Data" for bulk selection
6. **Generate Markdown**: Click "Generate Markdown" to create your table
7. **Export**: Copy to clipboard or download as .md file

## 💻 Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Libraries**: 
  - [SheetJS](https://github.com/SheetJS/sheetjs) - Excel file parsing
  - [Marked](https://github.com/markedjs/marked) - Markdown rendering
- **No Dependencies**: Pure frontend application, no build process required

## 📁 Project Structure

```
excel-to-markdown/
├── index.html          # Main application page
├── app.js             # Core application logic
├── styles.css         # Application styles
├── libs/              # External libraries
│   ├── marked.min.js  # Markdown parser
│   └── xlsx.min.js    # Excel parser
└── README.md          # This file
```

## 🌟 Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

# 中文

一个功能强大且易于使用的Web应用程序，可将Excel（.xlsx）文件转换为Markdown表格格式。使用纯HTML、CSS和JavaScript构建 - 无需服务器！

## 🚀 功能特性

- **Excel文件支持**：支持拖放或文件选择导入.xlsx文件
- **多工作表支持**：从Excel文件中的多个工作表中选择
- **列选择**：选择/取消选择要包含在输出中的特定列
- **高级筛选**：基于自定义条件使用AND/OR逻辑筛选行
- **Excel式选择**：使用Alt/Shift修饰键拖拽选择单元格
- **实时预览**：在进行更改时实时查看数据
- **Markdown导出**：生成干净的Markdown表格，支持复制/下载
- **纯前端**：无需服务器 - 完全在浏览器中运行

## 🎯 在线演示

在浏览器中打开`index.html`即可立即开始使用应用程序！

## 🛠️ 使用说明

1. **上传文件**：点击"选择文件"或将Excel文件拖入上传区域
2. **选择工作表**：选择要转换的工作表（如果存在多个）
3. **配置列**：勾选/取消勾选要包含的列
4. **筛选数据**：添加筛选器以仅显示特定行：
   - 选择列、操作符（包含、等于、大于等）
   - 设置筛选值和逻辑（多个筛选器的AND/OR）
   - 点击"应用筛选器"更新预览
5. **选择单元格**：
   - 按住Alt/Shift并拖拽选择特定单元格范围
   - 点击单个单元格复制值
   - 使用"选择所有可见数据"进行批量选择
6. **生成Markdown**：点击"生成Markdown"创建表格
7. **导出**：复制到剪贴板或下载为.md文件

## 💻 技术栈

- **前端**：HTML5、CSS3、JavaScript (ES6+)
- **库文件**：
  - [SheetJS](https://github.com/SheetJS/sheetjs) - Excel文件解析
  - [Marked](https://github.com/markedjs/marked) - Markdown渲染
- **无依赖**：纯前端应用，无需构建过程

## 📁 项目结构

```
excel-to-markdown/
├── index.html          # 主应用页面
├── app.js             # 核心应用逻辑
├── styles.css         # 应用样式
├── libs/              # 外部库
│   ├── marked.min.js  # Markdown解析器
│   └── xlsx.min.js    # Excel解析器
└── README.md          # 本文件
```

## 🌟 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📄 许可证

本项目采用MIT许可证 - 详情请见[LICENSE](LICENSE)文件。

## 🤝 贡献

1. Fork此仓库
2. 创建功能分支（`git checkout -b feature/amazing-feature`）
3. 提交更改（`git commit -m 'Add amazing feature'`）
4. 推送到分支（`git push origin feature/amazing-feature`）
5. 开启Pull Request