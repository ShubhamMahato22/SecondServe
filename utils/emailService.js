const nodemailer = require('nodemailer');

// Create transporter for sending emails
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
};

// Send verification email
const sendVerificationEmail = async (user) => {
  try {
    const transporter = createTransporter();
    
    const verificationUrl = `${process.env.FRONTEND_URL}/verify-email/${user.emailVerificationToken}`;
    
    const mailOptions = {
      from: `"SecondServe" <${process.env.SMTP_USER}>`,
      to: user.profile.email,
      subject: 'Verify Your Email - SecondServe',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #4CAF50; color: white; padding: 20px; text-align: center;">
            <h1>Welcome to SecondServe!</h1>
          </div>
          <div style="padding: 20px;">
            <h2>Hello ${user.profile.name},</h2>
            <p>Thank you for registering with SecondServe. To complete your registration, please verify your email address by clicking the button below:</p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="${verificationUrl}" style="background-color: #4CAF50; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Verify Email Address
              </a>
            </div>
            <p>If the button doesn't work, you can copy and paste this link into your browser:</p>
            <p style="word-break: break-all; color: #666;">${verificationUrl}</p>
            <p>This link will expire in 24 hours.</p>
            <p>If you didn't create an account with SecondServe, please ignore this email.</p>
            <p>Best regards,<br>The SecondServe Team</p>
          </div>
          <div style="background-color: #f5f5f5; padding: 20px; text-align: center; color: #666;">
            <p>&copy; 2024 SecondServe. All rights reserved.</p>
          </div>
        </div>
      `
    };
    
    const info = await transporter.sendMail(mailOptions);
    console.log('Verification email sent:', info.messageId);
    return true;
    
  } catch (error) {
    console.error('Error sending verification email:', error);
    return false;
  }
};

// Send password reset email
const sendPasswordResetEmail = async (user, resetToken) => {
  try {
    const transporter = createTransporter();
    
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password/${resetToken}`;
    
    const mailOptions = {
      from: `"SecondServe" <${process.env.SMTP_USER}>`,
      to: user.profile.email,
      subject: 'Password Reset Request - SecondServe',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #FF9800; color: white; padding: 20px; text-align: center;">
            <h1>Password Reset Request</h1>
          </div>
          <div style="padding: 20px;">
            <h2>Hello ${user.profile.name},</h2>
            <p>We received a request to reset your password. Click the button below to create a new password:</p>
            <div style="text-align: center; margin: 30px 0;">
              <a href="${resetUrl}" style="background-color: #FF9800; color: white; padding: 12px 30px; text-decoration: none; border-radius: 5px; display: inline-block;">
                Reset Password
              </a>
            </div>
            <p>If the button doesn't work, you can copy and paste this link into your browser:</p>
            <p style="word-break: break-all; color: #666;">${resetUrl}</p>
            <p>This link will expire in 1 hour.</p>
            <p>If you didn't request a password reset, please ignore this email and your password will remain unchanged.</p>
            <p>Best regards,<br>The SecondServe Team</p>
          </div>
          <div style="background-color: #f5f5f5; padding: 20px; text-align: center; color: #666;">
            <p>&copy; 2024 SecondServe. All rights reserved.</p>
          </div>
        </div>
      `
    };
    
    const info = await transporter.sendMail(mailOptions);
    console.log('Password reset email sent:', info.messageId);
    return true;
    
  } catch (error) {
    console.error('Error sending password reset email:', error);
    return false;
  }
};

// Send order confirmation email
const sendOrderConfirmationEmail = async (user, order) => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: `"SecondServe" <${process.env.SMTP_USER}>`,
      to: user.profile.email,
      subject: `Order Confirmation #${order._id.slice(-8)} - SecondServe`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #4CAF50; color: white; padding: 20px; text-align: center;">
            <h1>Order Confirmed!</h1>
          </div>
          <div style="padding: 20px;">
            <h2>Hello ${user.profile.name},</h2>
            <p>Your order has been confirmed and is being processed. Here are the details:</p>
            <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin: 20px 0;">
              <h3>Order #${order._id.slice(-8)}</h3>
              <p><strong>Total Amount:</strong> $${order.totalAmount.toFixed(2)}</p>
              <p><strong>Status:</strong> ${order.status}</p>
              <p><strong>Order Date:</strong> ${new Date(order.createdAt).toLocaleDateString()}</p>
            </div>
            <p>We'll notify you when your order is ready for pickup or delivery.</p>
            <p>Thank you for choosing SecondServe!</p>
            <p>Best regards,<br>The SecondServe Team</p>
          </div>
          <div style="background-color: #f5f5f5; padding: 20px; text-align: center; color: #666;">
            <p>&copy; 2024 SecondServe. All rights reserved.</p>
          </div>
        </div>
      `
    };
    
    const info = await transporter.sendMail(mailOptions);
    console.log('Order confirmation email sent:', info.messageId);
    return true;
    
  } catch (error) {
    console.error('Error sending order confirmation email:', error);
    return false;
  }
};

// Send order status update email
const sendOrderStatusUpdateEmail = async (user, order, newStatus) => {
  try {
    const transporter = createTransporter();
    
    const statusMessages = {
      'confirmed': 'Your order has been confirmed and is being prepared.',
      'preparing': 'Your order is being prepared.',
      'ready': 'Your order is ready for pickup!',
      'out_for_delivery': 'Your order is out for delivery.',
      'delivered': 'Your order has been delivered.',
      'cancelled': 'Your order has been cancelled.'
    };
    
    const mailOptions = {
      from: `"SecondServe" <${process.env.SMTP_USER}>`,
      to: user.profile.email,
      subject: `Order Status Update #${order._id.slice(-8)} - SecondServe`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #2196F3; color: white; padding: 20px; text-align: center;">
            <h1>Order Status Update</h1>
          </div>
          <div style="padding: 20px;">
            <h2>Hello ${user.profile.name},</h2>
            <p>Your order status has been updated:</p>
            <div style="background-color: #f9f9f9; padding: 15px; border-radius: 5px; margin: 20px 0;">
              <h3>Order #${order._id.slice(-8)}</h3>
              <p><strong>New Status:</strong> ${newStatus}</p>
              <p><strong>Message:</strong> ${statusMessages[newStatus] || 'Your order status has been updated.'}</p>
            </div>
            <p>Thank you for choosing SecondServe!</p>
            <p>Best regards,<br>The SecondServe Team</p>
          </div>
          <div style="background-color: #f5f5f5; padding: 20px; text-align: center; color: #666;">
            <p>&copy; 2024 SecondServe. All rights reserved.</p>
          </div>
        </div>
      `
    };
    
    const info = await transporter.sendMail(mailOptions);
    console.log('Order status update email sent:', info.messageId);
    return true;
    
  } catch (error) {
    console.error('Error sending order status update email:', error);
    return false;
  }
};

// Send welcome email
const sendWelcomeEmail = async (user) => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: `"SecondServe" <${process.env.SMTP_USER}>`,
      to: user.profile.email,
      subject: 'Welcome to SecondServe!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #4CAF50; color: white; padding: 20px; text-align: center;">
            <h1>Welcome to SecondServe!</h1>
          </div>
          <div style="padding: 20px;">
            <h2>Hello ${user.profile.name},</h2>
            <p>Welcome to SecondServe! We're excited to have you join our community.</p>
            <p>With SecondServe, you can:</p>
            <ul>
              <li>Discover fresh food items from local suppliers</li>
              <li>Order food with just a few clicks</li>
              <li>Support local businesses and reduce food waste</li>
              <li>Track your orders in real-time</li>
            </ul>
            <p>Start exploring our platform and discover amazing food options in your area!</p>
            <p>If you have any questions, feel free to reach out to our support team.</p>
            <p>Best regards,<br>The SecondServe Team</p>
          </div>
          <div style="background-color: #f5f5f5; padding: 20px; text-align: center; color: #666;">
            <p>&copy; 2024 SecondServe. All rights reserved.</p>
          </div>
        </div>
      `
    };
    
    const info = await transporter.sendMail(mailOptions);
    console.log('Welcome email sent:', info.messageId);
    return true;
    
  } catch (error) {
    console.error('Error sending welcome email:', error);
    return false;
  }
};

module.exports = {
  sendVerificationEmail,
  sendPasswordResetEmail,
  sendOrderConfirmationEmail,
  sendOrderStatusUpdateEmail,
  sendWelcomeEmail
};
