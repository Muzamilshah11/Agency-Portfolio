import { Resend } from 'resend'

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null

export interface WelcomeEmailData {
  businessName: string
  email: string
  trialEndsAt: Date
  loginUrl: string
}

export interface TrialReminderData {
  businessName: string
  email: string
  daysLeft: number
  upgradeUrl: string
}

export interface PaymentConfirmationData {
  businessName: string
  email: string
  amount: number
  planName: string
  invoiceUrl: string
}

export interface SubscriptionExpiryData {
  businessName: string
  email: string
  daysLeft: number
  renewUrl: string
}

export interface PaymentVerifiedData {
  businessName: string
  email: string
  planName: string
  amount: number
  endDate: Date
}

export const sendWelcomeEmail = async (data: WelcomeEmailData) => {
  if (!resend) {
    console.log('[Email] Resend not configured, skipping welcome email')
    return
  }
  try {
    await resend.emails.send({
      from: 'Distribution Management <noreply@yourdomain.com>',
      to: data.email,
      subject: `Welcome to Distribution Management System!`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #2563eb;">Welcome to Distribution Management System!</h1>
          <p>Hi ${data.businessName},</p>
          <p>Thank you for signing up! Your account has been created successfully.</p>

          <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="margin-top: 0;">🎉 Your 7-Day Free Trial Has Started!</h2>
            <p>Trial ends on: <strong>${data.trialEndsAt.toLocaleDateString()}</strong></p>
            <p>Explore all features with no credit card required.</p>
          </div>

          <a href="${data.loginUrl}" style="display: inline-block; background: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0;">
            Access Your Dashboard
          </a>

          <p>If you have any questions, feel free to reach out to our support team.</p>
          <p>Best regards,<br>Distribution Management Team</p>
        </div>
      `
    })
  } catch (error) {
    console.error('[Email] Failed to send welcome email:', error)
  }
}

export const sendTrialReminderEmail = async (data: TrialReminderData) => {
  if (!resend) {
    console.log('[Email] Resend not configured, skipping trial reminder email')
    return
  }
  try {
    await resend.emails.send({
      from: 'Distribution Management <noreply@yourdomain.com>',
      to: data.email,
      subject: `⏰ ${data.daysLeft} Day${data.daysLeft > 1 ? 's' : ''} Left in Your Trial`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #f59e0b;">Your Trial is Ending Soon!</h1>
          <p>Hi ${data.businessName},</p>
          <p>Your free trial will end in <strong>${data.daysLeft} day${data.daysLeft > 1 ? 's' : ''}</strong>.</p>

          <div style="background: #fef3c7; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="margin-top: 0;">Don't Lose Access!</h2>
            <p>Upgrade now to continue using all features without interruption.</p>
          </div>

          <a href="${data.upgradeUrl}" style="display: inline-block; background: #f59e0b; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0;">
            Upgrade Now
          </a>

          <p>Best regards,<br>Distribution Management Team</p>
        </div>
      `
    })
  } catch (error) {
    console.error('[Email] Failed to send trial reminder:', error)
  }
}

export const sendPaymentConfirmationEmail = async (data: PaymentConfirmationData) => {
  if (!resend) {
    console.log('[Email] Resend not configured, skipping payment confirmation email')
    return
  }
  try {
    await resend.emails.send({
      from: 'Distribution Management <noreply@yourdomain.com>',
      to: data.email,
      subject: `✅ Payment Confirmed - ${data.planName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #10b981;">Payment Confirmed!</h1>
          <p>Hi ${data.businessName},</p>
          <p>We've received your payment. Your subscription is now active!</p>

          <div style="background: #d1fae5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="margin-top: 0;">Payment Details</h2>
            <p><strong>Plan:</strong> ${data.planName}</p>
            <p><strong>Amount:</strong> PKR ${data.amount.toLocaleString()}</p>
          </div>

          <a href="${data.invoiceUrl}" style="display: inline-block; background: #10b981; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0;">
            View Invoice
          </a>

          <p>Thank you for your business!</p>
          <p>Best regards,<br>Distribution Management Team</p>
        </div>
      `
    })
  } catch (error) {
    console.error('[Email] Failed to send payment confirmation:', error)
  }
}

export const sendSubscriptionExpiryEmail = async (data: SubscriptionExpiryData) => {
  if (!resend) {
    console.log('[Email] Resend not configured, skipping expiry email')
    return
  }
  try {
    await resend.emails.send({
      from: 'Distribution Management <noreply@yourdomain.com>',
      to: data.email,
      subject: `⚠️ Subscription Expiring in ${data.daysLeft} Days`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #ef4444;">Subscription Expiring Soon!</h1>
          <p>Hi ${data.businessName},</p>
          <p>Your subscription will expire in <strong>${data.daysLeft} day${data.daysLeft > 1 ? 's' : ''}</strong>.</p>

          <div style="background: #fee2e2; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="margin-top: 0;">Renew Now to Avoid Service Interruption</h2>
            <p>Keep your business running smoothly by renewing your subscription today.</p>
          </div>

          <a href="${data.renewUrl}" style="display: inline-block; background: #ef4444; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 20px 0;">
            Renew Subscription
          </a>

          <p>Best regards,<br>Distribution Management Team</p>
        </div>
      `
    })
  } catch (error) {
    console.error('[Email] Failed to send expiry warning:', error)
  }
}

export const sendPaymentVerifiedEmail = async (data: PaymentVerifiedData) => {
  if (!resend) {
    console.log('[Email] Resend not configured, skipping payment verified email')
    return
  }
  try {
    await resend.emails.send({
      from: 'Distribution Management <noreply@yourdomain.com>',
      to: data.email,
      subject: `✅ Payment Verified - Subscription Activated`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h1 style="color: #10b981;">Payment Verified Successfully!</h1>
          <p>Hi ${data.businessName},</p>
          <p>Great news! Your payment has been verified and your subscription is now active.</p>

          <div style="background: #d1fae5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h2 style="margin-top: 0;">Subscription Details</h2>
            <p><strong>Plan:</strong> ${data.planName}</p>
            <p><strong>Amount:</strong> PKR ${data.amount.toLocaleString()}</p>
            <p><strong>Valid Until:</strong> ${data.endDate.toLocaleDateString()}</p>
          </div>

          <p>You now have full access to all features!</p>
          <p>Best regards,<br>Distribution Management Team</p>
        </div>
      `
    })
  } catch (error) {
    console.error('[Email] Failed to send payment verified email:', error)
  }
}
