// Figure.test.ts
// Unit tests for the Figure component
import { describe, it, expect } from 'vitest';
import { generateId, aspectRatioToCSS, aspectRatioToPadding, generateCaptionFromFilename, isVideoSrc } from '../types';

describe('types utilities', () => {
  describe('generateId', () => {
    it('generates a deterministic ID', () => {
      const id1 = generateId('fig', 'test content');
      const id2 = generateId('fig', 'test content');
      expect(id1).toBe(id2);
    });

    it('generates different IDs for different content', () => {
      const id1 = generateId('fig', 'content a');
      const id2 = generateId('fig', 'content b');
      expect(id1).not.toBe(id2);
    });

    it('generates different IDs for different prefixes', () => {
      const id1 = generateId('fig', 'same content');
      const id2 = generateId('img', 'same content');
      expect(id1).not.toBe(id2);
    });

    it('includes prefix in the ID', () => {
      const id = generateId('figure', 'test');
      expect(id).toContain('figure-');
    });
  });

  describe('aspectRatioToCSS', () => {
    it('converts 16:9 to CSS format', () => {
      expect(aspectRatioToCSS['16:9']).toBe('16 / 9');
    });

    it('converts 4:3 to CSS format', () => {
      expect(aspectRatioToCSS['4:3']).toBe('4 / 3');
    });

    it('returns auto for auto ratio', () => {
      expect(aspectRatioToCSS['auto']).toBe('auto');
    });

    it('includes all expected ratios', () => {
      const expected = ['16:9', '4:3', '3:2', '1:1', '9:16', '21:9', 'auto'];
      expect(Object.keys(aspectRatioToCSS)).toEqual(expected);
    });
  });

  describe('aspectRatioToPadding', () => {
    it('calculates correct padding for 16:9', () => {
      expect(aspectRatioToPadding['16:9']).toBe('56.25%');
    });

    it('calculates correct padding for 4:3', () => {
      expect(aspectRatioToPadding['4:3']).toBe('75%');
    });

    it('calculates correct padding for 1:1', () => {
      expect(aspectRatioToPadding['1:1']).toBe('100%');
    });

    it('returns 0 for auto', () => {
      expect(aspectRatioToPadding['auto']).toBe('0');
    });
  });

  describe('generateCaptionFromFilename', () => {
    it('converts kebab-case to title case', () => {
      expect(generateCaptionFromFilename('my-image-file.jpg')).toBe('My Image File');
    });

    it('handles simple filenames', () => {
      expect(generateCaptionFromFilename('photo.png')).toBe('Photo');
    });

    it('handles paths', () => {
      expect(generateCaptionFromFilename('/images/folder/my-photo.jpg')).toBe('My Photo');
    });

    it('handles files without extensions', () => {
      expect(generateCaptionFromFilename('image-without-ext')).toBe('Image Without Ext');
    });

    it('handles empty strings', () => {
      expect(generateCaptionFromFilename('')).toBe('');
    });
  });

  describe('isVideoSrc', () => {
    it('detects mp4 files', () => {
      expect(isVideoSrc('video.mp4')).toBe(true);
    });

    it('detects webm files', () => {
      expect(isVideoSrc('video.webm')).toBe(true);
    });

    it('detects YouTube URLs', () => {
      expect(isVideoSrc('https://youtube.com/watch?v=abc123')).toBe(true);
    });

    it('detects youtu.be shortlinks', () => {
      expect(isVideoSrc('https://youtu.be/abc123')).toBe(true);
    });

    it('detects Vimeo URLs', () => {
      expect(isVideoSrc('https://vimeo.com/123456')).toBe(true);
    });

    it('rejects image files', () => {
      expect(isVideoSrc('image.jpg')).toBe(false);
      expect(isVideoSrc('photo.png')).toBe(false);
      expect(isVideoSrc('picture.webp')).toBe(false);
    });

    it('rejects non-media URLs', () => {
      expect(isVideoSrc('https://example.com/page')).toBe(false);
    });
  });
});
