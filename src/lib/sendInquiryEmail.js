import { Resend } from "resend";

const TYPE_META = {
  message: {
    label: "New Message",
    subject: "New Form Submission: Message",
  },
  careers: {
    label: "New Career Application",
    subject: "New Form Submission: Careers",
  },
  quote: {
    label: "New Quote Request",
    subject: "New Form Submission: Quote Request",
  },
  supplier: {
    label: "New Supplier Inquiry",
    subject: "New Form Submission: Supplier",
  },
};

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function row(label, value) {
  const text = value == null || String(value).trim() === "" ? "N/A" : String(value);
  return `<p><strong>${escapeHtml(label)}:</strong> ${escapeHtml(text)}</p>`;
}

function buildRows(type, payload = {}) {
  switch (type) {
    case "message":
      return [
        row("Name", payload.name),
        row("Email", payload.email),
        row("Message", payload.message),
      ].join("");
    case "careers":
      return [
        row("Full Name", payload.name),
        row("Email", payload.email),
        row("Role of Interest", payload.role),
        row("Resume File", payload.resumeName),
        row("Cover Note", payload.note),
      ].join("");
    case "quote":
      return [
        row("Name", payload.name),
        row("Email", payload.email),
        row("Commodity", payload.commodity),
        row("Quantity", payload.quantity),
        row("Destination", payload.destination),
        row("Additional Details", payload.details),
      ].join("");
    case "supplier":
      return [
        row("Company Name", payload.company),
        row("Contact Name", payload.contactName),
        row("Email", payload.email),
        row("Location", payload.location),
        row("Products / Commodities", payload.products),
        row("Partnership Details", payload.message),
      ].join("");
    default:
      return Object.entries(payload)
        .map(([key, value]) => row(key, value))
        .join("");
  }
}

function getReplyTo(payload = {}) {
  const email = String(payload.email || "").trim();
  return email || undefined;
}

function getSubjectName(type, payload = {}) {
  if (type === "supplier") {
    return payload.company || payload.contactName || "Website Visitor";
  }
  return payload.name || "Website Visitor";
}

export async function sendInquiryEmail({ type, payload }) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_EMAIL;
  const from =
    process.env.RESEND_FROM || "Website Lead <onboarding@resend.dev>";

  if (!apiKey) {
    console.error("Resend Email Error: Missing RESEND_API_KEY");
    return { ok: false, error: "Missing RESEND_API_KEY" };
  }
  if (!to) {
    console.error("Resend Email Error: Missing NOTIFY_EMAIL");
    return { ok: false, error: "Missing NOTIFY_EMAIL" };
  }

  const meta = TYPE_META[type] || {
    label: "New Inquiry",
    subject: `New Form Submission: ${type || "Inquiry"}`,
  };
  const name = getSubjectName(type, payload);
  const resend = new Resend(apiKey);

  try {
    const { data, error } = await resend.emails.send({
      from,
      to,
      replyTo: getReplyTo(payload),
      subject: `${meta.subject} — ${name}`,
      html: `
        <h3>${escapeHtml(meta.label)}</h3>
        <p><strong>Form type:</strong> ${escapeHtml(type)}</p>
        ${buildRows(type, payload)}
      `,
    });

    if (error) {
      console.error("Resend Email Error:", error);
      return { ok: false, error };
    }

    return { ok: true, data };
  } catch (error) {
    console.error("Resend Email Error:", error);
    return { ok: false, error };
  }
}
