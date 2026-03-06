// app/api/contact/route.ts
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    // ── Nodemailer transporter using Gmail App Password ──────────────────────
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,   // your Gmail address
        pass: process.env.GMAIL_PASS,   // Gmail App Password (not your login password)
      },
    });

    // ── Mail options: FROM you → TO you (me-to-me) ──────────────────────────
    const mailOptions = {
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER, // sends to yourself
      replyTo: email,             // reply goes directly to the visitor
      subject: `📬 New message from ${name} via Portfolio`,
      html: `
        <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0f0f1a; color: #e2e8f0; border-radius: 16px; overflow: hidden; border: 1px solid #2d2d4e;">
          
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #7c3aed, #06b6d4); padding: 32px 36px;">
            <h1 style="margin: 0; font-size: 22px; font-weight: 800; color: #ffffff; letter-spacing: -0.5px;">
              New Portfolio Message
            </h1>
            <p style="margin: 6px 0 0; font-size: 13px; color: rgba(255,255,255,0.75);">
              Someone reached out through your portfolio contact form
            </p>
          </div>

          <!-- Body -->
          <div style="padding: 32px 36px;">
            
            <!-- Sender Info -->
            <div style="background: #1a1a2e; border: 1px solid #2d2d4e; border-radius: 12px; padding: 20px 24px; margin-bottom: 24px;">
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px 0; border-bottom: 1px solid #2d2d4e;">
                    <span style="font-size: 11px; color: #64748b; text-transform: uppercase; letter-spacing: 0.1em;">From</span><br/>
                    <span style="font-size: 15px; font-weight: 600; color: #f1f5f9;">${name}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 8px 0;">
                    <span style="font-size: 11px; color: #64748b; text-transform: uppercase; letter-spacing: 0.1em;">Email</span><br/>
                    <a href="mailto:${email}" style="font-size: 14px; color: #818cf8; text-decoration: none;">${email}</a>
                  </td>
                </tr>
              </table>
            </div>

            <!-- Message -->
            <div style="margin-bottom: 28px;">
              <p style="font-size: 11px; color: #64748b; text-transform: uppercase; letter-spacing: 0.1em; margin: 0 0 10px;">Message</p>
              <div style="background: #1a1a2e; border-left: 3px solid #7c3aed; border-radius: 0 12px 12px 0; padding: 18px 22px;">
                <p style="margin: 0; font-size: 15px; line-height: 1.7; color: #cbd5e1; white-space: pre-wrap;">${message}</p>
              </div>
            </div>

            <!-- Reply CTA -->
            <a href="mailto:${email}?subject=Re: Your message to Aiswarya R's Portfolio"
               style="display: inline-block; background: linear-gradient(135deg, #7c3aed, #06b6d4); color: #ffffff; text-decoration: none; font-size: 14px; font-weight: 600; padding: 12px 28px; border-radius: 50px; letter-spacing: 0.03em;">
              Reply to ${name} →
            </a>
          </div>

          <!-- Footer -->
          <div style="padding: 20px 36px; border-top: 1px solid #2d2d4e; text-align: center;">
            <p style="margin: 0; font-size: 12px; color: #475569;">
              This email was sent from your portfolio contact form at aiswaryar22003@gmail.com
            </p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Nodemailer error:", error);
    return NextResponse.json(
      { error: "Failed to send email. Please try again." },
      { status: 500 }
    );
  }
}