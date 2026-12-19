# Digital David WhatsApp Bot V1

A starter WhatsApp Cloud API webhook using Next.js. It automatically replies to incoming text messages with a simple Nigerian conversational-English rules engine.

## Important
- This is a starter, not a deployed or connected bot yet.
- The WhatsApp number must be registered/connected through an eligible adult-managed Meta Business setup.
- Never paste access tokens, app secrets, verification tokens, or private phone details into chat or public code.
- This starter replies to incoming text messages only. It does not send unsolicited bulk messages, add people to groups, or run scheduled follow-ups.
- The STOP response is a basic demonstration. Production opt-out state must be stored in a database and enforced before every message.
- Add persistent message-ID deduplication and durable conversation storage before production use.
- Replies to inbound messages are intended for the active customer-service window. Outside that window, use Meta-approved message templates and follow WhatsApp policy.

## Required environment variables

Copy `.env.example` values into your hosting provider's environment-variable settings. Do not commit a real `.env` file.

- `WHATSAPP_VERIFY_TOKEN`: a secret string you create for webhook verification.
- `WHATSAPP_ACCESS_TOKEN`: Meta-issued access token.
- `WHATSAPP_PHONE_NUMBER_ID`: phone number ID shown in the WhatsApp API setup.
- `META_APP_SECRET`: app secret from the Meta app settings, used to verify webhook signatures.
- `WHATSAPP_GRAPH_VERSION`: the current Graph API version supported by your Meta app, e.g. the version shown in Meta's current API examples.

## Deploy outline

1. Put this project in a private GitHub repository.
2. Import that repository into Vercel.
3. Add all five environment variables in Vercel Project Settings > Environment Variables.
4. Deploy the project.
5. In Meta Developers, configure the WhatsApp webhook callback URL as `https://YOUR-DOMAIN/api/webhook`.
6. Enter the same `WHATSAPP_VERIFY_TOKEN` in Meta.
7. Subscribe the WhatsApp webhook to the `messages` field.
8. Send a test message to the connected test/approved number.

Meta requires a publicly reachable HTTPS webhook. See:
- https://developers.facebook.com/documentation/business-messaging/whatsapp/overview
- https://developers.facebook.com/docs/graph-api/webhooks/getting-started

Vercel environment variable guidance:
- https://vercel.com/docs/environment-variables

## Local development

Requires Node.js and npm on a computer:
```bash
npm install
cp .env.example .env.local
npm run dev
```

Android-only setup can use browser-based GitHub and Vercel dashboards, but editing and debugging a multi-file project is easier with a computer. Do not share secrets with anyone helping you.
