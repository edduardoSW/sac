export function demonstracaoPermitida(
  supabaseConfigurado: boolean,
  ambiente = process.env.NODE_ENV,
  demonstracaoPublica = process.env.NEXT_PUBLIC_SAC_DEMO,
): boolean {
  // Previews da Vercel são sempre isolados por localStorage e não recebem
  // credenciais do Supabase; isso permite QA/apresentação sem abrir a demo no
  // domínio de produção por acidente.
  const previewVercel = typeof window !== "undefined" && window.location.hostname.endsWith(".vercel.app");
  return !supabaseConfigurado && (ambiente !== "production" || demonstracaoPublica === "true" || previewVercel);
}
