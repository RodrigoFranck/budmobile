/**
 * Copy into App Store Connect → App Review Information → Notes.
 * Keep sandbox credentials filled in the ASC form fields separately.
 */
export const APP_STORE_REVIEW_NOTES = `Bud Premium IAP (sandbox)
• Products: premium_mensal_2 (monthly), premium_anual_2 (annual) — available in all App Store territories
• Path: sign in with the demo account → open Conta / Paywall → Assinar o Bud Premium
• Paywall must show real StoreKit prices (not “Planos indisponíveis”). If empty, tap “Tentar de novo”
• Paid Applications Agreement must be Active; both subscriptions Cleared for Sale and attached to this version
• Tax category: Fitness and Health; availability: worldwide (not Brazil-only)

AI third-party consent (Guideline 5.1.1 / 5.1.2)
• This build requires the consent again. After signing in with the demo account, a full-screen gate appears before the home screen
• The screen names the data sent (message text and profile context to OpenAI; voice audio and transcript to ElevenLabs), links to the Privacy Policy, and blocks Continue until the permission toggle is on. Nothing is sent before that
• Privacy Policy: https://falecombud.com.br/legal/privacidade-bud-2026 (names OpenAI and ElevenLabs)
`;

export const APP_STORE_ASC_CHECKLIST = [
  'Agreements, Tax, and Banking → Paid Applications = Active (complete bank/tax if Action Needed)',
  'Subscriptions → Bud. Profundo → premium_mensal_2 / premium_anual_2: price, localization, review screenshot, tax category, availability worldwide (not BRA-only)',
  'Products not stuck in MISSING_METADATA — Ready to Submit / Waiting for Review / Approved',
  'App version page → In-App Purchases / Subscriptions → attach both *_2 products to the submission',
  'Sandbox Apple ID on device → open paywall → real store prices → purchase completes without error alert',
  'Paste APP_STORE_REVIEW_NOTES into App Review Information Notes; fill demo account + password',
  'Confirm Privacy Policy page names OpenAI and ElevenLabs before Submit',
] as const;
