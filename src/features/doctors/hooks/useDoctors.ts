import { useState, useEffect } from "react";
import type { Doctor } from "@/types/doctor";
import { getDoctors } from "../api/client";


export function useDoctors() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let ignore = false;
    getDoctors()
      .then((data) => {
        if (!ignore) {
          setDoctors(data);
          setStatus("ready");
        }
      })
      .catch(() => {
        if (!ignore) setStatus("error");
      });
      
    return () => { ignore = true; };
  }, []);

  return { doctors, status };
}
