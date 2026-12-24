// app/datatable/page.tsx

import { DataTable } from '@/app/ui/_components/DataTable';

// 1. 데이터 타입 정의 / Data Type Definition
interface User {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'User' | 'Guest';
  status: 'Active' | 'Inactive';
}

interface Column<T> {
  header: string;
  accessor: (item: T) => React.ReactNode;
  className?: string;
}

// 2. 샘플 데이터 / Sample data
const users: User[] = [
  { id: 1, name: '2b ', email: '2b@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: '9s', email: '9s@example.com', role: 'User', status: 'Active' },
  { id: 3, name: 'ezio auditore', email: 'ezio@example.com', role: 'Guest', status: 'Inactive' },
];

// 3. 컬럼 정의 (어떤 데이터를 어떤 식으로 보여줄지 결정)
// Column definition (determines what data to display and how to display it)
const columns: Column<User>[] = [
  { header: 'ID', accessor: (user) => <span className="font-mono">{user.id}</span> },
  { header: '이름/name', accessor: (user) => user.name },
  { header: '이메일/email', accessor: (user) => user.email },
  {
    header: '권한/authority',
    accessor: (user) => (
      <span className={`px-2 py-1 rounded-full text-xs ${
        user.role === 'Admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
      }`}>
        {user.role}
      </span>
    )
  },
  {
    header: '상태/Status',
    accessor: (user) => (
      <span className={user.status === 'Active' ? 'text-green-600' : 'text-red-600'}>
        {user.status === 'Active' ? '● Active' : '○ Inactive'}
      </span>
    )
  },
];

export default function UserListPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">사용자 관리/User Management</h1>
      <DataTable data={users} columns={columns} />
    </div>
  );
}
