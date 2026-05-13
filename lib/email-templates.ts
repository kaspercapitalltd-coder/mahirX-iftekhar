const LOGO_URL = 'https://i.ibb.co/6RLfV89R/EMAIL-LOGO-NEW.png'; // Updated or same logo

const sharedStyles = `
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;500;700&display=swap');
    
    body {
      background-color: #050505;
      color: #E5E7EB;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      margin: 0;
      padding: 0;
      -webkit-font-smoothing: antialiased;
    }
    .wrapper {
      background-color: #050505;
      width: 100%;
      padding: 40px 0;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      padding: 0 20px;
    }
    .header {
      text-align: center;
      margin-bottom: 50px;
    }
    .logo-text {
      color: #FFFFFF;
      font-family: 'Playfair Display', serif;
      font-size: 28px;
      font-weight: 700;
      letter-spacing: -0.02em;
      text-transform: uppercase;
    }
    .logo-accent {
      color: #C9A84C;
    }
    .main-card {
      background-color: #0A0A0B;
      border: 1px solid #1F1F21;
      border-top: 4px solid #C9A84C;
      border-radius: 12px;
      padding: 50px;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
    }
    h1 {
      color: #FFFFFF;
      font-family: 'Playfair Display', Georgia, serif;
      font-size: 32px;
      margin-top: 0;
      margin-bottom: 24px;
      font-weight: 700;
      line-height: 1.2;
      letter-spacing: -0.01em;
    }
    p {
      color: #9CA3AF;
      font-size: 16px;
      line-height: 1.7;
      margin-top: 0;
      margin-bottom: 24px;
    }
    .btn-container {
      text-align: center;
      margin: 40px 0;
    }
    .btn {
      display: inline-block;
      background: linear-gradient(135deg, #C9A84C 0%, #E8C96D 50%, #C9A84C 100%);
      color: #000000 !important;
      font-weight: 800;
      text-decoration: none;
      padding: 18px 40px;
      border-radius: 8px;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      font-size: 13px;
      box-shadow: 0 10px 20px rgba(201, 168, 76, 0.2);
    }
    .stats-box {
      background-color: #0D0D0E;
      border: 1px solid #1F1F21;
      border-radius: 8px;
      padding: 24px;
      margin: 32px 0;
    }
    .stat-row {
      margin-bottom: 16px;
      border-bottom: 1px solid #1F1F21;
      padding-bottom: 12px;
    }
    .stat-row:last-child {
      margin-bottom: 0;
      border-bottom: none;
      padding-bottom: 0;
    }
    .stat-label {
      color: #6B7280;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      font-weight: 700;
      display: block;
      margin-bottom: 4px;
    }
    .stat-value {
      color: #FFFFFF;
      font-size: 16px;
      font-weight: 600;
    }
    .stat-value.gold {
      color: #C9A84C;
    }
    .stat-value.green {
      color: #10B981;
    }
    .footer {
      text-align: center;
      margin-top: 50px;
      padding-top: 30px;
      border-top: 1px solid #1F1F21;
    }
    .footer-text {
      font-size: 12px;
      color: #4B5563;
      line-height: 1.8;
      margin-bottom: 15px;
    }
    .disclaimer {
      font-size: 10px;
      color: #374151;
      padding: 0 40px;
      font-style: italic;
    }
    .social-link {
       color: #C9A84C;
       text-decoration: none;
       margin: 0 10px;
       font-weight: 700;
       font-size: 11px;
       text-transform: uppercase;
    }
  </style>
`;

const getBaseTemplate = (title: string, bodyContent: string) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  ${sharedStyles}
</head>
<body>
  <div class="wrapper">
    <div class="container">
      <div class="header">
        <div class="logo-text">THE CAPITAL <span class="logo-accent">GURU</span></div>
      </div>
      <div class="main-card">
        ${bodyContent}
      </div>
      <div class="footer">
        <div style="margin-bottom: 20px;">
          <a href="https://thecapitalguru.in/dashboard" class="social-link">Terminal</a>
          <a href="#" class="social-link">Telegram</a>
          <a href="mailto:support@thecapitalguru.in" class="social-link">Support</a>
        </div>
        <p class="footer-text">
          © ${new Date().getFullYear()} The Capital Guru. All rights reserved.<br>
          Institutional-Grade Trading Intelligence for the Indian F&O Markets.
        </p>
        <p class="disclaimer">
          The Capital Guru is not SEBI-registered. All signals, analysis, and materials are for educational and informational purposes only. Trading options involves significant risk of loss and is not suitable for all investors.
        </p>
      </div>
    </div>
  </div>
