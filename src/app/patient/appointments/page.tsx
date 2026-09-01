import { redirect } from "next/navigation";

export default function PatientAppointmentsRedirect() {
  redirect("/account/appointments");
}
