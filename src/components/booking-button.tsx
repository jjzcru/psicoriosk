import { CalendarHeart } from "lucide-react";
import type { VariantProps } from "class-variance-authority";
import { buttonVariants } from "@/components/ui/button";
import { useSiteConfig } from "@/components/site-config";
import { bookingCta } from "@/content/site";
import { cn } from "@/lib/utils";

/** Primary call to action: opens the online booking page (BOOKING_URL). */
export function BookingButton({
  className,
  size = "lg",
  variant = "default",
  label = bookingCta.label,
}: {
  className?: string;
  label?: string;
} & VariantProps<typeof buttonVariants>) {
  const config = useSiteConfig();
  return (
    <a
      href={config.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="booking-cta"
      className={cn(buttonVariants({ size, variant }), className)}
    >
      <CalendarHeart aria-hidden="true" />
      {label}
    </a>
  );
}
