"use client";

import { Guest } from "@/interfaces";
import { updateGuest } from "@/lib/actions";
import React from "react";
import UpdateProfileButton from "./UpdateProfileButton";

interface UpdateProfileFormProps {
  children: React.ReactNode;
  guest: Guest;
}

function UpdateProfileForm({ children, guest }: UpdateProfileFormProps) {
  const { fullName, email, nationalId, countryFlag } = guest;

  const [state, formAction, isPending] = React.useActionState(
    async (_prevState: unknown, formData: FormData) => {
      try {
        await updateGuest(formData);
        return { success: true, message: "Profile updated successfully." };
      } catch (err) {
        return {
          success: false,
          message: err instanceof Error ? err.message : "Something went wrong",
        };
      }
    },
    null, // initial state
  );

  return (
    <form
      action={formAction}
      className="bg-primary-900 flex flex-col gap-6 px-12 py-8 text-lg"
    >
      <div className="space-y-2">
        <label>Full name</label>
        <input
          disabled
          defaultValue={fullName}
          name="fullName"
          className="bg-primary-200 text-primary-800 w-full rounded-sm px-5 py-3 shadow-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <label>Email address</label>
        <input
          disabled
          defaultValue={email}
          name="email"
          className="bg-primary-200 text-primary-800 w-full rounded-sm px-5 py-3 shadow-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="nationality">Where are you from?</label>
          <picture>
            <img
              src={countryFlag}
              alt="Country flag"
              className="h-5 rounded-sm"
            />
          </picture>
        </div>

        {children}
      </div>

      <div className="space-y-2">
        <label htmlFor="nationalID">National ID number</label>
        <input
          name="nationalId"
          defaultValue={nationalId}
          className="bg-primary-200 text-primary-800 w-full rounded-sm px-5 py-3 shadow-sm"
        />
      </div>

      <div className="flex items-center justify-end gap-6">
        <UpdateProfileButton submissionResults={state} isPending={isPending} />
      </div>
    </form>
  );
}

export default UpdateProfileForm;