</body>
</html>
`;

export const getWelcomeEmailTemplate = () => {
  return getBaseTemplate(
    'Transmission: System Orientation - The Capital Guru',
    `
    <h1>Welcome to the institutional circle.</h1>
    <p>Your strategic account has been successfully initialized in the Capital Guru terminal.</p>
    <p>You have joined an elite group of Indian F&O traders who prioritize data over noise and precision over hype.</p>
    
    <div class="stats-box">
      <div class="stat-row">
        <span class="stat-label">Access Level</span>
        <span class="stat-value">Standard Strategist</span>
      </div>
      <div class="stat-row">
        <span class="stat-label">Terminal Status</span>
        <span class="stat-value green">Ready for Deployment</span>
      </div>
    </div>

    <p>To unlock real-time institutional signals, navigate to the verification desk and secure your subscription.</p>
    
    <div class="btn-container">
      <a href="https://thecapitalguru.in/dashboard" class="btn">Launch Terminal</a>
    </div>

    <p style="text-align: center; font-size: 13px;">Welcome to high-conviction trading.</p>
    `
  );
};

export const getPaymentReceivedTemplate = (plan: string, utr: string) => {
  return getBaseTemplate(
    'Transmission: Payment Verification Pending - The Capital Guru',
    `
    <h1>Intel Verification in Progress.</h1>
    <p>We have successfully logged your transaction. Our analyst desk is currently verifying the UTR details to confirm your institutional clearance.</p>
    
    <div class="stats-box">
      <div class="stat-row">
        <span class="stat-label">Selected Intelligence Plan</span>
        <span class="stat-value gold">${plan}</span>
      </div>
      <div class="stat-row">
        <span class="stat-label">Transaction Reference (UTR)</span>
        <span class="stat-value">${utr}</span>
      </div>
      <div class="stat-row">
        <span class="stat-label">Current Verification Status</span>
        <span class="stat-value" style="color: #F59E0B;">PENDING ANALYST DESK</span>
      </div>
    </div>

    <p>Verification protocols typically complete within <strong>2 to 6 market hours</strong>. You will receive an immediate transmission once your encrypted access link is generated.</p>
    
    <p style="font-size: 13px; font-style: italic;">Thank you for your patience during this security procedure.</p>
    `
  );
};

export const getPaymentApprovedTemplate = (plan: string, telegramLink: string) => {
  return getBaseTemplate(
    'Transmission: Clearance Granted - The Capital Guru',
    `
    <h1>Institutional clearance granted.</h1>
    <p>Your transaction has been verified. Welcome to the <strong>${plan}</strong> elite circle.</p>
    <p>Your unique access token for the private signals environment is now active.</p>
    
    <div class="btn-container">
      <a href="${telegramLink}" class="btn">Enter Private Channel</a>
    </div>

    <div class="stats-box" style="background-color: #064E3B; border-color: #065F46;">
      <p style="color: #A7F3D0; font-size: 14px; margin: 0;"><strong>Strategic Protocol:</strong> All signals shared in the private channel are for high-conviction setups. Pin the channel to your terminal (Telegram) and ensure emergency alerts are enabled.</p>
    </div>

    <p style="font-size: 12px; color: #6B7280; text-align: center;">This link is encrypted for your unique device signature. Do not redistribute.</p>
    `
  );
};

export const getPaymentRejectedTemplate = (plan: string, reason: string) => {
  return getBaseTemplate(
    'Transmission: Verification Rejected - The Capital Guru',
    `
    <h1 style="color: #EF4444;">Access Request Refused.</h1>
    <p>Our security protocols were unable to verify the transaction for the <strong>${plan}</strong>.</p>
    
    <div class="stats-box" style="border-left: 4px solid #EF4444;">
      <span class="stat-label">Rejection Code/Reason</span>
      <span class="stat-value" style="color: #FCA5A5;">${reason}</span>
    </div>

    <p>Please audit your UTR submission details. If the payment was successful from your bank, resubmit the correct data via your dashboard or contact the analyst desk for manual override.</p>
    
    <div class="btn-container">
      <a href="https://thecapitalguru.in/dashboard" class="btn">Audit Payment Data</a>
    </div>
    `
  );
};

export const getPasswordResetTemplate = (resetLink: string) => {
  return getBaseTemplate(
    'Transmission: Security Override - The Capital Guru',
    `
    <h1>Initiate security override?</h1>
    <p>A request was detected to modify the security key for your Capital Guru terminal access.</p>
    <p>If you did not initiate this sequence, alert our security desk immediately and lock your account.</p>
    
    <div class="btn-container">
      <a href="${resetLink}" class="btn">Reset Security Key</a>
    </div>
    
    <div style="background-color: #18181B; padding: 20px; border-radius: 8px; font-size: 12px; color: #6B7280;">
      <strong>Security Metadata:</strong> Transmission issued at ${new Date().toUTCString()}. This link will expire in 60 minutes.
    </div>
    `
  );
};

export const getPasswordChangedTemplate = () => {
  return getBaseTemplate(
    'Transmission: Security State Modified - The Capital Guru',
    `
    <h1>Security Update Confirmed.</h1>
    <p>Your Institutional Terminal security key has been successfully re-encrypted and updated.</p>
    
    <div class="stats-box">
      <div class="stat-row">
        <span class="stat-label">Security State</span>
        <span class="stat-value green">VERIFIED & SECURED</span>
      </div>
      <div class="stat-row">
        <span class="stat-label">Encryption Level</span>
        <span class="stat-value">Institutional Grade</span>
      </div>
    </div>

    <p>Your previous security key is now obsolete. Resume terminal operations using your new credentials.</p>

    <div class="btn-container">
      <a href="https://thecapitalguru.in/login" class="btn">Login to Terminal</a>
    </div>
    `
  );
};

export const getLoginAlertTemplate = (timestamp: string, device: string, ip: string) => {
  return getBaseTemplate(
    'Transmission: Unauthorized Access Alert - The Capital Guru',
    `
    <h1 style="color: #FBBF24;">Security Alert: Terminal Access.</h1>
    <p>A new login session has been established for your strategic account.</p>
    
    <div class="stats-box">
      <div class="stat-row">
        <span class="stat-label">Access Timestamp</span>
        <span class="stat-value">${timestamp}</span>
      </div>
      <div class="stat-row">
        <span class="stat-label">Terminal Device</span>
        <span class="stat-value">${device}</span>
      </div>
      <div class="stat-row">
        <span class="stat-label">Location (IP)</span>
        <span class="stat-value">${ip}</span>
      </div>
    </div>

    <p>If this access was not authorized by you, initiate an immediate security override by resetting your password from the login terminal.</p>
    
    <div class="btn-container">
      <a href="https://thecapitalguru.in/forgot-password" class="btn" style="background: #EF4444; color: white !important;">Lock Account</a>
    </div>
    `
  );
};
;
