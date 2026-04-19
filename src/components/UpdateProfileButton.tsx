// import { useFormStatus } from "react-dom";

import { useEffect } from "react";
import toast from "react-hot-toast";

interface UpdateProfileButtonProps {
  submissionResults: {
    success: boolean;
    message: string;
  } | null;
  isPending: boolean;
}

function UpdateProfileButton({
  submissionResults,
  isPending,
}: UpdateProfileButtonProps) {
  // const { pending } = useFormStatus();

  useEffect(
    function () {
      if (submissionResults === null) return; // initial render → skip

      if (submissionResults.success) {
        toast.success(submissionResults.message);
        // Optional: router.refresh() still here if needed
      } else {
        toast.error(submissionResults.message);
      }
    },
    [submissionResults],
  );

  return (
    <button
      className="bg-accent-500 text-primary-800 hover:bg-accent-600 cursor-pointer px-8 py-4 font-semibold transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300"
      disabled={isPending}
    >
      {isPending ? "Updating..." : "Update profile"}
    </button>
  );
}

export default UpdateProfileButton;
