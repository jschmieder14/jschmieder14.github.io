import { jest } from '@jest/globals';
import mongoose from "mongoose";
import Research from "../research.js";

describe("Research model", () => {
  it("requires institution, role, dateRange on experiences", async () => {
    const doc = new Research({
      experiences: [
        {
          // institution missing
          role: "RA",
          dateRange: "2024",
        },
      ],
    });

    const err = doc.validateSync();
    expect(err.errors["experiences.0.institution"]).toBeDefined();
    expect(err.errors["experiences.0.role"]).toBeUndefined();
    expect(err.errors["experiences.0.dateRange"]).toBeUndefined();
  });

  it("sets isPublic default true at all levels", () => {
    const doc = new Research({
      experiences: [
        { institution: "Uni", role: "RA", dateRange: "2024" },
      ],
      publications: [
        { institution: "Journal", dateRange: "2024", items: ["Paper"] },
      ],
      presentations: [
        { event: "Conf", title: "Talk", dateRange: "2024" },
      ],
    });

    const err = doc.validateSync();
    expect(err).toBeUndefined();

    expect(doc.isPublic).toBe(true);
    expect(doc.experiences[0].isPublic).toBe(true);
    expect(doc.publications[0].isPublic).toBe(true);
    expect(doc.presentations[0].isPublic).toBe(true);
  });

  afterEach(() => jest.clearAllMocks());
  afterAll(() => jest.restoreAllMocks());

});