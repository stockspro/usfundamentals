import axios from "axios";
import { Usfundamentals } from "../src";

jest.mock("axios");
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("query param building", () => {
  beforeEach(() => {
    mockedAxios.get.mockResolvedValue({ data: [] });
  });

  test("Companies sends token, format, and joined CIKs as params", async () => {
    const c = new Usfundamentals("my-token", "json");
    await c.Companies(["320193", "789019"]);

    expect(mockedAxios.get).toHaveBeenCalledWith(
      "https://api.usfundamentals.com/v1/companies/xbrl/",
      {
        params: {
          token: "my-token",
          format: "json",
          companies: "320193,789019",
        },
      }
    );
  });

  test("Companies omits the companies param when none are given", async () => {
    const c = new Usfundamentals("my-token", "json");
    await c.Companies();

    expect(mockedAxios.get).toHaveBeenCalledWith(
      "https://api.usfundamentals.com/v1/companies/xbrl/",
      {
        params: {
          token: "my-token",
          format: "json",
        },
      }
    );
  });
});
