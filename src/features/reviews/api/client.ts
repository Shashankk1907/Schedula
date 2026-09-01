import type { Review } from "@/types/review";

export async function getReviews(params: { doctorId?: string; patientId?: string }): Promise<Review[]> {
  const query = new URLSearchParams();
  if (params.doctorId) query.set("doctorId", params.doctorId);
  if (params.patientId) query.set("patientId", params.patientId);

  const res = await fetch(`/api/reviews?${query}`);
  if (!res.ok) throw new Error("Failed to load reviews");
  const body = await res.json();
  return body.data;
}

export async function createReview(payload: {
  appointmentId: string;
  doctorId: string;
  patientId: string;
  rating: number;
  comment: string;
}): Promise<Review> {
  const res = await fetch("/api/reviews", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => null);
    throw new Error(err?.message || "Failed to submit review");
  }
  const body = await res.json();
  return body.data;
}
