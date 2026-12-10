# Professional contact emails (EmailJS) — 10 minute setup

FormSubmit (the current fallback) always adds "Someone just submitted your form on …" and often lands in Spam.
EmailJS sends **your own branded HTML email through your Gmail**, so it arrives in the inbox.

1. Sign up free at https://www.emailjs.com (200 emails/month free).
2. **Email Services → Add New Service → Gmail** → connect tushar.handysolver@gmail.com. Copy the **Service ID**.
3. **Email Templates → Create New Template** ("Enquiry"):
   - To Email: `tushar.handysolver@gmail.com`
   - Reply To: `{{reply_to}}`
   - Subject: `New TechPro enquiry — {{name}}`
   - Content → **Code editor (</>)** → paste `email-templates/enquiry.html`. Save. Copy the **Template ID**.
4. Create a second template ("Auto reply") — To Email: `{{to_email}}`, Subject: `We received your message — TechPro Industries Inc.`, paste `email-templates/auto-reply.html`. Copy its **Template ID**.
5. **Account → API keys**: copy the **Public Key**.
6. Create `.env.local` (dev) / add to `.env.production` (live build):
   ```
   VITE_EMAILJS_SERVICE_ID=service_xxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxx
   VITE_EMAILJS_REPLY_TEMPLATE_ID=template_yyyy
   VITE_EMAILJS_PUBLIC_KEY=xxxxxxxx
   ```
7. Restart `npm run dev` / run `npm run build`. Submit the form — done.

Notes: when a visitor attaches a file, the form automatically uses the FormSubmit route (EmailJS free plan has no attachments).
