import assert from 'node:assert/strict';
import test from 'node:test';
import {
	DEFAULT_UPLOAD_CONCURRENCY,
	MAX_UPLOAD_CONCURRENCY,
	MIN_UPLOAD_CONCURRENCY,
	isValidUploadConcurrency,
	normalizeUploadConcurrency,
} from '../src/upload-concurrency.ts';

test('upload concurrency normalization keeps legacy defaults and clamps persisted values', () => {
	assert.equal(DEFAULT_UPLOAD_CONCURRENCY, 3);
	assert.equal(normalizeUploadConcurrency(undefined), DEFAULT_UPLOAD_CONCURRENCY);
	assert.equal(normalizeUploadConcurrency(Number.NaN), DEFAULT_UPLOAD_CONCURRENCY);
	assert.equal(normalizeUploadConcurrency(0), MIN_UPLOAD_CONCURRENCY);
	assert.equal(normalizeUploadConcurrency(2.9), 2);
	assert.equal(normalizeUploadConcurrency(MAX_UPLOAD_CONCURRENCY), MAX_UPLOAD_CONCURRENCY);
	assert.equal(normalizeUploadConcurrency(MAX_UPLOAD_CONCURRENCY + 1), MAX_UPLOAD_CONCURRENCY);
});

test('upload concurrency validation accepts only values in the configured range', () => {
	assert.equal(isValidUploadConcurrency(MIN_UPLOAD_CONCURRENCY), true);
	assert.equal(isValidUploadConcurrency(MAX_UPLOAD_CONCURRENCY), true);
	assert.equal(isValidUploadConcurrency(MIN_UPLOAD_CONCURRENCY - 1), false);
	assert.equal(isValidUploadConcurrency(MAX_UPLOAD_CONCURRENCY + 1), false);
	assert.equal(isValidUploadConcurrency(Number.NaN), false);
});
