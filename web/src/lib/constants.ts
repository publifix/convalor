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

export interface NavItem {
  label: string;
  href: string;
  desc?: string;
  icon?: 'briefcase' | 'heart' | 'coin';
  badge?: string;
  children?: NavItem[];
}

/** Navegación principal del sitio multipágina. */
export const NAV: NavItem[] = [
  { label: 'Cómo funciona', href: withBase('como-funciona') },
  {
    label: 'Soluciones',
    href: withBase('soluciones/negocio'),
    children: [
      {
        label: 'Para tu negocio',
        href: withBase('soluciones/negocio'),
        desc: 'Capital para crecer sin esperar al banco.',
        icon: 'briefcase',
      },
      {
        label: 'Para una necesidad puntual',
        href: withBase('soluciones/liquidez'),
        desc: 'Liquidez para salud, deudas u oportunidades.',
        icon: 'heart',
      },
      {
        label: 'Cripto Convalor',
        href: withBase('cripto'),
        desc: 'Pesos con tus criptomonedas como garantía, sin venderlas.',
        icon: 'coin',
        badge: 'Nuevo',
      },
    ],
  },
  { label: 'Simulador', href: withBase('simulador') },
  { label: 'Blog', href: withBase('blog') },
  { label: 'Nosotros', href: withBase('nosotros') },
  { label: 'Contacto', href: withBase('contacto') },
];

/** Lista plana (footer, mapa del sitio). */
export const NAV_FLAT: NavItem[] = [
  ...NAV.flatMap((item) => item.children ?? [item]),
  { label: 'Preguntas frecuentes', href: withBase('preguntas-frecuentes') },
];

/** Perfiles oficiales confirmados por Convalor (dic 2026). */
export const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://www.facebook.com/prestamoconvalor', icon: 'facebook' },
  { label: 'Instagram', href: 'https://www.instagram.com/prestamoconvalor', icon: 'instagram' },
] as const;

export const SOCIAL_HANDLE = '@prestamoconvalor';
