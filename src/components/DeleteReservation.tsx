"use client";

import { useTransition } from "react";
// import { deleteReservation } from "@/lib/actions";
import { TrashIcon } from "@heroicons/react/24/solid";
import SpinnerMini from "./SpinnerMini";
import toast from "react-hot-toast";

interface DeleteReservationProps {
  bookingId: string;
  onDelete: (
    bookingId: string,
  ) => Promise<{ success: boolean; message: string }>;
}

function DeleteReservation({ bookingId, onDelete }: DeleteReservationProps) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = function () {
    if (confirm("Are you sure you want to delete this reservation?"))
      startTransition(async function () {
        const { success, message } = await onDelete(bookingId);

        if (success) toast.success(message);
        else toast.error(message);
      });
  };

  return (
    <button
      onClick={handleDelete}
      className="group text-primary-300 hover:bg-accent-600 hover:text-primary-900 flex grow cursor-pointer items-center gap-2 px-3 text-xs font-bold uppercase transition-colors"
    >
      {isPending ? (
        <span className="mx-auto">
          <SpinnerMini />
        </span>
      ) : (
        <>
          <TrashIcon className="text-primary-600 group-hover:text-primary-800 h-5 w-5 transition-colors" />
          <span className="mt-1">Delete</span>
        </>
      )}
    </button>
  );
}

export default DeleteReservation;
