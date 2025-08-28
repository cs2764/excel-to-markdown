/**
 * Excel to Markdown Converter
 * Version: 1.0.0
 * Date: 2025-01-28
 * License: MIT
 * 
 * A pure frontend application for converting Excel files to Markdown tables.
 * Features drag selection, column selection, row filtering, and real-time preview.
 */

class ExcelToMarkdownConverter {
    constructor() {
        this.workbook = null;
        this.currentSheet = null;
        this.currentData = null;
        this.originalData = null; // Backup of original data
        this.filteredData = null; // Data after column selection and row filtering
        this.selectedColumns = [];
        
        // Filter state
        this.filters = [];
        this.filterLogic = 'AND';
        this.filterId = 0;
        
        // Selection state for drag selection
        this.selectedCells = new Set();
        this.selectedRows = new Set();
        this.selectionStart = null;
        this.selectionEnd = null;
        this.isSelecting = false;
        
        this.initializeEventListeners();
    }
    
    initializeEventListeners() {
        // File upload related
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('fileInput');
        const uploadBtn = document.getElementById('uploadBtn');
        
        // Sheet selection
        const sheetSelect = document.getElementById('sheetSelect');
        
        // Column selection controls
        const selectAllColsBtn = document.getElementById('selectAllColsBtn');
        const deselectAllColsBtn = document.getElementById('deselectAllColsBtn');
        
        // Filter controls
        const addFilterBtn = document.getElementById('addFilterBtn');
        const clearFiltersBtn = document.getElementById('clearFiltersBtn');
        const applyFiltersBtn = document.getElementById('applyFiltersBtn');
        const filterLogicSelect = document.getElementById('filterLogicSelect');
        
        // Cell selection controls
        const clearSelectionBtn = document.getElementById('clearSelectionBtn');
        
        // Main function buttons
        const convertBtn = document.getElementById('convertBtn');
        const copyBtn = document.getElementById('copyBtn');
        const downloadBtn = document.getElementById('downloadBtn');
        const resetBtn = document.getElementById('resetBtn');
        
        // File upload events
        uploadBtn.addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', (e) => this.handleFileSelect(e));
        
        // Drag and drop upload
        uploadArea.addEventListener('dragover', this.handleDragOver.bind(this));
        uploadArea.addEventListener('dragleave', this.handleDragLeave.bind(this));
        uploadArea.addEventListener('drop', this.handleDrop.bind(this));
        uploadArea.addEventListener('click', (e) => {
            // Only trigger file selection if not clicking the button directly
            if (e.target !== uploadBtn) {
                fileInput.click();
            }
        });
        
        // Sheet selection
        sheetSelect.addEventListener('change', () => this.handleSheetChange());
        
        // Column selection controls
        selectAllColsBtn.addEventListener('click', () => this.toggleAllColumns(true));
        deselectAllColsBtn.addEventListener('click', () => this.toggleAllColumns(false));
        
        // Filter controls
        addFilterBtn.addEventListener('click', () => this.addFilter());
        clearFiltersBtn.addEventListener('click', () => this.clearAllFilters());
        applyFiltersBtn.addEventListener('click', () => this.applyFilters());
        filterLogicSelect.addEventListener('change', (e) => {
            this.filterLogic = e.target.value;
        });
        
        // Cell selection controls
        clearSelectionBtn.addEventListener('click', () => this.clearSelection());
        
        // Main functions
        convertBtn.addEventListener('click', () => this.generateMarkdown());
        copyBtn.addEventListener('click', () => this.copyToClipboard());
        downloadBtn.addEventListener('click', () => this.downloadMarkdown());
        resetBtn.addEventListener('click', () => this.resetApplication());
    }
    
    // File drag and drop handling
    handleDragOver(e) {
        e.preventDefault();
        e.stopPropagation();
        document.getElementById('uploadArea').classList.add('drag-over');
    }
    
    handleDragLeave(e) {
        e.preventDefault();
        e.stopPropagation();
        document.getElementById('uploadArea').classList.remove('drag-over');
    }
    
