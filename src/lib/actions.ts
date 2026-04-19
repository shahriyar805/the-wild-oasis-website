"use server";

import { revalidatePath } from "next/cache";
import { auth, signIn, signOut } from "./auth";
import { supabase } from "./supabase";
import { getBookings } from "./data-service";
import { redirect } from "next/navigation";
import { ReservationData } from "@/interfaces";

export async function updateGuest(formData: FormData) {
  const session = await auth();

  if (!session) throw new Error("You must be logged in first");

  const nationalId = String(formData.get("nationalId"));
  const x = String(formData.get("nationality"));
  const [nationality, countryFlag] = x.split("%");

  if (!/^[a-zA-Z0-9]{6,12}$/.test(nationalId))
    throw new Error("The national ID you entered is not valid");

  const updatedData = { nationality, nationalId, countryFlag };

  const { error } = await supabase
    .from("guests")
    .update(updatedData)
    .eq("id", String(session.user.guestId))
    .select()
    .single();

  if (error) throw new Error("Guest could not be updated");

  revalidatePath("/account/profile");
}

export async function createReservation(
  reservationData: ReservationData,
  formData: FormData,
) {
  const session = await auth();

  if (!session) throw new Error("You must be logged in first");

  // Object.entries(formData.entries());

  const newBooking = {
    ...reservationData,
    guestId: session.user.guestId,
    numGuests: Number(formData.get("numGuests")),
    observations: String(formData.get("observations")).trim().slice(0, 1000),
    extrasPrice: 0,
    totalPrice: reservationData.cabinPrice,
    isPaid: false,
    hasBreakfast: false,
    status: "unconfirmed",
  };

  const { error } = await supabase.from("bookings").insert([newBooking]);

  if (error) throw new Error("Booking could not be created");

  revalidatePath(`/cabin/${reservationData.cabinId}`);
  redirect("/cabins/thankyou");
}

async function checkReservationAuthErrors(
  bookingId: string,
): Promise<{ success: boolean; message: string }> {
  // Authentication
  const session = await auth();

  if (!session)
    return { success: false, message: "You must be logged in first" };

  // Authorization
  const guestBookings = await getBookings(session.user?.guestId);
  const guestBookingIds = guestBookings.map((booking) => booking.id);
  console.log("bookingId:", bookingId, "typeof bookingId:", typeof bookingId);
  console.log(
    "guestBookingIds:",
    guestBookingIds,
    "typeof guestBookingIds:",
    typeof guestBookingIds,
  );

  if (!guestBookingIds.includes(bookingId))
    return {
      success: false,
      message: "You are not allowed to edit or delete this reservation",
    };

  return {
    success: true,
    message: "Authorized successfully",
  };
}

export async function deleteReservation(
  bookingId: string,
): Promise<{ success: boolean; message: string }> {
  const { success, message } = await checkReservationAuthErrors(bookingId);

  if (!success) return { success, message };

  const { error } = await supabase
    .from("bookings")
    .delete()
    .eq("id", bookingId);

  if (error)
    return { success: false, message: "Your reservation could not be deleted" };

  revalidatePath("/account/reservations");
  return {
    success: true,
    message: "Your reservation was deleted successfully",
  };
}

export async function editReservation(formData: FormData) {
  const bookingId = String(formData.get("bookingId")).trim();
  const { success, message } = await checkReservationAuthErrors(bookingId);

  if (!success) throw new Error(message);

  const numGuests = Number(formData.get("numGuests"));
  const observations = String(formData.get("observations")).slice(0, 1000);

  const { error } = await supabase
    .from("bookings")
    .update({
      numGuests,
      observations,
    })
    .eq("id", Number(bookingId))
    .select()
    .single();

  if (error) throw new Error("Your reservation could not be edited");

  revalidatePath("/account/reservations");
  revalidatePath(`/account/reservations/edit/${bookingId}`);
  redirect("/account/reservations");
}

export async function signInAction() {
  await signIn("google", { redirectTo: "/account" });
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}
