import { NextRequest } from "next/server";
import { store } from "@/lib/mock-data/store";
import type { Review } from "@/types/review";
import { z } from "zod";

const createReviewSchema = z.object({
  appointmentId: z.string().min(1),
  doctorId: z.string().min(1),
  patientId: z.string().min(1),
  rating: z.number().min(1).max(5),
  comment: z.string().min(1),
});

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const doctorId = searchParams.get("doctorId");
  const patientId = searchParams.get("patientId");

  let reviews = [...store.reviews];
  if (doctorId) reviews = reviews.filter((r) => r.doctorId === doctorId);
  if (patientId) reviews = reviews.filter((r) => r.patientId === patientId);

  return Response.json({ data: reviews });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const result = createReviewSchema.safeParse(body);

    if (!result.success) {
      return Response.json({ message: "Invalid review data", code: "VALIDATION_ERROR" }, { status: 400 });
    }

    const newReview: Review = {
      id: "rev-" + Date.now(),
      ...result.data,
      createdAt: new Date().toISOString(),
    };

    store.reviews.push(newReview);
    return Response.json({ data: newReview }, { status: 201 });
  } catch {
    return Response.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
