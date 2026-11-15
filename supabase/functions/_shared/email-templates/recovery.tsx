/// <reference types="npm:@types/react@18.3.1" />

import * as React from 'npm:react@18.3.1'

import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Text,
} from 'npm:@react-email/components@0.0.22'

interface RecoveryEmailProps {
  siteName: string
  confirmationUrl: string
}

export const RecoveryEmail = ({
  siteName,
  confirmationUrl,
}: RecoveryEmailProps) => (
  <Html lang="en" dir="ltr">
    <Head>
      <style>{darkModeCss}</style>
    </Head>
    <Preview>Reset your password for {siteName}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Text style={{ ...text, fontWeight: 700 }}>GoGovCon</Text>
        <Heading style={h1}>Reset your password</Heading>
        <Text style={text}>
          We received a request to reset your password for {siteName}. Click
          the button below to choose a new password.
        </Text>
        <Button className="dm-btn" style={button} href={confirmationUrl}>
          Reset Password
        </Button>
        <Text style={footer}>
          If you didn't request a password reset, you can safely ignore this
          email. Your password will not be changed.
        </Text>
      </Container>
    </Body>
  </Html>
)

export default RecoveryEmail

const main = { backgroundColor: '#ffffff', fontFamily: 'Montserrat, Arial, sans-serif' }
const container = { padding: '32px 25px', maxWidth: '560px' }
const h1 = {
  fontFamily: 'Playfair Display, Georgia, serif',
  fontStyle: 'italic' as const,
  lineHeight: '1.3',
  fontSize: '22px',
  fontWeight: 'bold' as const,
  color: 'hsl(345, 6%, 13%)',
  margin: '0 0 20px',
}
const text = {
  fontSize: '14px',
  color: 'hsl(345, 4%, 32%)',
  lineHeight: '1.5',
  margin: '0 0 25px',
}
const button = {
  backgroundColor: 'hsl(45, 46%, 49%)',
  color: 'hsl(345, 6%, 13%)',
  fontSize: '14px',
  border: '1px solid hsl(45, 46%, 49%)',
  borderRadius: '8px',
  padding: '12px 20px',
  textDecoration: 'none',
}
const footer = { fontSize: '12px', color: 'hsl(345, 4%, 32%)', margin: '30px 0 0' }
// Rendered as a text child, which React may HTML-escape: keep this CSS free of >, &, and quotes.
const darkModeCss = `
  @media (prefers-color-scheme: dark) {
    .dm-btn { background-color: hsl(45, 46%, 49%) !important; color: hsl(345, 6%, 13%) !important; }
  }
  [data-ogsc] .dm-btn { background-color: hsl(45, 46%, 49%) !important; color: hsl(345, 6%, 13%) !important; }
  [data-ogsb] .dm-btn { background-color: hsl(45, 46%, 49%) !important; color: hsl(345, 6%, 13%) !important; }
`
