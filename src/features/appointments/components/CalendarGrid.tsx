import { format, addDays, startOfWeek, isSameDay, parseISO, getHours, getMinutes, differenceInMinutes, addHours } from "date-fns";
import { Clock, MapPin, MoreHorizontal, Users, Video } from "lucide-react";

type AppointmentStatus = "confirmed" | "pending" | "cancelled";

interface Appointment {
  id: string;
  patientName: string;
  date: string;
  endDate?: string;
  reason: string;
  status: AppointmentStatus;
  color?: "blue" | "green" | "orange" | "purple";
  type?: "video" | "in-person";
}

interface CalendarGridProps {
  currentDate: Date;
  appointments: Appointment[];
}

const HOURS = Array.from({ length: 11 }, (_, i) => i + 8); // 8 AM to 6 PM

export function CalendarGrid({ currentDate, appointments }: CalendarGridProps) {
  const weekStart = startOfWeek(currentDate, { weekStartsOn: 0 }); // Sunday as start
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  // Calculate position and height based on time
  const getAppointmentStyle = (app: Appointment) => {
    const start = parseISO(app.date);
    let end = app.endDate ? parseISO(app.endDate) : addHours(start, 1); // Default to 1 hour if no end date
    
    // Safety check in case end time is before start time
    if (end < start) {
      end = addHours(start, 1);
    }
    
    const startHour = getHours(start);
    const startMinute = getMinutes(start);
    
    // Offset from 8 AM (start of grid)
    const minutesFromStart = (startHour - 8) * 60 + startMinute;
    const durationMinutes = differenceInMinutes(end, start);
    
    // Grid row height is 120px per hour
    const pixelsPerMinute = 120 / 60; 
    
    const top = minutesFromStart * pixelsPerMinute;
    const height = durationMinutes * pixelsPerMinute;

    return { top: `${top}px`, height: `${height}px` };
  };

  return (
    <div className="w-full bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm flex flex-col h-[800px]">
      
      {/* Calendar Header (Days) */}
      <div className="flex border-b border-stone-200 bg-stone-50/50 relative z-20 shadow-sm">
        {/* Time column spacer */}
        <div className="w-20 shrink-0 border-r border-stone-200 flex items-center justify-center bg-stone-50/80">
        </div>
        
        {/* Days */}
        <div className="flex-1 grid grid-cols-7">
          {days.map((day, i) => {
            const isToday = isSameDay(day, new Date());
            return (
              <div key={i} className="py-4 px-2 text-center border-r border-stone-200 last:border-r-0">
                <div className="text-xs font-medium text-stone-500 mb-1">{format(day, "E")}</div>
                <div className={`text-sm sm:text-lg mx-auto w-8 h-8 flex items-center justify-center rounded-full ${
                  isToday ? "bg-navy-900 text-white font-bold shadow-sm" : "text-navy-900"
                }`}>
                  {format(day, "d")}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Calendar Body */}
      <div className="flex flex-1 overflow-y-auto relative bg-stone-50/30 pt-4">
        
        {/* Time Labels Column */}
        <div className="w-20 shrink-0 border-r border-stone-200 relative z-10 bg-white shadow-[1px_0_2px_rgba(0,0,0,0.02)]">
          {HOURS.map((hour) => (
            <div key={hour} className="h-[120px] relative">
              <span className="absolute top-0 -translate-y-1/2 w-full text-center text-[11px] font-medium text-stone-400 block pr-2">
                {hour === 12 ? "12 PM" : hour > 12 ? `${hour - 12} PM` : `${hour} AM`}
              </span>
            </div>
          ))}
        </div>

        {/* Grid Lines & Appointments */}
        <div 
          className="flex-1 grid grid-cols-7 relative"
          style={{
            backgroundImage: "linear-gradient(to bottom, #f5f5f4 1px, transparent 1px)",
            backgroundSize: "100% 120px",
            minHeight: `${HOURS.length * 120}px`
          }}
        >
          {/* Vertical Day Columns */}
          {days.map((day, dayIndex) => {
            const dayAppointments = appointments.filter(app => isSameDay(parseISO(app.date), day));
            
            return (
              <div key={dayIndex} className="relative border-r border-stone-200/60 last:border-r-0 min-h-full">
                
                {/* Render Appointments for this day */}
                {dayAppointments.map((app) => {
                  const style = getAppointmentStyle(app);
                  
                  return (
                    <div 
                      key={app.id} 
                      className="absolute w-[95%] left-[2.5%] z-10 rounded-lg overflow-hidden transition-all hover:-translate-y-0.5 hover:shadow-md cursor-pointer border border-navy-300 bg-white shadow-sm group"
                      style={style}
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-navy-800" />
                      <div className="w-full h-full p-2 pl-3 flex flex-col group-hover:bg-stone-50">
                        
                        {/* Title */}
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-semibold text-[11px] leading-tight text-navy-900 line-clamp-2">
                            {app.reason}
                          </h4>
                        </div>
                        
                        {/* Time */}
                        <div className="text-[10px] font-medium text-stone-500 mb-auto truncate">
                          {format(parseISO(app.date), "h:mm a")} - {format(app.endDate ? parseISO(app.endDate) : addHours(parseISO(app.date), 1), "h:mm a")}
                        </div>
                        
                        {/* Patient Name */}
                        <div className="mt-1 text-[11px] font-bold text-navy-800 truncate">
                          {app.patientName}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
        
      </div>
    </div>
  );
}
