import { createClient } from '@convex/js';

export const convex = createClient(process.env.NEXT_PUBLIC_CONVEX_URL!);