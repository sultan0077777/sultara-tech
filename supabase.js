
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://awrjpywryhxifqhdmsqp.supabase.co';

// Paste your actual Supabase Publishable key between the quotes.
const SUPABASE_PUBLISHABLE_KEY =

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://awrjpywryhxifqhdmsqp.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'PASTE_YOUR_ANON_PUBLIC_KEY_HERE';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
