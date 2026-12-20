/** Three workers improve large-file throughput without overloading mobile devices. */
export const DEFAULT_UPLOAD_CONCURRENCY = 3;
/** Keep the setting useful on desktop while avoiding excessive mobile requests. */
export const MIN_UPLOAD_CONCURRENCY = 1;
export const MAX_UPLOAD_CONCURRENCY = 8;

export function normalizeUploadConcurrency(value: unknown): number {
	if (typeof value !== 'number' || !Number.isFinite(value)) return DEFAULT_UPLOAD_CONCURRENCY;
	return Math.min(MAX_UPLOAD_CONCURRENCY, Math.max(MIN_UPLOAD_CONCURRENCY, Math.floor(value)));
}

export function isValidUploadConcurrency(value: number): boolean {
	return Number.isFinite(value) && value >= MIN_UPLOAD_CONCURRENCY && value <= MAX_UPLOAD_CONCURRENCY;
}
