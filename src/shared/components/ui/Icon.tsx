import type { IconType } from "react-icons";
import { FaWhatsapp } from "react-icons/fa6";
import { MdVerified } from "react-icons/md";
import {
  LuArrowLeft,
  LuArrowRight,
  LuArrowUp,
  LuArrowUpRight,
  LuBath,
  LuBedDouble,
  LuBuilding2,
  LuHousePlus,
  LuCalendar,
  LuCamera,
  LuCar,
  LuClock,
  LuCheck,
  LuChevronLeft,
  LuChevronRight,
  LuCornerDownRight,
  LuChevronDown,
  LuDownload,
  LuExpand,
  LuExternalLink,
  LuFileText,
  LuEye,
  LuHandshake,
  LuHouse,
  LuKeyRound,
  LuLayoutGrid,
  LuList,
  LuLock,
  LuMail,
  LuMap,
  LuMapPin,
  LuMegaphone,
  LuMessageCircle,
  LuMountain,
  LuPhone,
  LuRuler,
  LuSailboat,
  LuScale,
  LuSearch,
  LuSend,
  LuShare2,
  LuSlidersHorizontal,
  LuSparkles,
  LuSprout,
  LuStore,
  LuTarget,
  LuWallet,
  LuUser,
  LuUsers,
  LuX,
  LuZoomIn,
  LuZoomOut,
} from "react-icons/lu";

/**
 * Punto de uso de react-icons (las redes sociales van en `SocialIcon`). Lucide (`lu`) para la interfaz y Font Awesome
 * 6 solo para WhatsApp, que Lucide no incluye. Los nombres son los del dominio ("casa", "agricola"), no los de la libreria,
 * asi cambiar de set de iconos es editar este archivo.
 */
const ICONS = {
  todas: LuLayoutGrid,
  casa: LuHouse,
  departamento: LuBuilding2,
  terreno: LuMountain,
  agricola: LuSprout,
  campo: LuSprout,
  isla: LuSailboat,
  reservada: LuLock,
  "local-comercial": LuStore,
  cama: LuBedDouble,
  bano: LuBath,
  auto: LuCar,
  superficie: LuRuler,
  pin: LuMapPin,
  whatsapp: FaWhatsapp,
  phone: LuPhone,
  mail: LuMail,
  "arrow-left": LuArrowLeft,
  "arrow-right": LuArrowRight,
  "arrow-up-right": LuArrowUpRight,
  "corner-down-right": LuCornerDownRight,
  close: LuX,
  map: LuMap,
  list: LuList,
  check: LuCheck,
  external: LuExternalLink,
  search: LuSearch,
  handshake: LuHandshake,
  "chevron-down": LuChevronDown,
  users: LuUsers,
  chat: LuMessageCircle,
  wallet: LuWallet,
  "arrow-up": LuArrowUp,
  camera: LuCamera,
  key: LuKeyRound,
  send: LuSend,
  share: LuShare2,
  sparkles: LuSparkles,
  user: LuUser,
  clock: LuClock,
  agency: LuHousePlus,
  verified: MdVerified,
  calendar: LuCalendar,
  "chevron-left": LuChevronLeft,
  "chevron-right": LuChevronRight,
  expand: LuExpand,
  download: LuDownload,
  document: LuFileText,
  "zoom-in": LuZoomIn,
  "zoom-out": LuZoomOut,
  target: LuTarget,
  eye: LuEye,
  megaphone: LuMegaphone,
  sliders: LuSlidersHorizontal,
  scale: LuScale,
} as const satisfies Record<string, IconType>;

export type IconName = keyof typeof ICONS;

type IconProps = { name: IconName; className?: string };

/** Icono decorativo: el nombre accesible lo aporta el texto del control que lo contiene. */
export default function Icon({ name, className = "size-5" }: IconProps) {
  const Component = ICONS[name];
  return <Component aria-hidden="true" focusable="false" className={className} />;
}

export function isIconName(value: string): value is IconName {
  return value in ICONS;
}
