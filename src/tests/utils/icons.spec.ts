import { describe, it, expect } from 'vitest';
import { getIcon, getIconMap, icons } from '../../../src/scripts/utils/icons';

describe('icons utility', () => {
	describe('getIcon', () => {
		it('should return SVG for a valid icon name', () => {
			const result = getIcon('home');
			expect(result).toContain('<svg');
			expect(result).toContain('</svg>');
			expect(result).toContain('http://www.w3.org/2000/svg');
		});

		it('should return non-empty string for valid icon name', () => {
			const result = getIcon('code');
			expect(result).toBeTruthy();
			expect(result.length).toBeGreaterThan(0);
		});

		it('should return empty string for invalid icon name', () => {
			const result = getIcon('nonexistent-icon');
			expect(result).toBe('');
		});

		it('should return empty string for empty string input', () => {
			const result = getIcon('');
			expect(result).toBe('');
		});

		it('should return SVG with correct viewBox for different icons', () => {
			const homeIcon = getIcon('home');
			const codeIcon = getIcon('code');
			
			expect(homeIcon).toContain('viewBox="0 0 24 24"');
			expect(codeIcon).toContain('viewBox="0 0 24 24"');
		});

		it('should return SVG with currentColor for stroke icons', () => {
			const result = getIcon('github');
			expect(result).toContain('stroke="currentColor"');
		});

		it('should handle special characters in icon names gracefully', () => {
			const result = getIcon('invalid@#$%');
			expect(result).toBe('');
		});

		it('should return consistent results for the same icon name', () => {
			const result1 = getIcon('menu');
			const result2 = getIcon('menu');
			expect(result1).toBe(result2);
		});
	});

	describe('getIconMap', () => {
		it('should return a Map instance', () => {
			const result = getIconMap();
			expect(result).toBeInstanceOf(Map);
		});

		it('should contain all icons from the registry', () => {
			const map = getIconMap();
			expect(map.size).toBe(icons.length);
		});

		it('should have correct SVG values for each icon', () => {
			const map = getIconMap();
			
			icons.forEach(icon => {
				expect(map.get(icon.name)).toBe(icon.svg);
			});
		});

		it('should return empty string for non-existent key when using map get', () => {
			const map = getIconMap();
			expect(map.get('does-not-exist')).toBeUndefined();
		});
	});

	describe('icons registry', () => {
		it('should have at least 15 icons defined', () => {
			expect(icons.length).toBeGreaterThanOrEqual(15);
		});

		it('should have unique icon names', () => {
			const names = icons.map(i => i.name);
			const uniqueNames = new Set(names);
			expect(uniqueNames.size).toBe(names.length);
		});

		it('should have all required core icons', () => {
			const requiredIcons = ['home', 'menu', 'close', 'chevron', 'arrow', 'check', 'copy'];
			const availableNames = icons.map(i => i.name);
			
			requiredIcons.forEach(name => {
				expect(availableNames).toContain(name);
			});
		});

		it('should have social media icons', () => {
			const socialIcons = ['github', 'twitter', 'linkedin', 'rss'];
			const availableNames = icons.map(i => i.name);
			
			socialIcons.forEach(name => {
				expect(availableNames).toContain(name);
			});
		});
	});
});
