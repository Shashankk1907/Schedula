"use client";

import { useState, useEffect, useCallback } from "react";
import type { Review } from "@/types/review";
import { getReviews, createReview as apiCreateReview } from "../api/client";

export function useReviews(params: { doctorId?: string; patientId?: string } = {}) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  const fetchReviews = useCallback(async () => {
    try {
      const data = await getReviews(params);
      setReviews(data);
      setStatus("ready");
    } catch {
      setStatus("error");
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.doctorId, params.patientId]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchReviews();
  }, [fetchReviews]);

  const addReview = useCallback(async (payload: {
    appointmentId: string;
    doctorId: string;
    patientId: string;
    rating: number;
    comment: string;
  }) => {
    const review = await apiCreateReview(payload);
    setReviews((prev) => [review, ...prev]);
    return review;
  }, []);

  return { reviews, status, refetch: fetchReviews, addReview };
}
