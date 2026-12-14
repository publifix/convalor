/**
 * Contenido compartido del sitio. Una sola fuente para Inicio y páginas internas.
 * Todo el copy sigue el Manual de Marca §05: claro, cercano, directo, sólido.
 */
import type { IconName } from '../lib/icons';

export const STEPS = [
  {
    num: '01',
    title: 'Llena tu solicitud',
    desc: 'En línea o por WhatsApp, en minutos. Cuéntanos cuánto necesitas y qué inmueble respalda tu préstamo.',
    short: 'En línea, en minutos.',
    meta: '5 min',
    icon: 'doc' as IconName,
  },
  {
    num: '02',
    title: 'Envía tus documentos',
    desc: 'Todo digital, sin filas. Te confirmamos la lista exacta y un asesor revisa contigo que esté completa.',
    short: 'Todo digital, sin filas.',
    meta: 'Digital',
    icon: 'layers' as IconName,
  },
  {
    num: '03',
    title: 'Recibe tu respuesta',
    desc: 'En máximo 48 horas desde que tus documentos están completos, con condiciones claras antes de firmar.',
    short: 'Respuesta en máximo 48 horas.',
    meta: '48 h',
    icon: 'check' as IconName,
  },
];

export const REQUIREMENTS = [
  'Identificación oficial vigente',
  'Comprobante de domicilio',
  'Documentos de propiedad del inmueble',
  'Datos de contacto y WhatsApp',
];

export const BENEFITS: { title: string; desc: string; icon: IconName }[] = [
  { title: 'Sin los requisitos imposibles del banco', desc: 'El valor de tu inmueble es tu respaldo.', icon: 'shield' },
  { title: 'Condiciones claras', desc: 'Sabes exactamente qué firmas, sin letras chiquitas.', icon: 'doc' },
  { title: 'Respuesta en 48 horas', desc: 'Cuando necesitas liquidez, cada día cuenta.', icon: 'clock' },
  { title: 'Experiencia que respalda', desc: 'Más de 11 años de experiencia en microfinanzas detrás de cada decisión.', icon: 'building' },
  { title: 'Trato humano', desc: 'Acompañamiento directo por WhatsApp en cada paso.', icon: 'chat' },
  { title: 'Solidez', desc: 'Convalor es institución, no financiera de trámite.', icon: 'layers' },
];

export const VALUES = [
  { name: 'Confianza', desc: 'Te decimos lo que firmas antes de que lo firmes.' },
  { name: 'Compromiso', desc: 'Acompañamos tu préstamo de principio a fin.' },
  { name: 'Cercanía', desc: 'Te atiende una persona, no un call center.' },
  { name: 'Agilidad', desc: 'Respuesta en máximo 48 horas.' },
  { name: 'Solidez', desc: 'Más de 11 años de experiencia en microfinanzas.' },
  { name: 'Honestidad', desc: 'Sin letras chiquitas ni promesas de dinero fácil.' },
];

// TODO(convalor): sustituir por testimonios reales con nombre/foto autorizados.
export const TESTIMONIALS = [
  {
    quote: 'Necesitaba capital para mi negocio y no quería esperar meses. Con Convalor, en dos días ya tenía respuesta.',
    detail: 'Cliente · Negocio propio',
    audience: 'negocio',
  },
  {
    quote: 'Resolví una urgencia sin poner en riesgo lo que más me costó construir.',
    detail: 'Cliente · Propietaria',
    audience: 'liquidez',
  },
];

export type FaqCategory = 'Producto' | 'Proceso' | 'Pagos';
export const FAQS: { q: string; a: string; cat: FaqCategory }[] = [
  {
    cat: 'Producto',
    q: '¿Qué es un préstamo con garantía inmobiliaria?',
    a: 'Es un crédito respaldado por el valor de tu propiedad. No la transfieres, la usas como garantía.',
  },
  {
    cat: 'Producto',
    q: '¿Puedo perder mi propiedad?',
    a: 'No por el simple hecho de solicitar el préstamo. La garantía respalda el crédito bajo las condiciones que se firman, no lo transfiere de entrada.',
  },
  {
    cat: 'Producto',
    q: '¿En qué se diferencia de un crédito bancario?',
    a: 'El respaldo es tu inmueble, no solo tu historial. Por eso el proceso es más ágil y con requisitos más simples.',
  },
  { cat: 'Proceso', q: '¿Cuánto tiempo tarda el proceso?', a: 'Máximo 48 horas desde que envías tus documentos completos.' },
  {
    cat: 'Proceso',
    q: '¿Qué documentos necesito?',
    a: 'Identificación oficial, comprobante de domicilio y documentos de propiedad del inmueble. Te confirmamos la lista exacta al iniciar tu solicitud.',
  },
  {
    cat: 'Proceso',
    q: '¿Tengo que ir a una oficina?',
    a: 'No. La solicitud y el envío de documentos son digitales, y un asesor te acompaña por WhatsApp.',
  },
  {
    cat: 'Pagos',
    q: '¿Cómo se calcula mi pago mensual?',
    a: 'Depende del monto solicitado, el plazo elegido y el valor de tu garantía. Usa el simulador para una estimación inmediata.',
  },
  { cat: 'Pagos', q: '¿Puedo liquidar antes de tiempo?', a: 'Sí. Te explicamos las condiciones exactas antes de firmar, sin sorpresas.' },
];

export const SOLUTIONS = {
  negocio: {
    slug: 'negocio',
    label: 'Para tu negocio',
    short: 'Capital para crecer sin esperar al banco.',
    icon: 'briefcase' as IconName,
  },
  liquidez: {
    slug: 'liquidez',
    label: 'Para una necesidad puntual',
    short: 'Liquidez para salud, deudas u oportunidades.',
    icon: 'heart' as IconName,
  },
} as const;
