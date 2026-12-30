type Lead = {
  id: number;
  name: string;
  email: string;
  phone?: string | null;
  message: string;
  source_page?: string;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function notifyOwner(lead: Lead) {
  const dateTime = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "medium",
  });

  const res = await fetch(
    "https://api.brevo.com/v3/smtp/email",
    {
      method: "POST",
      headers: {
        "api-key": process.env.BREVO_API_KEY as string,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({
        sender: {
                  name: "Website",
                  email: process.env.SENDER_EMAIL,
                },
                to: [{ email: process.env.OWNER_EMAIL }],
                replyTo: {
                  email: lead.email,
                  name: lead.name,
                },
                subject:  `New lead: ${lead.name}`,
                htmlContent: `
                  <h2>New Website Lead</h2>
                  <p><b>Lead Number:</b> ${lead.id}</p>
                  <p><b>Name:</b> ${escapeHtml(lead.name)}</p>
                  <p><b>Email:</b> ${escapeHtml(lead.email)}</p>
                  <p><b>Phone:</b> ${escapeHtml(lead.phone || "Not provided")}</p>
                  <p><b>Message:</b> ${escapeHtml(lead.message)}</p>
                  <p><b>Source Page:</b> ${escapeHtml(lead.source_page || "contact")}</p>
                  <p><b>Date & Time (IST):</b> ${dateTime}</p>
                `,
              }),
            }
          );

          if (!res.ok) {
            throw new Error(
              `Brevo failed: ${res.status} ${await res.text()}`
            );
          }
        }
