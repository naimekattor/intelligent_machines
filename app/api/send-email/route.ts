import { NextRequest, NextResponse } from "next/server";
import { render } from "@react-email/render";
import { AutoReplyEmail } from "@/components/emails/AutoReplyEmail";
import { AdminNotificationEmail } from "@/components/emails/AdminNotificationEmail";
import nodemailer from "nodemailer";

// REQUIRED for nodemailer
export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message } = await request.json();

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    const timestamp = new Date().toLocaleString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      timeZoneName: "short",
    });

    const company =
      email.split("@")[1]?.split(".")[0]?.toUpperCase() || "Client";

    // Create mail transporter
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT),
      secure: Number(process.env.EMAIL_PORT) === 465,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    // -------------------------
    // Auto-reply Email (Client)
    // -------------------------
    const autoReplyHtml = await render(
      AutoReplyEmail({
        name,
        company,
        subject,
        requirements:
          message.substring(0, 200) +
          (message.length > 200 ? "..." : ""),
      })
    );

    const autoReplyMail = {
      from: `"Intelligent Machines" <${process.env.EMAIL_FROM}>`,
      to: email,
      subject: `✅ We've received your inquiry: ${subject}`,
      html: autoReplyHtml,
      text: `
Hi ${name},

Thank you for contacting Intelligent Machines!

We’ve received your inquiry regarding "${subject}" and our team is currently reviewing your requirements.

Summary:
- Subject: ${subject}
- Message: ${message.substring(0, 200)}${message.length > 200 ? "..." : ""}

What happens next?
• Initial project assessment
• Solution proposal
• Timeline estimate
• Pricing discussion

We’ll get back to you within 24 hours.

Best regards,
Intelligent Machines Team
${process.env.EMAIL_COMPANY_WEBSITE}
      `,
    };

    // -------------------------
    // Admin Notification Email
    // -------------------------
    const adminNotificationHtml = await render(
      AdminNotificationEmail({
        name,
        email,
        company,
        subject,
        message,
        timestamp,
      })
    );

    const adminMail = {
      from: `"Website Contact Form" <${process.env.EMAIL_FROM}>`,
      to: process.env.EMAIL_FROM,
      replyTo: email,
      subject: `🚨 New Lead: ${subject} — ${name}`,
      html: adminNotificationHtml,
      text: `
NEW CONTACT FORM SUBMISSION

Name: ${name}
Email: ${email}
Company: ${company}
Subject: ${subject}
Submitted: ${timestamp}

Message:
${message}

---
Automated notification from your website.
      `,
    };

    // Send both emails
    await Promise.all([
      transporter.sendMail(autoReplyMail),
      transporter.sendMail(adminMail),
    ]);

    return NextResponse.json(
      {
        success: true,
        message: "Email sent successfully. Please check your inbox.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Email sending error:", error);

    return NextResponse.json(
      {
        error: "Failed to send email",
        details:
          error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
