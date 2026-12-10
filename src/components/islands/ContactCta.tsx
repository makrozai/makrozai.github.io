import { GlassButton } from '../liquid-glass/glass-button';

interface ContactCtaProps {
  label: string;
  href: string;
}

/**
 * Primary contact call to action. It was a hand-rolled <a> with a blurred
 * pseudo-panel behind it, which is the kind of re-implementation the
 * liquid-glass skill forbids — the button is now a real GlassButton.
 */
export function ContactCta({ label, href }: ContactCtaProps) {
  return (
    <GlassButton
      size="xl"
      material="tinted"
      className="bg-mg-cream text-mg-ink hover:bg-white"
      asChild
    >
      <a href={href}>{label}</a>
    </GlassButton>
  );
}
