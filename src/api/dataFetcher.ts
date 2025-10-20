import type { CasinoData } from "../types/casino";

export async function getCasinoData(): Promise<CasinoData> {
  const response = await fetch(
    "https://cubeia-code-tests.s3.eu-west-1.amazonaws.com/lobby.json"
  );

  if (!response.ok) {
    throw new Error(`HTTP-fel: ${response.status}`);
  }
  const data = await response.json();

  return data as CasinoData;
}
