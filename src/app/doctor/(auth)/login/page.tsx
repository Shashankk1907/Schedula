import { DoctorLoginForm } from "@/features/auth/components/DoctorLoginForm";

export default function DoctorLoginPage() {
  return (
    <div className="min-h-[80vh] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 bg-stone-50">
      <DoctorLoginForm />
    </div>
  );
}
