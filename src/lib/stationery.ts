import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  serverTimestamp,
  increment,
  writeBatch,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage } from './firebase';

// ============================================================
// STATIONERY STORE — products, images, stock & Patna pincode gate
// ============================================================

export const STATIONERY_CATEGORIES = [
  'Pens & Pencils',
  'Copy & Notebooks',
  'A4 Paper & Sheets',
  'Geometry & Scales',
  'Erasers & Sharpeners',
  'Office & Files',
  'Other',
] as const;

export type StationeryProduct = {
  id: string;
  name: string;
  category: string;
  pack_info: string;
  price: number;
  stock: number;
  image_url: string;
  active: boolean;
  created_at: string;
  updated_at: string;
};

export type StationeryOrderItem = {
  product_id: string;
  name: string;
  category: string;
  pack_info: string;
  price: number;
  qty: number;
};

export const STATIONERY_PINCODE_MESSAGE =
  'Sorry! Stationery delivery is currently available only for Patna pin codes (800xxx / 801xxx). Document printing is available pan-India.';

export function isPatnaStationeryPincode(pincode: string): boolean {
  const p = pincode.trim();
  return /^\d{6}$/.test(p) && (p.startsWith('800') || p.startsWith('801'));
}

function tsToString(val: unknown): string {
  if (!val) return new Date().toISOString();
  if (typeof val === 'string') return val;
  if (val instanceof Date) return val.toISOString();
  if (val && typeof val === 'object' && 'seconds' in val) {
    const t = val as { seconds: number; nanoseconds?: number };
    return new Date(t.seconds * 1000).toISOString();
  }
  return new Date().toISOString();
}

function normalizeProduct(data: Record<string, unknown> | undefined, id: string): StationeryProduct | null {
  if (!data) return null;
  const obj: Record<string, unknown> = { ...data, id };
  if (data.created_at) obj.created_at = tsToString(data.created_at);
  if (data.updated_at) obj.updated_at = tsToString(data.updated_at);
  return obj as unknown as StationeryProduct;
}

// ------------------------------------------------------------
// Product CRUD (collection: stationery_products)
// ------------------------------------------------------------

export async function getActiveStationeryProducts(): Promise<StationeryProduct[]> {
  if (!db) return [];
  try {
    const snap = await getDocs(
      query(collection(db, 'stationery_products'), where('active', '==', true))
    );
    return snap.docs
      .map((d) => normalizeProduct(d.data(), d.id))
      .filter((p): p is StationeryProduct => p !== null)
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
  } catch (err) {
    console.error('[Stationery] getActiveStationeryProducts failed:', err);
    return [];
  }
}

export async function getAllStationeryProducts(): Promise<StationeryProduct[]> {
  if (!db) return [];
  try {
    const snap = await getDocs(collection(db, 'stationery_products'));
    return snap.docs
      .map((d) => normalizeProduct(d.data(), d.id))
      .filter((p): p is StationeryProduct => p !== null)
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
  } catch (err) {
    console.error('[Stationery] getAllStationeryProducts failed:', err);
    return [];
  }
}

export async function insertStationeryProduct(
  product: Omit<StationeryProduct, 'id' | 'created_at' | 'updated_at'>
): Promise<string> {
  if (!db) throw new Error('Database is not configured.');
  const refDoc = await addDoc(collection(db, 'stationery_products'), {
    ...product,
    created_at: serverTimestamp(),
    updated_at: serverTimestamp(),
  });
  return refDoc.id;
}

export async function updateStationeryProduct(
  id: string,
  updates: Partial<Omit<StationeryProduct, 'id' | 'created_at'>>
): Promise<void> {
  if (!db) throw new Error('Database is not configured.');
  await updateDoc(doc(db, 'stationery_products', id), {
    ...updates,
    updated_at: serverTimestamp(),
  });
}

export async function deleteStationeryProduct(id: string): Promise<void> {
  if (!db) throw new Error('Database is not configured.');
  await deleteDoc(doc(db, 'stationery_products', id));
}

// ------------------------------------------------------------
// Stock management
// ------------------------------------------------------------

export async function addStationeryStock(id: string, qty: number): Promise<number> {
  if (!db) throw new Error('Database is not configured.');
  const docRef = doc(db, 'stationery_products', id);
  await updateDoc(docRef, { stock: increment(qty), updated_at: serverTimestamp() });
  const snap = await getDoc(docRef);
  return (snap.data()?.stock as number) ?? 0;
}

// Deduct purchased quantities from stock — called after an order is saved
export async function deductStationeryStock(items: StationeryOrderItem[]): Promise<void> {
  if (!db || items.length === 0) return;
  const batch = writeBatch(db);
  for (const item of items) {
    if (!item.product_id || !item.qty) continue;
    batch.update(doc(db, 'stationery_products', item.product_id), {
      stock: increment(-item.qty),
      updated_at: serverTimestamp(),
    });
  }
  await batch.commit();
}

// ------------------------------------------------------------
// Product image upload (Firebase Storage)
// ------------------------------------------------------------

export async function uploadStationeryImage(file: File): Promise<{ path: string; url: string }> {
  if (!storage) throw new Error('File storage is not configured.');
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const path = `stationery/${Date.now()}-${safeName}`;
  const storageRef = ref(storage, path);
  await uploadBytes(storageRef, file, { contentType: file.type || undefined });
  const url = await getDownloadURL(storageRef);
  return { path, url };
}
