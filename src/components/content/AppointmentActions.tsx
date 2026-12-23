import { Button } from "@/components/ui/Button";

export function AppointmentActions({
  squareBookingUrl,
  appointmentNote,
  requestHref = "/contact/#appointment",
}: {
  squareBookingUrl: string;
  appointmentNote: string;
  requestHref?: string;
}) {
  return (
    <div className="space-y-4">
      <p className="text-sm leading-relaxed text-brand-slate">{appointmentNote}</p>
      <div className="flex flex-wrap gap-3">
        {squareBookingUrl ? (
          <Button href={squareBookingUrl} external size="lg">
            Book Your Appointment
          </Button>
        ) : (
          <Button href={requestHref} size="lg">
            Request an appointment
          </Button>
        )}
      </div>
    </div>
  );
}
