import { DoctorRegisterForm } from "@/features/auth/components/DoctorRegisterForm";

export default function DoctorRegisterPage() {
  return (
    <div className="min-h-[80vh] flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 bg-stone-50">
      <DoctorRegisterForm />
    </div>
  );
}
