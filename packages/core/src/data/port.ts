import type { Attendance, FamilyAccount, Profile, QrToken } from '../domain'

/**
 * Puerto de datos del socio. Hoy lo implementa `sampleData` (datos sintéticos).
 * En S3+ lo implementan funciones que reciben un SupabaseClient y llaman a las
 * RPC `portal_*`; las pantallas no cambian.
 */
export interface PortalData {
  getProfile(): Promise<Profile>
  getAccount(): Promise<FamilyAccount>
  getAttendance(memberId: string): Promise<Attendance>
  /** Emite un QR de vida corta (60 s). */
  issueQr(): Promise<QrToken>
}
