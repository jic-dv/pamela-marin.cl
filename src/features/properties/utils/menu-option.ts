/** Estilo de las opciones dentro de un FilterMenu. */
export const menuOption = "flex min-h-11 w-full items-center justify-between gap-3 rounded-2xl px-3.5 text-sm transition-colors duration-(--duration-enter)";

export const menuOptionState = (active: boolean) => (active ? "bg-deep font-semibold text-on-deep" : "font-medium hover:bg-sunken");
