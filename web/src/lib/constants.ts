import { withBase } from './url';

export const BRAND = {
  name: 'Convalor',
  tagline: 'Tu Patrimonio. Tu Solución.',
  city: 'Querétaro, México',
};

/**
 * WhatsApp del equipo comercial (confirmado por Convalor, dic 2026: 442 817 2372).
 * Formato wa.me: código de país + número, sin espacios ni signos.
 */
export const WHATSAPP_NUMBER = '524428172372';
export const WHATSAPP_DISPLAY = '442 817 2372';

export const CONTACT = {
  // TODO(convalor): dirección exacta de la oficina — solo se confirmó la ciudad.
  address: 'Querétaro, Qro., México',
  // TODO(convalor): correo de contacto real.
  email: 'hola@convalor.mx',
};

/** Enlaces a secciones de la página de inicio; funcionan desde cualquier página. */
const home = (hash: string) => `${withBase('')}#${hash}`;

export const NAV_LINKS = [
  { label: 'Cómo funciona', href: home('como-funciona') },
  { label: 'Calculadora', href: home('calculadora') },
  { label: 'Nosotros', href: home('nosotros') },
  { label: 'Preguntas', href: home('preguntas-frecuentes') },
  { label: 'Contacto', href: home('contacto') },
] as const;

/** Perfiles oficiales confirmados por Convalor (dic 2026). */
export const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://www.facebook.com/prestamoconvalor', icon: 'facebook' },
  { label: 'Instagram', href: 'https://www.instagram.com/prestamoconvalor', icon: 'instagram' },
] as const;

export const SOCIAL_HANDLE = '@prestamoconvalor';
