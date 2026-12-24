import type { ImageMetadata } from "astro";
import retroLlantas from "./assets/images/propuesta/retro-llantas.jpg";
import retroOruga from "./assets/images/propuesta/retro-oruga.jpg";
import cargadorFrontal from "./assets/images/propuesta/cargador-frontal.jpg";
import minicargador from "./assets/images/propuesta/minicargador.jpg";

export const PHONE = "573103134073";

export const whatsapp = (text: string) =>
  `https://api.whatsapp.com/send?phone=${PHONE}&text=${encodeURIComponent(text)}`;

export const WA_GENERAL = whatsapp(
  "Hola! Me interesa recibir más información sobre el programa como operador de maquinaria pesada"
);

export const nav = [
  { href: "#programa", label: "Programa" },
  { href: "#maquinas", label: "Máquinas" },
  { href: "#certificado", label: "Certificado" },
  { href: "#preguntas", label: "Preguntas" },
];

export const machines: {
  name: string;
  image: ImageMetadata;
  alt: string;
  body: string;
}[] = [
  {
    name: "Retroexcavadora de llantas",
    image: retroLlantas,
    alt: "Retroexcavadora de llantas amarilla con balde frontal y brazo trasero",
    body: "Excava zanjas con el brazo y carga material con el balde frontal.",
  },
  {
    name: "Retroexcavadora de oruga",
    image: retroOruga,
    alt: "Retroexcavadora de oruga excavando en terreno húmedo",
    body: "Para excavaciones profundas y terrenos donde las llantas no agarran.",
  },
  {
    name: "Cargador frontal",
    image: cargadorFrontal,
    alt: "Cargador frontal amarillo con el balde cerca del suelo",
    body: "Mueve grandes volúmenes de tierra, arena o grava y carga volquetas.",
  },
  {
    name: "Minicargador",
    image: minicargador,
    alt: "Operador moviendo grava con un minicargador",
    body: "Compacto y ágil para trabajar en obras con poco espacio.",
  },
];

export const faqs = [
  {
    q: "¿Necesito experiencia previa?",
    a: "No. El programa está pensado para llevarte desde cero hasta operar las cuatro máquinas.",
  },
  {
    q: "¿Cuánto dura el programa?",
    a: "Ocho días, con ocho horas diarias de práctica. En total son 64 horas.",
  },
  {
    q: "¿Qué máquinas aprendo a operar?",
    a: "Retroexcavadora de llantas, retroexcavadora de oruga, cargador frontal y minicargador.",
  },
  {
    q: "¿Puedo tomar el curso de una sola máquina?",
    a: "Sí. Hay un curso especializado para cada una de las cuatro. Escríbenos cuál te interesa y te contamos la duración y el valor.",
  },
  {
    q: "¿Comparto la máquina con otros estudiantes?",
    a: "No. Durante tu proceso, la máquina y el instructor están disponibles solo para ti.",
  },
  {
    q: "¿Qué recibo al terminar?",
    a: "Un carnet y un certificado que te acreditan como operador. Se pueden validar y descargar en el sitio web de CEMAQUI.",
  },
  {
    q: "¿Cuánto cuesta y cuándo puedo empezar?",
    a: "Escríbenos por WhatsApp y te confirmamos el valor vigente, los requisitos y las fechas disponibles.",
  },
  {
    q: "¿Dónde están ubicados?",
    a: "En la vereda Panamá, en Soacha, Cundinamarca. Atendemos de lunes a viernes de 9:00 a. m. a 5:30 p. m. y los sábados de 10:00 a. m. a 2:00 p. m.",
  },
];
