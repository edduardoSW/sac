export function demonstracaoPermitida(
  supabaseConfigurado: boolean,
  ambiente = process.env.NODE_ENV,
  demonstracaoPublica = process.env.NEXT_PUBLIC_SAC_DEMO,
): boolean {
  return !supabaseConfigurado && (ambiente !== "production" || demonstracaoPublica === "true");
}
