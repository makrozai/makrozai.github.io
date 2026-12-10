import { GlassLink } from '../atoms/GlassLink';

interface ContactCtaProps {
  label: string;
  href: string;
}

/** Primary contact call to action, using the shared button material. */
export function ContactCta({ label, href }: ContactCtaProps) {
  return <GlassLink label={label} href={href} variant="solid" />;
}
