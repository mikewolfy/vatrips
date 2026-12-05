import { DETAILS as r } from './details-richmond.mjs';
import { DETAILS as v1 } from './details-virginia-1.mjs';
import { DETAILS as v2 } from './details-virginia-2.mjs';
import { DETAILS as b1 } from './details-beyond-1.mjs';
import { DETAILS as b2 } from './details-beyond-2.mjs';
import { DETAILS as more } from './details-more.mjs';

export const DETAILS = { ...r, ...v1, ...v2, ...b1, ...b2, ...more };
