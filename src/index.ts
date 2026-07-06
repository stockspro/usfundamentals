import axios from "axios";
import { Company, FormatType } from "./types";

export class Usfundamentals {
  baseUrl = "https://api.usfundamentals.com/v1";
  constructor(private token: string, private format: FormatType = "json") {}
  Companies = async (companies: string[] = []): Promise<Company[]> => {
    const companiesString = companies.map((CIK) => CIK.trim()).join(",");
    const { data } = await axios.get(`${this.baseUrl}/companies/xbrl/`, {
      params: {
        token: this.token,
        format: this.format,
        ...(companiesString ? { companies: companiesString } : {}),
      },
    });
    return data;
  };
  Indicators = async () => {
    const { data } = await axios.get(`${this.baseUrl}/v1/indicators/xbrl`, {
      params: {
        token: this.token,
        format: this.format,
      },
    });
    return data;
  };
}
