import React from 'react';
import { Edit2, Trash2 } from 'lucide-react';

const DataTable = ({ columns, data, onEdit, onDelete }) => {
  return (
    <div className="overflow-x-auto bg-surface rounded-xl border border-border">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-border bg-elevated/50">
            {columns.map((col, i) => (
              <th key={i} className="px-6 py-4 text-sm font-semibold text-muted uppercase tracking-wider">
                {col.header}
              </th>
            ))}
            <th className="px-6 py-4 text-sm font-semibold text-muted uppercase tracking-wider text-right">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length + 1} className="px-6 py-8 text-center text-muted">
                No data available
              </td>
            </tr>
          ) : (
            data.map((row, i) => (
              <tr key={row.id || i} className="hover:bg-elevated/30 transition-colors">
                {columns.map((col, j) => (
                  <td key={j} className="px-6 py-4 text-sm whitespace-nowrap">
                    {col.render ? col.render(row) : row[col.accessor]}
                  </td>
                ))}
                <td className="px-6 py-4 text-right whitespace-nowrap space-x-3">
                  <button 
                    onClick={() => onEdit(row)}
                    className="p-2 text-muted hover:text-accent hover:bg-accent/10 rounded-md transition-colors"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => onDelete(row.id)}
                    className="p-2 text-muted hover:text-red-400 hover:bg-red-400/10 rounded-md transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
