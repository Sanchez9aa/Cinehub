import { describe, expect, it } from "vitest";
import {
  calculateAverageRating,
  getRatingDescription,
  validateRating,
} from "@/services/movie-rating";

describe("MovieRatingService", () => {
  describe("validateRating", () => {
    it("should accept valid ratings between 1 and 10", () => {
      expect(validateRating(5)).toBe(true);
      expect(validateRating(1)).toBe(true);
      expect(validateRating(10)).toBe(true);
      expect(validateRating(7.5)).toBe(true);
    });

    it("should reject ratings below 1", () => {
      expect(validateRating(0)).toBe(false);
      expect(validateRating(-1)).toBe(false);
      expect(validateRating(0.5)).toBe(false);
    });

    it("should reject ratings above 10", () => {
      expect(validateRating(11)).toBe(false);
      expect(validateRating(10.1)).toBe(false);
    });

    it("should reject invalid inputs", () => {
      expect(validateRating(NaN)).toBe(false);
      expect(validateRating(Infinity)).toBe(false);
      expect(validateRating(-Infinity)).toBe(false);
    });
  });

  describe("calculateAverageRating", () => {
    it("should calculate correct average for multiple ratings", () => {
      const ratings = [8, 6, 10, 4];
      const average = calculateAverageRating(ratings);
      expect(average).toBe(7);
    });

    it("should return 0 for empty ratings array", () => {
      const average = calculateAverageRating([]);
      expect(average).toBe(0);
    });

    it("should handle single rating", () => {
      const average = calculateAverageRating([8.5]);
      expect(average).toBe(8.5);
    });

    it("should round to one decimal place", () => {
      const ratings = [8.33, 6.67, 9.11];
      const average = calculateAverageRating(ratings);
      expect(average).toBe(8.0); // (8.33 + 6.67 + 9.11) / 3 = 8.037 -> 8.0
    });
  });

  describe("getRatingDescription", () => {
    it('should return "Poor" for ratings 1.0-2.0', () => {
      expect(getRatingDescription(1.0)).toBe("Poor");
      expect(getRatingDescription(1.5)).toBe("Poor");
      expect(getRatingDescription(2.0)).toBe("Poor");
    });

    it('should return "Fair" for ratings 2.1-4.0', () => {
      expect(getRatingDescription(2.1)).toBe("Fair");
      expect(getRatingDescription(3.0)).toBe("Fair");
      expect(getRatingDescription(4.0)).toBe("Fair");
    });

    it('should return "Average" for ratings 4.1-6.0', () => {
      expect(getRatingDescription(4.1)).toBe("Average");
      expect(getRatingDescription(5.0)).toBe("Average");
      expect(getRatingDescription(6.0)).toBe("Average");
    });

    it('should return "Good" for ratings 6.1-8.0', () => {
      expect(getRatingDescription(6.1)).toBe("Good");
      expect(getRatingDescription(7.0)).toBe("Good");
      expect(getRatingDescription(8.0)).toBe("Good");
    });

    it('should return "Excellent" for ratings 8.1-9.5', () => {
      expect(getRatingDescription(8.1)).toBe("Excellent");
      expect(getRatingDescription(9.0)).toBe("Excellent");
      expect(getRatingDescription(9.5)).toBe("Excellent");
    });

    it('should return "Masterpiece" for ratings 9.6-10.0', () => {
      expect(getRatingDescription(9.6)).toBe("Masterpiece");
      expect(getRatingDescription(9.8)).toBe("Masterpiece");
      expect(getRatingDescription(10.0)).toBe("Masterpiece");
    });

    it("should throw error for invalid ratings", () => {
      expect(() => getRatingDescription(0.9)).toThrow("Invalid rating");
      expect(() => getRatingDescription(10.1)).toThrow("Invalid rating");
      expect(() => getRatingDescription(NaN)).toThrow("Invalid rating");
    });
  });
});
