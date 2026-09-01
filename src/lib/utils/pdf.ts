import { jsPDF } from "jspdf";
import "jspdf-autotable";
import type { Appointment } from "@/types/appointment";
import { format, parseISO } from "date-fns";

export function generatePrescriptionPDF(appointment: Appointment) {
  const doc = new jsPDF();
  const patientName = appointment.patient?.name || "Patient";
  const patientAge = appointment.patient?.age ? `${appointment.patient.age}` : "N/A";
  const clinicianName = appointment.clinician || "Dr. Schedula Practitioner";
  const specialty = appointment.specialty || "General Medicine";
  const appointmentDate = appointment.date
    ? format(parseISO(appointment.date), "MMM d, yyyy")
    : format(new Date(), "MMM d, yyyy");

  // Header
  doc.setFontSize(22);
  doc.setTextColor(30, 27, 75); // navy-900
  doc.text("Schedula Clinic", 20, 20);

  doc.setFontSize(10);
  doc.setTextColor(120, 113, 108); // stone-500
  doc.text("123 Health Ave, Wellness City", 20, 28);
  doc.text("Phone: (555) 123-4567", 20, 33);

  // Doctor Info
  doc.setFontSize(14);
  doc.setTextColor(30, 27, 75);
  doc.text(clinicianName, 140, 25);
  doc.setFontSize(10);
  doc.setTextColor(120, 113, 108);
  doc.text(specialty, 140, 31);

  doc.line(20, 40, 190, 40); // Horizontal line

  // Patient Details
  doc.setFontSize(11);
  doc.setTextColor(30, 27, 75);
  doc.text(`Patient: ${patientName}`, 20, 50);
  doc.text(`Age: ${patientAge}`, 20, 57);
  doc.text(`Date: ${appointmentDate}`, 140, 50);
  doc.text(`Consultation: ${appointment.appointmentType || "In-person"}`, 140, 57);

  doc.line(20, 65, 190, 65);

  // Rx Symbol
  doc.setFontSize(28);
  doc.setFont("helvetica", "italic");
  doc.text("Rx", 20, 85);

  // Medicines Table
  const medicines = [
    "Amoxicillin 500mg - 1 tab after meals x 5 days",
    "Paracetamol 500mg - 1 tab PRN for fever",
  ];
  const notes = "Drink plenty of water, complete the course of antibiotics, and rest well.";

  const tableData = medicines.map((med, i) => [i + 1, med]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (doc as any).autoTable({
    startY: 95,
    head: [["#", "Medication & Dosage"]],
    body: tableData,
    theme: "grid",
    headStyles: { fillColor: [30, 27, 75], textColor: 255 },
    styles: { fontSize: 10, cellPadding: 5 },
    columnStyles: { 0: { cellWidth: 15 } },
  });

  // Notes
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const finalY = (doc as any).lastAutoTable.finalY + 15;
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(30, 27, 75);
  doc.text("Doctor's Notes / Advice:", 20, finalY);

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(120, 113, 108);
  const splitNotes = doc.splitTextToSize(notes, 170);
  doc.text(splitNotes, 20, finalY + 8);

  // Signature
  doc.line(140, 250, 190, 250);
  doc.text("Doctor's Signature", 145, 256);

  // Footer
  doc.setFontSize(8);
  doc.text("This is an electronically generated prescription.", 105, 280, { align: "center" });

  // Download PDF
  const sanitizedDate = appointment.date ? appointment.date.replace(/-/g, "") : "date";
  doc.save(`${patientName.replace(/\s+/g, "_")}_Prescription_${sanitizedDate}.pdf`);
}
