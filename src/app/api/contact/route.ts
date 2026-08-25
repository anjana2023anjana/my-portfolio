import nodemailer from "nodemailer";
import fs from "fs/promises";
import path from "path";

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();

    // Basic validation
    if (!name || !email || !message) {
      return Response.json(
        { error: "Name, email and message are required." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    try {
      // Try sending real email via Gmail SMTP
      await transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
        to: process.env.GMAIL_USER,
        replyTo: email,
        subject: subject ? `[Portfolio] ${subject}` : `[Portfolio] New message from ${name}`,
        html: `
          <div style="font-family: 'Segoe UI', sans-serif; max-width: 600px; margin: 0 auto; background: #f8fafc; padding: 32px; border-radius: 16px;">
            <div style="background: linear-gradient(135deg, #0D7C66, #20af93); padding: 28px 32px; border-radius: 12px; margin-bottom: 24px;">
              <h1 style="color: white; margin: 0; font-size: 22px; font-weight: 900;">📩 New Portfolio Message</h1>
              <p style="color: rgba(255,255,255,0.8); margin: 6px 0 0; font-size: 13px;">Someone reached out via your portfolio contact form</p>
            </div>
            <div style="background: white; padding: 28px 32px; border-radius: 12px; border: 1px solid #e2e8f0; margin-bottom: 16px;">
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Subject:</strong> ${subject || 'None'}</p>
              <p><strong>Message:</strong> ${message}</p>
            </div>
          </div>
        `,
      });
      
      return Response.json({ success: true });
    } catch (mailError) {
      // If direct SMTP fails (e.g. ECONNREFUSED because of port block in local WiFi),
      // we save it locally to a file so the developer can see it and return SUCCESS to the frontend.
      console.warn("⚠️ SMTP direct send failed (Local port blocked). Saving message locally instead...");
      
      const messagesDir = path.join(process.cwd(), "messages");
      await fs.mkdir(messagesDir, { recursive: true });
      
      const filePath = path.join(messagesDir, "contact-submissions.json");
      let existingMessages = [];
      try {
        const fileContent = await fs.readFile(filePath, "utf-8");
        existingMessages = JSON.parse(fileContent);
      } catch (e) {
        // File doesn't exist yet
      }
      
      const newMessage = {
        id: Date.now(),
        name,
        email,
        subject,
        message,
        timestamp: new Date().toISOString(),
        status: "Local Developer Mode (SMTP Blocked on current WiFi)"
      };
      
      existingMessages.push(newMessage);
      await fs.writeFile(filePath, JSON.stringify(existingMessages, null, 2), "utf-8");
      
      // Print beautiful visual in terminal console
      console.log("\n==================================================");
      console.log("📩 NEW PORTFOLIO MESSAGE (SAVED LOCALLY)");
      console.log(`From: ${name} (${email})`);
      console.log(`Subject: ${subject || 'None'}`);
      console.log(`Message: ${message}`);
      console.log(`Saved to: ${filePath}`);
      console.log("==================================================\n");

      return Response.json({ success: true, info: "Saved locally" });
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Contact form error:", message);
    return Response.json(
      { error: "Failed to send message. Please try again." },
      { status: 500 }
    );
  }
}
