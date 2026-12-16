
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://awrjpywryhxifqhdmsqp.supabase.co';

const SUPABASE_URL = 'https://awrjpywryhxifqhdmsqp.supabase.co';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
