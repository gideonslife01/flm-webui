// app/ui/_components/DataTable.tsx
//
import React from 'react';

// 컬럼 정의 타입 / Column Definition Type
interface Column<T> {
  header: string;

  // accessor는 데이터를 받아 렌더링할 함수입니다. (예: 이름, 날짜 포맷팅 등)
  // An accessor is a function that receives data and returns a rendered result (e.g., for formatting names, dates, etc.).
  accessor: (item: T) => React.ReactNode;
  className?: string; // 특정 컬럼의 스타일 커스텀 / Customizing the style of a specific column
}

interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
}

export function DataTable<T>({ data, columns }: DataTableProps<T>) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
      <table className="w-full border-collapse text-sm text-left">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            {columns.map((col, index) => (
              <th
                key={index}
                className={`px-4 py-3 font-semibold text-gray-900 ${col.className || ''}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {data.length > 0 ? (
            data.map((item, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-gray-50 transition-colors">
                {columns.map((col, colIndex) => (
                  <td
                    key={colIndex}
                    className={`px-4 py-3 text-gray-700 ${col.className || ''}`}
                  >
                    {col.accessor(item)}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="px-4 py-10 text-center text-gray-500">
                데이터가 없습니다. / There is no data.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
