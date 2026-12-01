import { BottomSheetMenu } from '../ui/_components/navigation/BottomSheetMenu';

export default function BottomSheetPage() {
  return (
    <main className="mx-auto min-h-screen max-w-6xl px-6 py-20">
      <h1 className="mb-2 text-2xl font-bold">Bottom Sheet Menu</h1>
      <p className="mb-8 text-gray-500">
        화면 아래에서 올라오는 메뉴 패널<br />
        A menu panel that slides up from the bottom of the screen
      </p>

     {/** Menu Component */}
      <BottomSheetMenu />
    </main>
  );
}