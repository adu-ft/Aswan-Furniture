const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env
  .VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

export interface LeadSubmissionResult {
  savedToSupabase: boolean;
  errorCode?: string;
}

export interface CustomerLead {
  id: string;
  name: string | null;
  phone: string;
  source: string;
  page_url: string | null;
  created_at: string;
}

export interface AdminCredentials {
  username: string;
  password: string;
}

function getSupabaseConfig(): { url: string; key: string } {
  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    throw new Error(
      'Missing VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY in .env.'
    );
  }
  return { url: SUPABASE_URL, key: SUPABASE_PUBLISHABLE_KEY };
}

export async function saveCustomerLead(
  phone: string,
  source: 'welcome_popup' | 'custom_studio' = 'welcome_popup',
  name?: string
): Promise<LeadSubmissionResult> {
  const normalizedPhone = phone.replace(/\D/g, '').slice(-10);
  const normalizedName = name?.trim() || null;

  if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
    console.warn(
      '[Aswan Leads] Missing VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY in .env.'
    );
    return { savedToSupabase: false, errorCode: 'MISSING_CONFIG' };
  }

  try {
    const response = await fetch(`${SUPABASE_URL}/rest/v1/customer_leads`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_PUBLISHABLE_KEY,
        Authorization: `Bearer ${SUPABASE_PUBLISHABLE_KEY}`,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        name: normalizedName,
        phone: `+91${normalizedPhone}`,
        source,
        page_url: typeof window !== 'undefined' ? window.location.href : null,
      }),
    });

    if (response.ok) {
      return { savedToSupabase: true };
    }

    const bodyText = await response.text().catch(() => '');
    console.warn(
      `[Aswan Leads] Supabase returned ${response.status}. Ensure supabase/schema.sql has been executed in Supabase SQL Editor.`,
      bodyText
    );
    return { savedToSupabase: false, errorCode: `HTTP_${response.status}` };
  } catch (error) {
    console.warn('[Aswan Leads] Network error submitting lead to Supabase:', error);
    return { savedToSupabase: false, errorCode: 'NETWORK_ERROR' };
  }
}

export async function fetchAdminLeads(
  username: string,
  password: string
): Promise<CustomerLead[]> {
  const { url, key } = getSupabaseConfig();
  const response = await fetch(`${url}/rest/v1/rpc/admin_get_leads`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: key,
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      p_username: username.trim(),
      p_password: password,
    }),
  });

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as
      | { message?: string; code?: string }
      | null;
    if (
      response.status === 401 ||
      response.status === 403 ||
      body?.code === '42501' ||
      body?.message?.toLowerCase().includes('invalid username or password')
    ) {
      throw new Error('Invalid username or password.');
    }
    throw new Error(body?.message || `Failed to load leads (${response.status}).`);
  }

  return (await response.json()) as CustomerLead[];
}
