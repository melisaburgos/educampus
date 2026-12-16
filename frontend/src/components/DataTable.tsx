import type { ReactNode } from 'react'

interface Column<T> {
  header: string
  render: (item: T) => ReactNode
}

interface DataTableProps<T> {
  data: T[]
  columns: Column<T>[]
}

export default function DataTable<T extends { id: number }>({
  data,
  columns,
}: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-100 text-slate-700">
          <tr>
            {columns.map((column) => (
              <th key={column.header} className="px-4 py-3">
                {column.header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="bg-white text-slate-900">
          {data.map((item) => (
            <tr
              key={item.id}
              className="border-t border-slate-200 hover:bg-slate-50"
            >
              {columns.map((column) => (
                <td key={column.header} className="px-4 py-3">
                  {column.render(item)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}