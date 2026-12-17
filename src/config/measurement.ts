// IDs cadastrados só depois de revisar a publicação da política e do contêiner.
export const measurement = {
  enabled: false,
  consentVersion: '1',
  googleTagManagerId: '',
  googleAnalyticsId: '',
  googleAdsId: '',
  googleAdsConversionLabel: '',
  searchConsoleVerification: '',
  metaPixelId: '',
  // As UTMs completas permanecem na URL de entrada. Copie aqui apenas combinações
  // neutras aprovadas e use códigos opacos para o dado entregue ao contêiner.
  campaigns: [] as { source: string; medium: string; campaign: string; code: string }[],
};
