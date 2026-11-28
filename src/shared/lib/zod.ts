import { z } from "zod";

// Sin eval: necesario para una CSP sin 'unsafe-eval'.
z.config({ jitless: true });

export { z };
