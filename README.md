# Nasr Abdelaziz Portfolio

## EmailJS contact form setup

The contact form uses `@emailjs/browser` and does not require a backend.

1. Create an account at [EmailJS](https://www.emailjs.com/).
2. Open **Email Services**, add a Gmail service, and connect `aziznasr213@gmail.com`. Complete Google's authorization and copy the generated **Service ID**.
3. Open **Email Templates**, create a template with these variables:
   - `from_name`: the visitor's name
   - `reply_to`: the visitor's email address
   - `subject`: the visitor's subject
   - `message`: the visitor's message

   Configure the template recipient as `aziznasr213@gmail.com`, set **Reply-To** to `{{reply_to}}`, and use a template such as:

   ```text
   From: {{from_name}}
   Reply-To: {{reply_to}}
   Subject: {{subject}}

   {{message}}
   ```

4. Copy the **Template ID** and the public key from **Account > API Keys**.
5. Copy `.env.example` to `.env` locally and replace the example values:

   ```dotenv
   VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
   ```

   Do not add private keys or credentials to source control.

6. Start the site with `npm run dev`, open the contact form, and submit a test message. Verify the Gmail inbox and the sender's `Reply-To` address.
7. For deployment, add the three `VITE_EMAILJS_*` variables to the hosting platform's environment settings, then rebuild and redeploy the site.

The form includes validation, a loading state, error feedback, successful-submission feedback, a submission lock, a honeypot field, and a short timing check. EmailJS account security features such as allowed domains and reCAPTCHA can also be enabled from the EmailJS dashboard for additional spam protection.
