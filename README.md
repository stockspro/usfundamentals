# usfundamentals

TypeScript client for the [usfundamentals.com](https://usfundamentals.com) API.

## Install

This package is not published to npm. Install it directly from source:

```sh
git clone https://github.com/stockspro/usfundamentals.git
cd usfundamentals
npm install
```

## Usage

```ts
import { Usfundamentals } from "./src";

// format defaults to "json"; also accepts "csv"
const client = new Usfundamentals("your-api-token", "json");

// Fetch companies by CIK; omit the array to fetch all companies
const companies = await client.Companies(["320193"]);

// Fetch indicators
const indicators = await client.Indicators();
```

## Scripts

| Script | Description |
| --- | --- |
| `npm run start:debug` | Run `src/index.ts` with nodemon for local development |
| `npm run build` | Compile TypeScript with `tsc` |
| `npm test` | Run the Jest test suite |
| `npm run lint` | Run ESLint |

`npm test` calls the live usfundamentals.com API and requires a `TOKEN`
environment variable (your API token), e.g. via a `.env` file:

```
TOKEN=your-api-token
```
