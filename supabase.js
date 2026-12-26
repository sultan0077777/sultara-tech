
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://awrjpywryhxifqhdmsqp.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF3cmpweXdyeWh4aWZxaGRtc3FwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc0MTIzNDksImV4cCI6MjExMjk4ODM0OX0.T1d98zfMACcpDEGOnCkvk3U7UzOCYMoaApSdZ_JCQ2s';

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