    handleDrop(e) {
        e.preventDefault();
        e.stopPropagation();
        document.getElementById('uploadArea').classList.remove('drag-over');
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            this.processFile(files[0]);
        }
    }
    
    // File selection handling
    handleFileSelect(e) {
        const file = e.target.files[0];
        if (file) {
            this.processFile(file);
        }
    }
    
    // Process file
    processFile(file) {
        if (!file.name.toLowerCase().endsWith('.xlsx')) {
            this.showMessage('Please select a .xlsx format file', 'error');
            return;
        }
        
        if (file.size > 10 * 1024 * 1024) { // 10MB limit
            this.showMessage('File size exceeds 10MB, please select a smaller file', 'error');
            return;
        }
        
        this.showMessage('Parsing file...', 'info');
        
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = new Uint8Array(e.target.result);
                this.workbook = XLSX.read(data, { type: 'array' });
                this.populateSheetSelector();
                this.showMessage('File parsed successfully!', 'success');
            } catch (error) {
                this.showMessage('File parsing failed, please check file format', 'error');
                console.error('File parsing error:', error);
            }
        };
        
        reader.readAsArrayBuffer(file);
    }
    
    // Populate sheet selector
    populateSheetSelector() {
        const sheetSelect = document.getElementById('sheetSelect');
        sheetSelect.innerHTML = '';
        
        this.workbook.SheetNames.forEach((name, index) => {
            const option = document.createElement('option');
            option.value = name;
            option.textContent = name;
            sheetSelect.appendChild(option);
        });
        
        // Show related areas
        document.getElementById('uploadSection').style.display = 'none';
        document.getElementById('sheetSection').style.display = 'block';
        document.getElementById('columnSection').style.display = 'block';
        document.getElementById('filterSection').style.display = 'block';
        document.getElementById('selectionSection').style.display = 'block';
        document.getElementById('controlsSection').style.display = 'block';
        document.getElementById('outputSection').style.display = 'block';
        
        // Automatically select first sheet
        this.handleSheetChange();
    }
    
    // Handle sheet switching
    handleSheetChange() {
        const sheetSelect = document.getElementById('sheetSelect');
        const selectedSheet = sheetSelect.value;
        
        if (selectedSheet && this.workbook) {
            this.currentSheet = selectedSheet;
            const worksheet = this.workbook.Sheets[selectedSheet];
            
            // Convert to JSON array
            const jsonData = XLSX.utils.sheet_to_json(worksheet, { 
                header: 1,
                defval: '',
                blankrows: false
            });
            
            // Filter empty rows
            this.currentData = jsonData.filter(row => 
                row.some(cell => cell !== null && cell !== undefined && cell !== '')
            );
            
            if (this.currentData.length > 0) {
                this.originalData = this.currentData.slice(); // Backup original data
                this.clearAllFilters(); // Reset filters for new sheet
                this.createColumnSelector(); // Create column selection UI
                this.applyFilters(); // Apply initial filtering (none yet)
            } else {
                this.showMessage('No data in the selected worksheet', 'error');
            }
        }
    }
    
    // Create column selector
    createColumnSelector() {
        if (!this.currentData || this.currentData.length === 0) return;
        
        const columnSelector = document.getElementById('columnSelector');
        columnSelector.innerHTML = '';
        
        const headers = this.currentData[0] || [];
        this.selectedColumns = new Array(headers.length).fill(true);
        
        headers.forEach((header, index) => {
            const columnItem = document.createElement('div');
            columnItem.className = 'column-item';
            
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.id = `column-${index}`;
            checkbox.checked = true;
            checkbox.addEventListener('change', (e) => {
                this.selectedColumns[index] = e.target.checked;
                this.applyFilters(); // Update preview when columns are toggled
            });
            
            const label = document.createElement('label');
            label.htmlFor = `column-${index}`;
            label.textContent = header || `Column ${index + 1}`;
            
            columnItem.appendChild(checkbox);
            columnItem.appendChild(label);
            columnSelector.appendChild(columnItem);
        });
        
        this.updateColumnInfo();
    }
    
    // Toggle selection state of all columns
    toggleAllColumns(select) {
        const checkboxes = document.querySelectorAll('#columnSelector input[type="checkbox"]');
        
        checkboxes.forEach((checkbox, index) => {
            checkbox.checked = select;
            this.selectedColumns[index] = select;
        });
        
        this.updateColumnInfo();
    }
    
    // Update column selection info
    updateColumnInfo() {
        const columnInfo = document.getElementById('columnInfo');
        const selectedCount = this.selectedColumns.filter(selected => selected).length;
        const totalCount = this.selectedColumns.length;
        
        if (selectedCount === totalCount) {
            columnInfo.textContent = 'All columns selected';
        } else if (selectedCount === 0) {
            columnInfo.textContent = 'No columns selected';
        } else {
            columnInfo.textContent = `${selectedCount} of ${totalCount} columns selected`;
        }
    }
    
    // Clear all filters
    clearAllFilters() {
        this.filters = [];
        this.filterId = 0;
        document.getElementById('filtersContainer').innerHTML = '';
        this.updateFilterInfo();
        this.applyFilters(); // Refresh preview immediately
    }
    
    // Apply both column selection and row filtering
    applyFilters() {
        let data = this.originalData;
        if (!data || data.length === 0) return;
        
        // Get selected column indices for final display
        const selectedColumnIndices = this.selectedColumns
            .map((selected, index) => selected ? index : -1)
            .filter(index => index !== -1);
        
        if (selectedColumnIndices.length === 0) {
            this.filteredData = []; // No columns selected
            this.displayPreview();
            return;
        }
        
        // Step 1: Apply row filtering on original data (before column filtering)
        let rowFilteredData = data;
        if (this.filters.length > 0) {
            const headers = data[0] || [];
            const dataRows = data.slice(1);
            
            const filteredRows = dataRows.filter(row => {
                return this.filterLogic === 'AND' 
                    ? this.filters.every(filter => this.evaluateFilterOnOriginalData(row, filter))
                    : this.filters.some(filter => this.evaluateFilterOnOriginalData(row, filter));
            });
            
            rowFilteredData = [headers, ...filteredRows];
        }
        
        // Step 2: Apply column filtering (hide unwanted columns)
        let columnFilteredData = rowFilteredData.map(row => 
            selectedColumnIndices.map(colIndex => row[colIndex] || '')
        );
        
        this.filteredData = columnFilteredData;
        
        // Update display
        this.displayPreview();
        this.updateFilterInfo();
    }
    
    // Add new filter
    addFilter() {
        if (!this.originalData || this.originalData.length === 0) return;
        
        const filterId = ++this.filterId;
        const filter = {
            id: filterId,
            column: 0,
            operator: 'contains',
            value: '',
            dataType: 'string'
        };
        
        this.filters.push(filter);
        this.renderFilterUI(filter);
        this.updateFilterInfo();
    }
    
    // Remove filter
    removeFilter(filterId) {
        this.filters = this.filters.filter(f => f.id !== filterId);
        document.querySelector(`[data-filter-id="${filterId}"]`).remove();
        this.updateFilterInfo();
    }
    
    // Render filter UI
    renderFilterUI(filter) {
        const container = document.getElementById('filtersContainer');
        const filterDiv = document.createElement('div');
        filterDiv.className = 'filter-item';
        filterDiv.dataset.filterId = filter.id;
        
        // Column select
        const columnSelect = document.createElement('select');
        columnSelect.className = 'filter-column form-control';
        
        const headers = this.originalData[0] || [];
        headers.forEach((header, index) => {
            const option = document.createElement('option');
            option.value = index;
            option.textContent = header || `Column ${index + 1}`;
            if (index === filter.column) option.selected = true;
            columnSelect.appendChild(option);
        });
        
        columnSelect.addEventListener('change', (e) => {
            filter.column = parseInt(e.target.value);
        });
        
        // Operator select
        const operatorSelect = document.createElement('select');
        operatorSelect.className = 'filter-operator form-control';
        
        const operators = [
            { value: 'contains', text: 'Contains' },
            { value: 'equals', text: 'Equals' },
            { value: 'startswith', text: 'Starts With' },
            { value: 'endswith', text: 'Ends With' },
            { value: 'gt', text: 'Greater Than' },
            { value: 'lt', text: 'Less Than' },
            { value: 'gte', text: 'Greater or Equal' },
            { value: 'lte', text: 'Less or Equal' },
            { value: 'empty', text: 'Is Empty' },
            { value: 'notempty', text: 'Is Not Empty' }
        ];
        
        operators.forEach(op => {
            const option = document.createElement('option');
            option.value = op.value;
            option.textContent = op.text;
            if (op.value === filter.operator) option.selected = true;
            operatorSelect.appendChild(option);
        });
        
        operatorSelect.addEventListener('change', (e) => {
            filter.operator = e.target.value;
            const needsValue = !['empty', 'notempty'].includes(e.target.value);
            valueInput.style.display = needsValue ? 'inline-block' : 'none';
        });
        
        // Value input
        const valueInput = document.createElement('input');
        valueInput.type = 'text';
        valueInput.className = 'filter-value form-control';
        valueInput.placeholder = 'Filter value';
        valueInput.value = filter.value;
        
        valueInput.addEventListener('input', (e) => {
            filter.value = e.target.value;
        });
        
        // Remove button
        const removeBtn = document.createElement('button');
        removeBtn.className = 'btn btn-danger btn-sm remove-filter';
        removeBtn.textContent = '×';
        removeBtn.addEventListener('click', () => this.removeFilter(filter.id));
        
        // Assemble filter UI
        filterDiv.appendChild(columnSelect);
        filterDiv.appendChild(operatorSelect);
        filterDiv.appendChild(valueInput);
        filterDiv.appendChild(removeBtn);
        
        container.appendChild(filterDiv);
    }
    
    // Evaluate single filter condition
    evaluateFilter(row, filter, selectedColumnIndices) {
        // Map the filter column index to the filtered data structure
        const originalColumnIndex = filter.column;
        const filteredColumnIndex = selectedColumnIndices.indexOf(originalColumnIndex);
        
        if (filteredColumnIndex === -1) return true; // Column not visible, pass filter
        
        const cellValue = row[filteredColumnIndex];
        const filterValue = filter.value;
        
        // Handle empty cell checks
        if (filter.operator === 'empty') return !cellValue || cellValue === '';
        if (filter.operator === 'notempty') return !!(cellValue && cellValue !== '');
        
        if (!cellValue) return false;
        
        const cellStr = String(cellValue).toLowerCase();
        const filterStr = String(filterValue).toLowerCase();
        
        switch (filter.operator) {
            case 'equals': return cellStr === filterStr;
            case 'contains': return cellStr.includes(filterStr);
            case 'startswith': return cellStr.startsWith(filterStr);
            case 'endswith': return cellStr.endsWith(filterStr);
            case 'gt': return this.compareNumeric(cellValue, filterValue, '>');
            case 'lt': return this.compareNumeric(cellValue, filterValue, '<');
            case 'gte': return this.compareNumeric(cellValue, filterValue, '>=');
            case 'lte': return this.compareNumeric(cellValue, filterValue, '<=');
            default: return false;
        }
    }
    
    // Evaluate single filter condition on original data (before column filtering)
    evaluateFilterOnOriginalData(row, filter) {
        const cellValue = row[filter.column];
        const filterValue = filter.value;
        
        // Handle empty cell checks
        if (filter.operator === 'empty') return !cellValue || cellValue === '';
        if (filter.operator === 'notempty') return !!(cellValue && cellValue !== '');
        
        if (!cellValue) return false;
        
        const cellStr = String(cellValue).toLowerCase();
        const filterStr = String(filterValue).toLowerCase();
        
        switch (filter.operator) {
            case 'equals': return cellStr === filterStr;
            case 'contains': return cellStr.includes(filterStr);
            case 'startswith': return cellStr.startsWith(filterStr);
            case 'endswith': return cellStr.endsWith(filterStr);
            case 'gt': return this.compareNumeric(cellValue, filterValue, '>');
            case 'lt': return this.compareNumeric(cellValue, filterValue, '<');
            case 'gte': return this.compareNumeric(cellValue, filterValue, '>=');
            case 'lte': return this.compareNumeric(cellValue, filterValue, '<=');
            default: return false;
        }
    }
    
    // Compare numeric values
    compareNumeric(cellValue, filterValue, operator) {
        const numCell = parseFloat(cellValue);
        const numFilter = parseFloat(filterValue);
        
        if (isNaN(numCell) || isNaN(numFilter)) return false;
        
        switch (operator) {
            case '>': return numCell > numFilter;
            case '<': return numCell < numFilter;
            case '>=': return numCell >= numFilter;
            case '<=': return numCell <= numFilter;
            default: return false;
        }
    }
    
    // Update filter info display
    updateFilterInfo() {
        const filterInfo = document.getElementById('filterInfo');
        const filterCount = this.filters.length;
        
        if (filterCount === 0) {
            filterInfo.textContent = 'No filters applied';
        } else if (filterCount === 1) {
            filterInfo.textContent = '1 filter applied';
        } else {
            filterInfo.textContent = `${filterCount} filters applied`;
        }
    }
    
    // Display data preview
    displayPreview() {
        const dataToShow = this.filteredData || this.currentData;
        if (!dataToShow || dataToShow.length === 0) {
            // Show empty state
            const table = document.getElementById('previewTable');
            table.innerHTML = '<tr><td>No data to display (check your column selection and filters)</td></tr>';
            document.getElementById('previewSection').style.display = 'block';
            return;
        }
        
        const table = document.getElementById('previewTable');
        table.innerHTML = '';
        
        // Create table header
        const thead = document.createElement('thead');
        const headerRow = document.createElement('tr');
        
        // Add checkbox header as first column
        const checkboxHeader = document.createElement('th');
        checkboxHeader.className = 'row-checkbox-header';
        checkboxHeader.innerHTML = '☑';
        checkboxHeader.title = 'Select rows';
        headerRow.appendChild(checkboxHeader);
        
        const headers = dataToShow[0] || [];
        
        headers.forEach((header, index) => {
            const th = document.createElement('th');
            const headerText = header || `Column ${index + 1}`;
            th.textContent = headerText;
            th.title = headerText; // Show full header text on hover
            th.dataset.row = '0';
            th.dataset.col = index.toString();
            headerRow.appendChild(th);
        });
        
        thead.appendChild(headerRow);
        table.appendChild(thead);
        
        // Create table body
        const tbody = document.createElement('tbody');
        
        // Show data rows (max 50 rows preview)
        const maxRows = Math.min(51, dataToShow.length);
        const previewRows = dataToShow.slice(1, maxRows);
        previewRows.forEach((row, rowIndex) => {
            const tr = document.createElement('tr');
            tr.dataset.rowIndex = (rowIndex + 1).toString();
            tr.classList.add('selectable-row');
            
            // Add checkbox cell as first column
            const checkboxCell = document.createElement('td');
            checkboxCell.className = 'row-checkbox-cell';
            
            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.className = 'row-checkbox';
            checkbox.dataset.rowIndex = (rowIndex + 1).toString();
            
            // Add event listener for checkbox selection
            checkbox.addEventListener('change', (e) => {
                this.handleCheckboxRowSelection(rowIndex + 1, e.target.checked);
            });
            
            checkboxCell.appendChild(checkbox);
            tr.appendChild(checkboxCell);
            
            headers.forEach((_, colIndex) => {
                const td = document.createElement('td');
                const cellValue = row[colIndex] || '';
                td.textContent = cellValue;
                td.title = cellValue; // Show full text on hover
                td.dataset.row = (rowIndex + 1).toString();
                td.dataset.col = colIndex.toString();
                td.classList.add('selectable-cell');
                tr.appendChild(td);
            });
            
            tbody.appendChild(tr);
        });
        
        table.appendChild(tbody);
        
        // Clear previous selections since data structure changed
        this.clearSelection();
        
        // Add mouse event listeners for drag selection
        this.addTableSelectionListeners(table);
        
        // Show preview area
        document.getElementById('previewSection').style.display = 'block';
        
        // Update row count display
        const originalRowCount = this.originalData ? this.originalData.length - 1 : 0;
        const filteredRowCount = dataToShow.length - 1;
        const displayedRowCount = Math.min(50, filteredRowCount);
        
        const rowCountInfo = document.getElementById('rowCountInfo');
        if (this.filters.length > 0 || this.selectedColumns.some(selected => !selected)) {
            rowCountInfo.textContent = `${displayedRowCount} of ${filteredRowCount} filtered rows (${originalRowCount} total)`;
            this.showMessage(`Applied filters showing ${filteredRowCount} of ${originalRowCount} rows`, 'info');
        } else if (dataToShow.length > 51) {
            rowCountInfo.textContent = `${displayedRowCount} of ${filteredRowCount} rows (preview limit)`;
            this.showMessage(`Showing first 50 rows preview, total ${filteredRowCount} rows of data`, 'info');
        } else {
            rowCountInfo.textContent = `${filteredRowCount} rows total`;
        }
    }
    
    // Clear all selections
    clearSelection() {
        this.selectedCells.clear();
        this.selectedRows.clear();
        this.updateCellDisplay();
    }
    
    // Reset all selections including column selections
    resetAllSelections() {
        // Clear cell and row selections
        this.selectedCells.clear();
        this.selectedRows.clear();
        
        // Reset all columns to selected state
        if (this.selectedColumns && this.selectedColumns.length > 0) {
            this.selectedColumns.fill(true);
            
            // Update column checkboxes
            const checkboxes = document.querySelectorAll('#columnSelector input[type="checkbox"]');
            checkboxes.forEach(checkbox => {
                checkbox.checked = true;
            });
            
            this.updateColumnInfo();
            this.applyFilters(); // Refresh preview with all columns
        }
        
        this.updateCellDisplay();
        this.showMessage('All selections have been reset', 'info');
    }
    
    // Select all visible data cells (preview only - limited to 50 rows)
    selectAllData() {
        this.selectedCells.clear();
        
        const dataToShow = this.filteredData || this.currentData;
        if (!dataToShow || dataToShow.length === 0) return;
        
        const headers = dataToShow[0] || [];
        const maxPreviewRows = Math.min(51, dataToShow.length);
        
        // Select header row and all visible data rows
        for (let row = 0; row < maxPreviewRows; row++) {
            for (let col = 0; col < headers.length; col++) {
                this.addCellToSelection(row, col);
            }
        }
        
        this.updateCellDisplay();
    }
    
    // Select all filtered data (not limited by preview - for markdown generation)
    selectAllFilteredData() {
        this.selectedCells.clear();
        
        const dataToShow = this.filteredData || this.currentData;
        if (!dataToShow || dataToShow.length === 0) return;
        
        const headers = dataToShow[0] || [];
        
        // Select header row and ALL filtered data rows (not limited by preview)
        for (let row = 0; row < dataToShow.length; row++) {
            for (let col = 0; col < headers.length; col++) {
                this.addCellToSelection(row, col);
            }
        }
        
        // Don't update cell display as it would be too slow for large datasets
        // The selection will be used directly for markdown generation
    }
    
    // Handle row selection with Shift support for range selection
    handleRowSelection(rowIndex, isShiftPressed) {
        const dataToShow = this.filteredData || this.currentData;
        if (!dataToShow || dataToShow.length === 0) return;
        
        const headers = dataToShow[0] || [];
        
        if (isShiftPressed && this.selectedRows.size > 0) {
            // Range selection: select all rows between last selected and current
            const selectedRowsArray = Array.from(this.selectedRows).map(r => parseInt(r));
            const lastSelectedRow = Math.max(...selectedRowsArray);
            const startRow = Math.min(lastSelectedRow, rowIndex);
            const endRow = Math.max(lastSelectedRow, rowIndex);
            
            // Clear current selection and select range
            this.selectedCells.clear();
            this.selectedRows.clear();
            
            for (let row = startRow; row <= endRow; row++) {
                this.selectedRows.add(row.toString());
                // Also add individual cells for this row
                for (let col = 0; col < headers.length; col++) {
                    this.addCellToSelection(row, col);
                }
            }
        } else {
            // Single row selection
            if (this.selectedRows.has(rowIndex.toString())) {
                // Deselect row
                this.selectedRows.delete(rowIndex.toString());
                // Remove cells from this row
                for (let col = 0; col < headers.length; col++) {
                    this.selectedCells.delete(`${rowIndex}-${col}`);
                }
            } else {
                // Select row
                this.selectedRows.add(rowIndex.toString());
                // Add cells from this row
                for (let col = 0; col < headers.length; col++) {
                    this.addCellToSelection(rowIndex, col);
                }
            }
        }
        
        this.updateCellDisplay();
    }
    
    // Handle checkbox-based row selection
    handleCheckboxRowSelection(rowIndex, isChecked) {
        const dataToShow = this.filteredData || this.currentData;
        if (!dataToShow || dataToShow.length === 0) return;
        
        const headers = dataToShow[0] || [];
        
        if (isChecked) {
            // Select row
            this.selectedRows.add(rowIndex.toString());
            // Add cells from this row
            for (let col = 0; col < headers.length; col++) {
                this.addCellToSelection(rowIndex, col);
            }
        } else {
            // Deselect row
            this.selectedRows.delete(rowIndex.toString());
            // Remove cells from this row
            for (let col = 0; col < headers.length; col++) {
                this.selectedCells.delete(`${rowIndex}-${col}`);
            }
        }
        
        this.updateCellDisplay();
    }
    
    // Clear all row checkboxes visually
    clearRowCheckboxes() {
        const checkboxes = document.querySelectorAll('.row-checkbox');
        checkboxes.forEach(checkbox => {
            checkbox.checked = false;
        });
    }
    
    // Check if a cell is in selection
    isInSelection(row, col) {
        return this.selectedCells.has(`${row}-${col}`);
    }
    
    // Add cell to selection
    addCellToSelection(row, col) {
        this.selectedCells.add(`${row}-${col}`);
    }
    
    // Remove cell from selection
    removeCellFromSelection(row, col) {
        this.selectedCells.delete(`${row}-${col}`);
    }
    
    // Update cell visual display based on selection
    updateCellDisplay() {
        const table = document.getElementById('previewTable');
        const cells = table.querySelectorAll('th, td');
        
        cells.forEach(cell => {
            const row = parseInt(cell.dataset.row);
            const col = parseInt(cell.dataset.col);
            
            if (this.isInSelection(row, col)) {
                cell.classList.add('cell-selected');
            } else {
                cell.classList.remove('cell-selected');
            }
        });
        
        // Update selection info
        this.updateSelectionInfo();
    }
    
    // Update selection information display
    updateSelectionInfo() {
        const selectionInfo = document.getElementById('selectionInfo');
        const selectedCount = this.selectedCells.size;
        
        if (selectedCount === 0) {
            selectionInfo.textContent = 'No cells selected';
        } else if (selectedCount === 1) {
            selectionInfo.textContent = '1 cell selected';
        } else {
            selectionInfo.textContent = `${selectedCount} cells selected`;
        }
    }
    
    // Add mouse event listeners for drag selection
    addTableSelectionListeners(table) {
        // Allow text selection by default, only disable during drag selection
        
        table.addEventListener('mousedown', (e) => this.handleCellMouseDown(e));
        table.addEventListener('mousemove', (e) => this.handleCellMouseMove(e));
        table.addEventListener('mouseup', (e) => this.handleCellMouseUp(e));
        
        // Prevent context menu on right click during selection
        table.addEventListener('contextmenu', (e) => {
            if (this.isSelecting) {
                e.preventDefault();
            }
        });
    }
    
    // Handle mouse down on cell
    handleCellMouseDown(e) {
        const cell = e.target.closest('th, td');
        if (!cell || !cell.dataset.row) return;
        
        // Only start drag selection if Alt or Shift key is pressed
        if (!e.altKey && !e.shiftKey) {
            return; // Allow normal text selection
        }
        
        const row = parseInt(cell.dataset.row);
        const col = parseInt(cell.dataset.col);
        
        // Start selection
        this.isSelecting = true;
        this.selectionStart = { row, col };
        this.selectionEnd = { row, col };
        
        // Disable text selection during drag selection
        const table = e.target.closest('table');
        table.style.userSelect = 'none';
        table.style.webkitUserSelect = 'none';
        table.style.mozUserSelect = 'none';
        
        // Clear previous selection unless Ctrl is held
        if (!e.ctrlKey) {
            this.clearSelection();
        } else {
            // When using Ctrl for multi-selection, always clear row selections 
            // to prevent conflict between row and cell selection
            this.selectedRows.clear();
        }
        
        // Always clear checkbox selections when cell selection starts
        this.clearRowCheckboxes();
        
        // Add current cell to selection
        this.addCellToSelection(row, col);
        this.updateCellDisplay();
        
        e.preventDefault();
    }
    
    // Handle mouse move during selection
    handleCellMouseMove(e) {
        if (!this.isSelecting) return;
        
        const cell = e.target.closest('th, td');
        if (!cell || !cell.dataset.row) return;
        
        const row = parseInt(cell.dataset.row);
        const col = parseInt(cell.dataset.col);
        
        // Update selection end
        this.selectionEnd = { row, col };
        
        // Clear current selection and rebuild range
        if (!e.ctrlKey) {
            this.selectedCells.clear();
        }
        
        // Add all cells in rectangular range
        const minRow = Math.min(this.selectionStart.row, this.selectionEnd.row);
        const maxRow = Math.max(this.selectionStart.row, this.selectionEnd.row);
        const minCol = Math.min(this.selectionStart.col, this.selectionEnd.col);
        const maxCol = Math.max(this.selectionStart.col, this.selectionEnd.col);
        
        for (let r = minRow; r <= maxRow; r++) {
            for (let c = minCol; c <= maxCol; c++) {
                this.addCellToSelection(r, c);
            }
        }
        
        this.updateCellDisplay();
        e.preventDefault();
    }
    
    // Handle mouse up to end selection
    handleCellMouseUp(e) {
        if (this.isSelecting) {
            // Re-enable text selection after drag selection ends
            const table = e.target.closest('table');
            table.style.userSelect = '';
            table.style.webkitUserSelect = '';
            table.style.mozUserSelect = '';
        }
        
        this.isSelecting = false;
        e.preventDefault();
    }
    
    
    // Generate Markdown
    generateMarkdown() {
        const dataToUse = this.filteredData || this.currentData;
        if (!dataToUse || dataToUse.length === 0) {
            this.showMessage('No data to convert', 'error');
            return;
        }
        
        // If no cells are selected, select all filtered data automatically
        if (this.selectedCells.size === 0) {
            this.selectAllFilteredData();
            this.showMessage('No cells selected, converting all filtered data', 'info');
        }
        
        // Parse selected cells and determine structure
        const selectedCoords = Array.from(this.selectedCells).map(cellId => {
            const [row, col] = cellId.split('-').map(Number);
            return { row, col };
        });
        
        // Find the bounding rectangle of selected cells
        const minRow = Math.min(...selectedCoords.map(c => c.row));
        const maxRow = Math.max(...selectedCoords.map(c => c.row));
        const minCol = Math.min(...selectedCoords.map(c => c.col));
        const maxCol = Math.max(...selectedCoords.map(c => c.col));
        
        // Determine which rows and columns have at least one selected cell
        const selectedRows = new Set(selectedCoords.map(c => c.row));
        const selectedCols = new Set(selectedCoords.map(c => c.col));
        
        let markdown = '';
        
        // Generate table header from selected columns (using filtered data)
        const headers = dataToUse[0] || [];
        const headerRow = [];
        
        for (let col = minCol; col <= maxCol; col++) {
            if (selectedCols.has(col)) {
                headerRow.push(headers[col] || `Column ${col + 1}`);
            }
        }
        
        if (headerRow.length === 0) {
            this.showMessage('No valid header columns selected', 'error');
            return;
        }
        
        markdown += '| ' + headerRow.join(' | ') + ' |\n';
        
        // Generate separator
        markdown += '|' + headerRow.map(() => ' --- ').join('|') + '|\n';
        
        // Generate data rows for selected rows and columns (using filtered data)
        for (let row = Math.max(1, minRow); row <= maxRow; row++) {
            if (selectedRows.has(row) && row > 0 && row < dataToUse.length) {
                const dataRow = dataToUse[row];
                const rowCells = [];
                
                for (let col = minCol; col <= maxCol; col++) {
                    if (selectedCols.has(col)) {
                        const cellSelected = this.isInSelection(row, col);
                        let cell = cellSelected ? (dataRow[col] || '') : '';
                        // Escape Markdown special characters
                        cell = String(cell).replace(/\|/g, '\\|').replace(/\n/g, '<br>');
                        rowCells.push(cell);
                    }
                }
                
                if (rowCells.length > 0) {
                    markdown += '| ' + rowCells.join(' | ') + ' |\n';
                }
            }
        }
        
        // Show results
        document.getElementById('markdownSource').value = markdown;
        this.renderMarkdownPreview(markdown);
        document.getElementById('outputSection').style.display = 'block';
        
        this.showMessage('Markdown generated successfully!', 'success');
    }
    
    // Render Markdown preview
    renderMarkdownPreview(markdown) {
        const preview = document.getElementById('markdownPreview');
        try {
            preview.innerHTML = marked.parse(markdown);
        } catch (error) {
            preview.innerHTML = '<p>Preview rendering failed</p>';
            console.error('Markdown rendering error:', error);
        }
    }
    
    // Copy to clipboard
    async copyToClipboard() {
        const markdownText = document.getElementById('markdownSource').value;
        
        if (!markdownText) {
            this.showMessage('No content to copy', 'error');
            return;
        }
        
        try {
            await navigator.clipboard.writeText(markdownText);
            this.showMessage('Copied to clipboard!', 'success');
        } catch (error) {
            // Fallback solution
            const textArea = document.createElement('textarea');
            textArea.value = markdownText;
            document.body.appendChild(textArea);
            textArea.select();
            
            try {
                document.execCommand('copy');
                this.showMessage('Copied to clipboard!', 'success');
            } catch (fallbackError) {
                this.showMessage('Copy failed, please select and copy manually', 'error');
            }
            
            document.body.removeChild(textArea);
        }
    }
    
    // Download Markdown file
    downloadMarkdown() {
        const markdownText = document.getElementById('markdownSource').value;
        
        if (!markdownText) {
            this.showMessage('No content to download', 'error');
            return;
        }
        
        const blob = new Blob([markdownText], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        
        const a = document.createElement('a');
        a.href = url;
        a.download = `${this.currentSheet || 'excel-data'}.md`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        
        URL.revokeObjectURL(url);
        this.showMessage('File download started!', 'success');
    }
    
    // Reset application
    resetApplication() {
        this.workbook = null;
        this.currentSheet = null;
        this.currentData = null;
        this.originalData = null;
        this.filteredData = null;
        this.selectedColumns = [];
        this.filters = [];
        this.filterLogic = 'AND';
        this.filterId = 0;
        this.selectedCells.clear();
        this.selectedRows.clear();
        this.selectionStart = null;
        this.selectionEnd = null;
        this.isSelecting = false;
        
        // Reset file input
        document.getElementById('fileInput').value = '';
        
        // Reset interface display
        document.getElementById('uploadSection').style.display = 'block';
        document.getElementById('sheetSection').style.display = 'none';
        document.getElementById('columnSection').style.display = 'none';
        document.getElementById('filterSection').style.display = 'none';
        document.getElementById('selectionSection').style.display = 'none';
        document.getElementById('previewSection').style.display = 'none';
        document.getElementById('outputSection').style.display = 'none';
        document.getElementById('controlsSection').style.display = 'none';
        
        // Clear content
        document.getElementById('sheetSelect').innerHTML = '';
        document.getElementById('columnSelector').innerHTML = '';
        document.getElementById('filtersContainer').innerHTML = '';
        document.getElementById('previewTable').innerHTML = '';
        document.getElementById('markdownSource').value = '';
        document.getElementById('markdownPreview').innerHTML = '';
        
        // Reset info displays
        const selectionInfo = document.getElementById('selectionInfo');
        if (selectionInfo) {
            selectionInfo.textContent = 'No cells selected';
        }
        
        const columnInfo = document.getElementById('columnInfo');
        if (columnInfo) {
            columnInfo.textContent = 'All columns selected';
        }
        
        const filterInfo = document.getElementById('filterInfo');
        if (filterInfo) {
            filterInfo.textContent = 'No filters applied';
        }
        
        this.showMessage('Reset complete, you can start over', 'info');
    }
    
    // Show message
    showMessage(message, type = 'info') {
        const messageBox = document.getElementById('messageBox');
        messageBox.textContent = message;
        messageBox.className = `message-box message-${type}`;
        messageBox.style.display = 'block';
        
        // Auto hide after 3 seconds
        setTimeout(() => {
            messageBox.style.display = 'none';
        }, 3000);
    }
}

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    new ExcelToMarkdownConverter();
});