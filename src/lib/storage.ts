export type StorageBucket = 'products' | 'assets';

export function storageUrl(bucket: StorageBucket, objectPath: string): string {
  const cleanPath = objectPath.replace(/^\/+/, '');
  return `/__supabase_storage/${bucket}/${cleanPath}`;
}

export function productUrl(objectPath: string): string {
  return storageUrl('products', objectPath);
}

export function assetUrl(objectPath: string): string {
  return storageUrl('assets', objectPath);
}
