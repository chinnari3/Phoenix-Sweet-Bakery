Task-o
create a new hono project.
Prepare postgresql database and Brevo acount
Created .env files

Task-2
HTTP/1.1 404 Not Found
Content-Type: text/plain; charset=UTF-8
Date: Wed, 30 Dec 2026 02:37:25 GMT
Connection: keep-alive
Keep-Alive: timeout=5
Content-Length: 13

404 Not Found

 Task-3
 - Created public/js/contact.js.
 - Connected the contact form to POST /api/leads using fetch().
 - Prevented page reload on form submission.
 - Added Sending, Success, and Error messages.
 - Added source_page field.
 - Added hidden website honeypot field for spam protection.
 - Tested successful submission (201).
 - Tested error responses (404 and 500).
 - Verified that the form submits without page reload

 Task-4
 - Integrated Brevo transactional email API.
 - Owner receives an email for every saved lead.
 - Email includes lead details, page name, and IST date and time.
 - Added replyTo so the owner can reply directly to the visitor.
 - Updated email_sent to true after successful email delivery.
 - If Brevo fails, the lead remains saved and email_sent stays false.

 Task-5
 - Created public/admin.html.
 - Added protected GET /api/leads route.
 - Added ADMIN_TOKEN authentication.
 - Displayed leads in a table.
 - Added Resend Email button for failed emails.
 - Tested Resend Email successfully.
