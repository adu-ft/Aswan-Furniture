const RAW_SUPABASE_URL = (
  import.meta.env?.VITE_SUPABASE_URL as string | undefined
)?.trim();

const SUPABASE_BASE_URL = (
  RAW_SUPABASE_URL || 'https://pnxoqswelandysjvpbpt.supabase.co'
).replace(/\/+$/, '');

export type StorageBucket = 'products' | 'assets';

export function storageUrl(bucket: StorageBucket, objectPath: string): string {
  const cleanPath = objectPath.replace(/^\/+/, '');
  return `${SUPABASE_BASE_URL}/storage/v1/object/public/${bucket}/${cleanPath}`;
}

export function productUrl(objectPath: string): string {
  return storageUrl('products', objectPath);
}

export function assetUrl(objectPath: string): string {
  return storageUrl('assets', objectPath);
}
