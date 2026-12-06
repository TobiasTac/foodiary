import React from 'react';
import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from 'react-email';
import TailwindConfig from '../components/TailwindConfig';

interface IForgotPasswordProps {
  confirmationCode: string;
}

// Cognito's forgot-password codes are valid for 1 hour.
const CODE_EXPIRATION = '1 hora';

export default function ForgotPassword({ confirmationCode }: IForgotPasswordProps) {
  return (
    <TailwindConfig>
      <Html lang="pt-BR" dir="ltr">
        <Head>
          <meta name="color-scheme" content="light" />
          <meta name="supported-color-schemes" content="light" />
          <meta name="format-detection" content="telephone=no, date=no, address=no, email=no" />
        </Head>

        {/* Shown in the inbox list and in the phone's notification: the user can read the code without opening the e-mail. */}
        <Preview>
          {`Seu código foodiary: ${confirmationCode}. Válido por ${CODE_EXPIRATION}.`}
        </Preview>

        <Body className="m-0 bg-foodiary-background px-3 py-8 font-sans">
          <Container className="mx-auto w-full max-w-[480px]">
            {/* Brand: text instead of an image, because many clients block images by default. */}
            <Section className="pb-6 text-center">
              <Text className="m-0 text-[22px] font-bold leading-[28px] tracking-[-0.5px] text-foodiary-green">
                🍏 foodiary
              </Text>
            </Section>

            <Section className="rounded-2xl border border-solid border-foodiary-border bg-white px-6 py-8">
              <Heading
                as="h1"
                className="m-0 text-[24px] font-bold leading-[32px] text-foodiary-text"
              >
                Recupere sua conta
              </Heading>

              <Text className="mb-0 mt-3 text-[16px] leading-[24px] text-foodiary-muted">
                Recebemos um pedido para redefinir a sua senha. Digite o código
                abaixo no app para criar uma nova senha e voltar ao foco 💪
              </Text>

              {/* Code: the only action in the e-mail, so it gets the most visual weight. */}
              <Section className="mt-6 rounded-xl border border-solid border-foodiary-green-border bg-foodiary-green-light px-4 py-5 text-center">
                <Text className="m-0 text-[12px] font-semibold uppercase leading-[16px] tracking-[1px] text-foodiary-green-dark">
                  Código de verificação
                </Text>
                <Text
                  className="mb-0 mt-2 font-mono text-[36px] font-bold leading-[44px] tracking-[8px] text-foodiary-text"
                  aria-label={`Código de verificação: ${confirmationCode.split('').join(' ')}`}
                >
                  {confirmationCode}
                </Text>
                <Text className="mb-0 mt-2 text-[14px] leading-[20px] text-foodiary-muted">
                  Válido por {CODE_EXPIRATION}
                </Text>
              </Section>

              <Text className="mb-0 mt-6 text-[14px] leading-[20px] text-foodiary-muted">
                Toque e segure o código para copiar e cole no app.
              </Text>

              <Hr className="my-6 border-foodiary-border" />

              <Text className="m-0 text-[14px] font-semibold leading-[20px] text-foodiary-text">
                Não foi você?
              </Text>
              <Text className="mb-0 mt-1 text-[14px] leading-[20px] text-foodiary-muted">
                Ignore este e-mail. Sua senha só muda se alguém usar o código
                acima, então sua conta continua segura.
              </Text>

              <Text className="mb-0 mt-4 text-[14px] leading-[20px] text-foodiary-muted">
                <strong className="text-foodiary-text">Não compartilhe este código.</strong>{' '}
                A equipe foodiary nunca vai pedir por ele.
              </Text>
            </Section>

            <Section className="px-6 pt-6 text-center">
              <Text className="m-0 text-[12px] leading-[18px] text-foodiary-subtle">
                Este é um e-mail automático. Por favor, não responda.
              </Text>
              <Text className="mb-0 mt-1 text-[12px] leading-[18px] text-foodiary-subtle">
                © {new Date().getFullYear()} foodiary
              </Text>
            </Section>
          </Container>
        </Body>
      </Html>
    </TailwindConfig>
  );
}

ForgotPassword.PreviewProps = {
  confirmationCode: '336318',
};
