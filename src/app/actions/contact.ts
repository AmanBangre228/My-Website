'use server'

import { Resend } from 'resend';

// Make sure to set RESEND_API_KEY in your .env.local file
const resend = new Resend(process.env.RESEND_API_KEY);

export async function submitContactForm(prevState: any, formData: FormData) {
  try {
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;
    const intent = formData.get('intent') as string;

    if (!name || !email || !message) {
      return { error: 'Please fill out all required fields.' };
    }

    const { data, error } = await resend.emails.send({
      from: 'Contact Form <onboarding@resend.dev>', // Resend default testing domain
      to: 'bangreaman2286@gmail.com',
      subject: `New Contact Form Submission: ${intent}`,
      html: `
        <h2>New Message from ${name}</h2>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Intent:</strong> ${intent}</p>
        <hr />
        <h3>Message:</h3>
        <p>${message.replace(/\n/g, '<br/>')}</p>
      `,
    });

    if (error) {
      console.error('Error sending email:', error);
      return { error: 'Failed to send message. Please try again later.' };
    }

    return { success: true, message: 'Message sent successfully!' };
  } catch (error) {
    console.error('Failed to submit contact form:', error);
    return { error: 'An unexpected error occurred. Please try again.' };
  }
}
