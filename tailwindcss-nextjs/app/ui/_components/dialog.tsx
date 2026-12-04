// app/ui/_components/dialog.tsx

'use client';

import { useRef } from 'react';

interface DialogProps {
  onConfirm: () => void;
}

export function Dialog({
  onConfirm,
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  function handleConfirm() {
    onConfirm();
    dialogRef.current?.close();
  }

  return (
    <>
    {/* Button to open the dialog */}
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700"
      >
        삭제하기 / Delete
      </button>

    {/* Dialog component */}
      <dialog
        ref={dialogRef}
        aria-labelledby="delete-dialog-title"
        aria-describedby="delete-dialog-description"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            dialogRef.current?.close();
          }
        }}
        className="fixed left-1/2 top-1/2 m-0 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-6 text-gray-950 shadow-2xl backdrop:bg-black/50"
      >
        <h2 id="delete-dialog-title" className="text-lg font-bold">
          삭제 확인 / Delete Confirmation
        </h2>

        <p id="delete-dialog-description" className="mt-3 text-gray-600">
          정말 삭제할까요? 삭제한 항목은 복구할 수 없습니다.\n
          Are you sure you want to delete this? Deleted items cannot be recovered.
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="rounded-lg border border-gray-300 px-4 py-2 hover:bg-gray-100"
          >
            취소 / Cancel
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
          >
            삭제 / Delete
          </button>
        </div>
      </dialog>
    </>
  );
}