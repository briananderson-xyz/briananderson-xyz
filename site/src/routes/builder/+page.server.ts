import { loadHomepage } from "$lib/server/homepage";

export const prerender = true;

export const load = () => loadHomepage("builder");
