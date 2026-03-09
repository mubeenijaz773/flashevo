import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req) {
  try {
    const { name, email, subject, message } = await req.json();

    // Validation
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Configure transporter
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_SERVER_HOST,
      port: 465,
      secure: true,
      auth: {
        user: process.env.EMAIL_SERVER_USER,
        pass: process.env.EMAIL_SERVER_PASSWORD,
      },
    });

    // Email content
    const mailOptions = {
      from: `"${name}" <${process.env.EMAIL_SERVER_USER}>`,
      to: process.env.CONTACT_EMAIL_RECEIVER,
      subject: `Flashevo - Contact Form: ${subject}`,
      replyTo: email,
      text: `
Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}
      `,
      html: `
        <div style="font-family: sans-serif; color: #1f2937; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 12px; padding: 24px;">
          <h2 style="color: #2563eb; font-size: 24px; font-weight: bold; margin-bottom: 24px; border-bottom: 2px solid #eff6ff; padding-bottom: 12px;">New Contact Form Submission</h2>
          
          <div style="margin-bottom: 12px;">
            <strong style="color: #4b5563; font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em;">From:</strong>
            <p style="margin: 4px 0; font-size: 16px;">${name} (${email})</p>
          </div>
          
          <div style="margin-bottom: 12px;">
            <strong style="color: #4b5563; font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em;">Subject:</strong>
            <p style="margin: 4px 0; font-size: 16px;">${subject}</p>
          </div>
          
          <div style="margin-top: 24px; padding-top: 24px; border-top: 1px solid #f3f4f6;">
            <strong style="color: #4b5563; font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em;">Message:</strong>
            <p style="margin: 8px 0; font-size: 16px; line-height: 1.6; white-space: pre-wrap;">${message}</p>
          </div>
          
          <div style="margin-top: 40px; font-size: 12px; color: #9ca3af; text-align: center;">
            Sent from Flashevo Website
          </div>
        </div>
      `,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: 'Email sent successfully!' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }
}
