import { useState } from 'react';

function DataGrid({ data, columns, onRowClick }) {
    const [sortKey, setSortKey] = useState(null);
    const [sortDirection, setSortDirection] = useState(null);

    const handleHeaderClick = (key) => {
        if (sortKey === key) {
            if (sortDirection === 'asc') {
                setSortDirection('desc');
            } else if (sortDirection === 'desc') {
                setSortKey(null);
                setSortDirection(null);
            }
        } else {
            setSortKey(key);
            setSortDirection('asc');
        }
    };

    const sortedData = [...data].sort((a, b) => {
        if (!sortKey) return 0;

        const valA = a[sortKey];
        const valB = b[sortKey];

        // Handle cases where values might be null or undefined for robust sorting
        if (valA == null) return 1;
        if (valB == null) return -1;

        if (valA < valB) {
            return sortDirection === 'asc' ? -1 : 1;
        }
        if (valA > valB) {
            return sortDirection === 'asc' ? 1 : -1;
        }
        return 0;
    });

    // Check for empty data BEFORE the main return
    if (!data || data.length === 0) {
        return <p className="no-data-message">No data to display</p>;
    }

    // ONLY ONE return statement for the main component render
    return (
        <table>
            <thead>
            <tr>
                {columns.map((column) => (
                    <th
                        key={column.key}
                        onClick={() => column.sortable && handleHeaderClick(column.key)}
                        style={{ cursor: column.sortable ? 'pointer' : 'default' }}
                    >
                        {column.header}
                        {sortKey === column.key && (
                            <span>{sortDirection === 'asc' ? ' ▲' : ' ▼'}</span>
                        )}
                    </th>
                ))}
            </tr>
            </thead>
            <tbody>
            {sortedData.map((row, rowIndex) => (
                <tr key={rowIndex} onClick={() => onRowClick && onRowClick(row, rowIndex)}>
                    {columns.map((column) => (
                        <td key={column.key}>
                            {column.render ? column.render(row[column.key], row) : (row[column.key] ?? '—')}
                        </td>
                    ))}
                </tr>
            ))}
            </tbody>
        </table>
    );
}

export default DataGrid;
