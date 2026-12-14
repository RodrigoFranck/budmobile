import { PRIVACY_POLICY_URL } from '@/constants/healthSafety';

/** Bump when disclosure copy or third parties change — forces re-consent. */
export const AI_THIRD_PARTY_CONSENT_VERSION = 'ai-third-party-2026-12-13';

export const AI_THIRD_PARTY_CONSENT_TITLE = 'Uso de inteligência artificial';

export const AI_THIRD_PARTY_CONSENT_BODY =
  'Para o Bud responder, o texto das suas mensagens e o contexto do perfil necessário para personalizar as respostas são enviados à OpenAI.\n\n' +
  'No modo de voz, o áudio e a transcrição são enviados à ElevenLabs.\n\n' +
  'Esses dados servem só para prestar o serviço a você. Nada é enviado antes da autorização abaixo.';

export const AI_THIRD_PARTY_CONSENT_TOGGLE =
  'Autorizo o envio das minhas conversas à OpenAI e, no modo de voz, à ElevenLabs.';

export const AI_THIRD_PARTY_CONSENT_PRIVACY_LINK = 'Política de Privacidade';

export { PRIVACY_POLICY_URL };

/** Copy ready to paste into falecombud.com.br/legal/privacidade-bud-2026 */
export const AI_THIRD_PARTY_PRIVACY_POLICY_SECTION = `## Processamento com inteligência artificial de terceiros

Para gerar respostas do companheiro emocional e recursos derivados (insights, cartas, sínteses e atividades), o Bud envia o conteúdo das suas conversas e o contexto necessário para personalização ao provedor de modelos de linguagem OpenAI (https://openai.com).

No modo de voz, o áudio e/ou a transcrição da conversa são processados pela ElevenLabs (https://elevenlabs.io) para reconhecimento e síntese de fala.

OpenAI e ElevenLabs processam esses dados para prestar o serviço ao Bud, sob obrigações contratuais de proteção equivalentes às descritas nesta Política.

No cadastro e onboarding, o aplicativo solicita seu consentimento explícito descrevendo quais dados são enviados e a quais provedores, antes de você acessar o app. Sem esse consentimento, o Bud não envia suas mensagens nem o áudio a esses serviços.

Você pode revisar essa informação em Conta e dados e ler sempre a versão atual desta Política.
`;
