const API_BASE =
  (typeof import.meta !== 'undefined' && import.meta.env?.PUBLIC_API_URL) ||
  (typeof window !== 'undefined' && window.location.port === '4321'
    ? 'http://localhost:4000/api'
    : '/api');

export interface ProfilePayload {
  displayName?: string;
  email?: string;
  phone?: string;
  municipality?: string;
  educationLevel?: 'primary' | 'middle' | 'high' | 'university';
  cardImage?: string;
  cardBackImage?: string;
  board?: 'main' | 'partner';
  interests: string[];
  skills: string[];
  participationPreferences: string[];
  consent: {
    accepted: true;
    isMinorGuardianConfirmed: boolean;
    policyVersion: string;
  };
}

export interface PublicProfile {
  publicReference: string;
  displayName: string | null;
  email: string | null;
  phone: string | null;
  municipality: string | null;
  educationLevel: string | null;
  interests: string[];
  skills: string[];
  participationPreferences: string[];
  consent: {
    accepted: boolean;
    isMinorGuardianConfirmed: boolean;
    acceptedAt: string;
    policyVersion: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface OpportunityItem {
  _id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  startDate: string;
  registrationUrl: string;
  status: 'open' | 'closing_soon' | 'closed' | 'upcoming';
  createdAt: string;
}

export interface ActivityItem {
  _id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  date: string;
  location: string;
  status: 'upcoming' | 'ongoing' | 'completed';
}

export interface SubmissionPayload {
  type: 'idea' | 'initiative' | 'feedback';
  category: string;
  description: string;
  municipality?: string;
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed with status ${res.status}`);
  }
  return data as T;
}

export const api = {
  health: () => request<{ status: string; database: string }>('/health'),

  createProfile: (payload: ProfilePayload) =>
    request<{ message: string; profile: PublicProfile }>('/profiles', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  getProfile: (reference: string) =>
    request<{ profile: PublicProfile }>(`/profiles/${encodeURIComponent(reference)}`),

  updateProfile: (
    reference: string,
    payload: Partial<Omit<ProfilePayload, 'consent'>>
  ) =>
    request<{ message: string; profile: PublicProfile }>(
      `/profiles/${encodeURIComponent(reference)}`,
      {
        method: 'PATCH',
        body: JSON.stringify(payload),
      }
    ),

  deleteProfile: (reference: string) =>
    request<{ message: string }>(`/profiles/${encodeURIComponent(reference)}`, {
      method: 'DELETE',
    }),

  listOpportunities: (params?: { category?: string; search?: string }) => {
    const qs = new URLSearchParams();
    if (params?.category && params.category !== 'all') qs.set('category', params.category);
    if (params?.search) qs.set('search', params.search);
    const query = qs.toString();
    return request<{ opportunities: OpportunityItem[] }>(
      `/opportunities${query ? `?${query}` : ''}`
    );
  },

  getOpportunity: (id: string) =>
    request<{ opportunity: OpportunityItem }>(`/opportunities/${encodeURIComponent(id)}`),

  listActivities: (params?: { category?: string; status?: string }) => {
    const qs = new URLSearchParams();
    if (params?.category && params.category !== 'all') qs.set('category', params.category);
    if (params?.status && params.status !== 'all') qs.set('status', params.status);
    const query = qs.toString();
    return request<{ activities: ActivityItem[] }>(
      `/activities${query ? `?${query}` : ''}`
    );
  },

  createSubmission: (payload: SubmissionPayload) =>
    request<{
      message: string;
      submission: { referenceCode: string; status: string; createdAt: string };
    }>('/submissions', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
