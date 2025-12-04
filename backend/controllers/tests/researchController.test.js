import { jest } from '@jest/globals';
import Research from "../../models/research.js";
import {
  getResearch,
  updateResearch,
  deleteSubdocument,
} from "../researchController.js";

const mockRes = () => {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
};

afterEach(() => {
  jest.restoreAllMocks();
});

// getResearch
describe("getResearch", () => {
  it("returns empty arrays when no document exists", async () => {
    jest.spyOn(Research, "findOne").mockReturnValue({
      sort: jest.fn().mockResolvedValue(null),
    });

    const req = {};
    const res = mockRes();

    await getResearch(req, res);

    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        experiences: [],
        publications: [],
        bookChapters: [],
        otherMaterials: [],
        manuscriptsInPreparation: [],
        abstracts: [],
        presentations: [],
      })
    );
  });

  it("returns latest research document when found", async () => {
    const fakeDoc = { _id: "1", experiences: [] };

    jest.spyOn(Research, "findOne").mockReturnValue({
      sort: jest.fn().mockResolvedValue(fakeDoc),
    });

    const req = {};
    const res = mockRes();

    await getResearch(req, res);

    expect(res.json).toHaveBeenCalledWith(fakeDoc);
  });
});


describe("updateResearch", () => {
  it("calls findOneAndUpdate with upsert and returns updated doc", async () => {
    const fakeUpdated = { _id: "1", isPublic: false };
    jest
      .spyOn(Research, "findOneAndUpdate")
      .mockResolvedValue(fakeUpdated);

    const req = { body: { isPublic: false } };
    const res = mockRes();

    await updateResearch(req, res);

    expect(Research.findOneAndUpdate).toHaveBeenCalledWith(
      {},
      { isPublic: false },
      { new: true, upsert: true, runValidators: true }
    );
    expect(res.json).toHaveBeenCalledWith(fakeUpdated);
  });

  it("returns 400 on validation error", async () => {
    const err = new Error("Validation");
    jest
      .spyOn(Research, "findOneAndUpdate")
      .mockRejectedValue(err);

    const req = { body: { isPublic: "not-boolean" } };
    const res = mockRes();

    await updateResearch(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ message: "Validation" });
  });
});

describe("deleteSubdocument", () => {
  it("rejects invalid array name", async () => {
    const req = { params: { arrayName: "badName", id: "123" } };
    const res = mockRes();

    await deleteSubdocument(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({ message: "Invalid array name" });
  });

  it("pulls subdocument from correct array and returns updated doc", async () => {
    const req = { params: { arrayName: "experiences", id: "exp1" } };
    const res = mockRes();
    const fakeUpdated = { _id: "1" };

    jest
      .spyOn(Research, "findOneAndUpdate")
      .mockResolvedValue(fakeUpdated);

    await deleteSubdocument(req, res);

    expect(Research.findOneAndUpdate).toHaveBeenCalledWith(
      {},
      { $pull: { experiences: { _id: "exp1" } } },
      { new: true }
    );
    expect(res.json).toHaveBeenCalledWith(fakeUpdated);
  });

  it("returns 404 when no document found", async () => {
    const req = { params: { arrayName: "experiences", id: "exp1" } };
    const res = mockRes();

    jest
      .spyOn(Research, "findOneAndUpdate")
      .mockResolvedValue(null);

    await deleteSubdocument(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({
      message: "Research data not found or item not found",
    });
  });

});
