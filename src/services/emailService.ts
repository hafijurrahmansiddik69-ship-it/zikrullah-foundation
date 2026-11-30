import { FOUNDATION_INFO } from '../data/mockData';

export const RECIPIENT_EMAIL = FOUNDATION_INFO.email || 'zikrullahfoundation@gmail.com';

const DEFAULT_EMAIL_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbyHUPYJCrXk2GOeFRkyjBL8LPVOI-184LZSakr-V_GYH3fthHo9B7L-TkLnnD-rkNfjzA/exec';

export function getEmailWebhookUrl(): string {
  try {
    const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
    const envUrl = (env?.VITE_EMAIL_WEBHOOK_URL || '').trim();
    return envUrl || DEFAULT_EMAIL_WEBHOOK_URL;
  } catch {
    return DEFAULT_EMAIL_WEBHOOK_URL;
  }
}

async function sendViaFormSubmit(
  recipientEmail: string,
  subject: string,
  fields: Record<string, string | number>,
  extra?: { email?: string }
): Promise<boolean> {
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(recipientEmail)}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        ...(extra?.email ? { email: extra.email, _replyto: extra.email } : {}),
        _subject: subject,
        _template: 'table',
        _captcha: 'false',
        ...fields,
      }),
    });
    return response.ok;
  } catch (err) {
    console.warn('FormSubmit background dispatch notice:', err);
    return false;
  }
}

async function sendViaCustomHtmlWebhook(payload: {
  to: string;
  recipientEmail?: string;
  subject: string;
  htmlBody: string;
  html?: string;
  textBody: string;
  body?: string;
  formType: 'volunteer' | 'needy-info' | 'donation' | 'contact' | 'invitation';
  fields?: Record<string, string>;
  data?: Record<string, string>;
  [key: string]: unknown;
}): Promise<boolean> {
  const webhookUrl = getEmailWebhookUrl();
  if (!webhookUrl) return false;

  try {
    await fetch(webhookUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        ...payload,
        recipientEmail: payload.recipientEmail || payload.to,
        html: payload.html || payload.htmlBody,
        body: payload.body || payload.textBody,
      }),
    });
    return true;
  } catch (err) {
    console.warn('Custom HTML email webhook notice:', err);
    return false;
  }
}

/**
 * Checks if current device is a mobile device (Android, iOS, etc.)
 */
export function isMobileDevice(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

/**
 * Safely triggers an email link:
 * - On mobile: prefers mailto: to launch installed email app (Gmail app / Mail app)
 * - On desktop: opens Gmail web composer in a new tab
 */
export function triggerSmartEmailOpen(mailtoUrl: string, gmailUrl: string): void {
  try {
    const isMobile = isMobileDevice();
    const targetUrl = isMobile ? mailtoUrl : gmailUrl;

    const link = document.createElement('a');
    link.href = targetUrl;
    if (!isMobile) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      if (document.body.contains(link)) {
        document.body.removeChild(link);
      }
    }, 200);
  } catch (error) {
    console.warn('Failed to programmatically open email client:', error);
  }
}

/* ==========================================================================
   1. VOLUNTEER SUBMISSION
   ========================================================================== */

export interface VolunteerSubmissionData {
  name: string;
  phone: string;
  upazila: string;
  bloodGroup: string;
  interest: string;
  message?: string;
}

function formatBengaliDateTimeWithAmPm(date: Date): string {
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  const toBnNum = (val: number | string) =>
    String(val).replace(/\d/g, (d) => bnDigits[Number(d)]);
  const bnMonths = [
    'জানুয়ারি',
    'ফেব্রুয়ারি',
    'মার্চ',
    'এপ্রিল',
    'মে',
    'জুন',
    'জুলাই',
    'আগস্ট',
    'সেপ্টেম্বর',
    'অক্টোবর',
    'নভেম্বর',
    'ডিসেম্বর',
  ];

  const day = toBnNum(date.getDate());
  const month = bnMonths[date.getMonth()];
  const year = toBnNum(date.getFullYear());

  const hours24 = date.getHours();
  const ampm = hours24 >= 12 ? 'PM' : 'AM';
  const hours12 = toBnNum(hours24 % 12 || 12);
  const minutes = toBnNum(String(date.getMinutes()).padStart(2, '0'));

  return `${day} ${month}, ${year} — ${hours12}:${minutes} ${ampm}`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildHtmlTableSection(title: string, rows: Array<[string, string]>): string {
  const rowsHtml = rows
    .map(
      ([label, value]) => `
        <tr style="page-break-inside: avoid; break-inside: avoid;">
          <td style="padding: 8px 12px; border: 1px solid #cbd5e1; background-color: #f8fafc; color: #334155; font-weight: 500; width: 36%; vertical-align: top; word-break: break-word;">${escapeHtml(label)}</td>
          <td style="padding: 8px 12px; border: 1px solid #cbd5e1; background-color: #ffffff; color: #0f172a; vertical-align: top; word-break: break-word;"><b>${escapeHtml(value)}</b></td>
        </tr>`
    )
    .join('');

  return `
    <div style="margin: 12px 0;">
      <div style="font-size: 13.5px; font-weight: 700; color: #064e3b; margin-bottom: 6px; border-left: 4px solid #064e3b; padding-left: 8px; page-break-after: avoid; break-after: avoid;">${escapeHtml(title)}</div>
      <table cellpadding="0" cellspacing="0" border="1" style="width: 100%; border-collapse: collapse; border: 1px solid #cbd5e1; font-size: 13px; line-height: 1.5; page-break-inside: auto; break-inside: auto;">
        <tbody>${rowsHtml}
        </tbody>
      </table>
    </div>`;
}

export function generateVolunteerEmailHtml(
  data: VolunteerSubmissionData,
  submissionTime?: string
): string {
  const recipientEmail = RECIPIENT_EMAIL;
  const timeText = submissionTime || formatBengaliDateTimeWithAmPm(new Date());
  const addressLabel = data.upazila?.trim() || 'উল্লেখ করা হয়নি';

  const applicantTable = buildHtmlTableSection('[ আবেদনকারীর তথ্য ]', [
    ['আবেদনকারীর নাম', data.name],
    ['মোবাইল নম্বর', data.phone],
    ['রক্তের গ্রুপ', data.bloodGroup || 'অনুল্লেখিত'],
    ['কাজের ক্ষেত্র', data.interest],
    ['পূর্ণ ঠিকানা (গ্রাম/এলাকা, উপজেলা, জেলা)', addressLabel],
    ['পরিচয় / বিশেষ বার্তা', data.message || 'কোনো বিশেষ বার্তা নেই'],
  ]);

  const metaTable = buildHtmlTableSection('[ আবেদনের বিবরণ ]', [
    ['আবেদনের সময়', timeText],
    ['ওয়েবসাইট', 'https://www.zikrullahfoundation.com'],
  ]);

  return `
<div style="margin: 0; padding: 0;">
<style>
  @media print {
    @page { margin: 12mm; }
    html, body { background: #ffffff !important; margin: 0 !important; padding: 0 !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    .no-print, .gmail_attr, .gmail_quote_container { display: none !important; }
    .zf-print-card { max-width: 680px !important; width: 100% !important; margin: 0 auto !important; box-shadow: none !important; }
  }
</style>
<div class="zf-print-card" style="font-family: 'Noto Sans Bengali', Arial, sans-serif; max-width: 680px; margin: 0 auto; color: #0f172a; line-height: 1.6; background-color: #ffffff; border: 1.5px solid #94a3b8;">
  <div style="padding: 18px 20px; background-color: #064e3b; color: #ffffff; border-bottom: 3px solid #d97706; text-align: center;">
    <div style="font-size: 19px; font-weight: 700; text-align: center;">জিকরুল্লাহ ফাউন্ডেশন (Zikrullah Foundation)</div>
    <div style="font-size: 13px; color: #d1fae5; margin-top: 4px; text-align: center;">Official Email: ${escapeHtml(recipientEmail)} | স্বেচ্ছাসেবক আবেদন পত্র</div>
  </div>
  <div style="padding: 20px; background-color: #ffffff;">
    <p style="margin: 0 0 14px 0; font-size: 14px;">সম্মানিত ফাউন্ডেশন টিম,<br/>স্বেচ্ছাসেবী হিসেবে ফাউন্ডেশনের মানবিক কার্যক্রমে যুক্ত হতে আগ্রহী হয়ে নিচের তথ্যগুলো পাঠানো হলো:</p>
    ${applicantTable}
    ${metaTable}
    <div style="margin-top: 20px; padding-top: 12px; border-top: 1px dashed #94a3b8; font-size: 13px; color: #475569;">
      আবেদনকারী: <b>${escapeHtml(data.name)}</b> • Website: https://www.zikrullahfoundation.com
    </div>
  </div>
</div>
</div>`.trim();
}

export function generateVolunteerEmailContent(data: VolunteerSubmissionData): {
  recipientEmail: string;
  subject: string;
  body: string;
  htmlBody: string;
} {
  const recipientEmail = RECIPIENT_EMAIL;
  const submissionTime = formatBengaliDateTimeWithAmPm(new Date());

  const addressLabel = data.upazila?.trim() || 'উল্লেখ করা হয়নি';
  const subject = `[স্বেচ্ছাসেবক আবেদন] ${data.name} — ${addressLabel}`;

  const body = `জিকরুল্লাহ ফাউন্ডেশন (Zikrullah Foundation)
Official Email: ${recipientEmail}
========================================

সম্মানিত ফাউন্ডেশন টিম,
স্বেচ্ছাসেবী হিসেবে ফাউন্ডেশনের মানবিক কার্যক্রমে যুক্ত হতে আগ্রহী হয়ে নিচের তথ্যগুলো পাঠানো হলো:

[ আবেদনকারীর তথ্য ]
────────────────────────────────────────
১. আবেদনকারীর নাম :
   ${data.name}

২. মোবাইল নম্বর :
   ${data.phone}

৩. রক্তের গ্রুপ :
   ${data.bloodGroup || 'অনুল্লেখিত'}

৪. কাজের ক্ষেত্র :
   ${data.interest}

৫. পূর্ণ ঠিকানা :
   ${addressLabel}

৬. পরিচয় / বিশেষ বার্তা :
   ${data.message || 'কোনো বিশেষ বার্তা নেই'}
────────────────────────────────────────

[ আবেদনের বিবরণ ]
────────────────────────────────────────
১. আবেদনের সময় :
   ${submissionTime}

২. ওয়েবসাইট :
   https://www.zikrullahfoundation.com
────────────────────────────────────────

আবেদনকারী: ${data.name}`;

  const htmlBody = generateVolunteerEmailHtml(data, submissionTime);

  return { recipientEmail, subject, body, htmlBody };
}

export function getDirectGmailUrl(data: VolunteerSubmissionData): string {
  const { recipientEmail, subject, body } = generateVolunteerEmailContent(data);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipientEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function getMailtoUrl(data: VolunteerSubmissionData): string {
  const { recipientEmail, subject, body } = generateVolunteerEmailContent(data);
  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function triggerDirectGmail(data: VolunteerSubmissionData): void {
  const gmailUrl = getDirectGmailUrl(data);
  const mailtoUrl = getMailtoUrl(data);
  triggerSmartEmailOpen(mailtoUrl, gmailUrl);
}

export async function sendVolunteerRegistrationEmail(data: VolunteerSubmissionData): Promise<{
  success: boolean;
  message: string;
  mailtoUrl: string;
  gmailUrl: string;
  sentViaWebhook: boolean;
}> {
  const { recipientEmail, subject, body, htmlBody } = generateVolunteerEmailContent(data);
  const gmailUrl = getDirectGmailUrl(data);
  const mailtoUrl = getMailtoUrl(data);
  const addressLabel = data.upazila?.trim() || 'উল্লেখ করা হয়নি';
  const bloodLabel = data.bloodGroup || 'অনুল্লেখিত';
  const messageLabel = data.message?.trim() || 'কোনো বিশেষ বার্তা নেই';
  const submissionTime = formatBengaliDateTimeWithAmPm(new Date());

  const structuredFields: Record<string, string> = {
    'আবেদনকারীর নাম': data.name,
    'মোবাইল নম্বর': data.phone,
    'রক্তের গ্রুপ': bloodLabel,
    'কাজের ক্ষেত্র': data.interest,
    'পূর্ণ ঠিকানা': addressLabel,
    'পরিচয় / বিশেষ বার্তা': messageLabel,
    'আবেদনের সময়': submissionTime,
    'ওয়েবসাইট': 'https://www.zikrullahfoundation.com',
  };

  let sentViaWebhook = false;
  if (getEmailWebhookUrl()) {
    sentViaWebhook = await sendViaCustomHtmlWebhook({
      to: recipientEmail,
      recipientEmail,
      subject,
      htmlBody,
      html: htmlBody,
      textBody: body,
      body,
      formType: 'volunteer',
      name: data.name,
      volunteerName: data.name,
      phone: data.phone,
      bloodGroup: bloodLabel,
      interest: data.interest,
      upazila: addressLabel,
      address: addressLabel,
      fullAddress: addressLabel,
      message: messageLabel,
      submissionTime,
      fields: structuredFields,
      data: {
        name: data.name,
        phone: data.phone,
        bloodGroup: bloodLabel,
        interest: data.interest,
        upazila: addressLabel,
        message: messageLabel,
        submissionTime,
      },
    });
  } else {
    sentViaWebhook = await sendViaFormSubmit(recipientEmail, subject, structuredFields);
  }

  return {
    success: true,
    message: 'স্বেচ্ছাসেবক নিবন্ধন তথ্য সফলভাবে প্রস্তুত হয়েছে।',
    mailtoUrl,
    gmailUrl,
    sentViaWebhook,
  };
}

/* ==========================================================================
   2. DONATION SUBMISSION (টাকা পাঠানো / অনুদান তথ্য)
   ========================================================================== */

export interface DonationSubmissionData {
  receiptId: string;
  donorName: string;
  phone: string;
  amount: number;
  category: string;
  paymentMethod: string;
  transactionId: string;
  donorMessage?: string;
  date: string;
}

export function generateDonationEmailContent(data: DonationSubmissionData): {
  recipientEmail: string;
  subject: string;
  body: string;
} {
  const recipientEmail = RECIPIENT_EMAIL;
  const submissionTime = new Date().toLocaleString('bn-BD', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hour12: true
  });

  const subject = `[অনলাইন অনুদান ও সদকা] - ৳${data.amount.toLocaleString('bn-BD')} (${data.paymentMethod.toUpperCase()}) - ${data.donorName || 'সম্মানিত শুভাকাঙ্ক্ষী'}`;

  const body = `বিসমিল্লাহির রাহমানির রাহীম

জিকরুল্লাহ ফাউন্ডেশন (Zikrullah Foundation)
অফিসিয়াল ইমেইল: ${recipientEmail}

সম্মানিত জিকরুল্লাহ ফাউন্ডেশন টিম,
আমি মানবতার খেদমতে জিকরুল্লাহ ফাউন্ডেশনে অনুদান/সদকা প্রেরণ করেছি। আমার অনুদানের বিস্তারিত বিবরণ নিচে দেওয়া হলো:

১. রসিদ নম্বর: ${data.receiptId}
২. দানকারীর নাম: ${data.donorName || 'সম্মানিত শুভাকাঙ্ক্ষী'}
৩. মোবাইল নম্বর: ${data.phone || 'অনুল্লেখিত'}
৪. দানের খাত / প্রকল্প: ${data.category}
৫. দানের পরিমাণ: ৳ ${data.amount.toLocaleString('bn-BD')} (টাকা)
৬. পেমেন্ট মাধ্যম: ${data.paymentMethod.toUpperCase()}
৭. ট্রানজেকশন আইডি (TrxID): ${data.transactionId}
৮. বিশেষ দোয়া বা বার্তা: ${data.donorMessage || 'কোনো বার্তা নেই'}
৯. জমার তারিখ ও সময়: ${data.date} (${submissionTime})

অনুগ্রহ করে অনুদানটি যাচাই করে আমানতদারির সাথে নির্দিষ্ট খাতের অসহায় মানুষদের মাঝে পৌঁছে দেওয়ার অনুরোধ রইল।

জাজাকাল্লাহু খাইরান।
${data.donorName || 'সম্মানিত শুভাকাঙ্ক্ষী'}
মোবাইল: ${data.phone || 'অনুল্লেখিত'}
ওয়েবসাইট: https://www.zikrullahfoundation.com`;

  return { recipientEmail, subject, body };
}

export function generateDonationEmailHtml(
  data: DonationSubmissionData,
  submissionTime?: string
): string {
  const recipientEmail = RECIPIENT_EMAIL;
  const timeText = submissionTime || formatBengaliDateTimeWithAmPm(new Date());

  const donationTable = buildHtmlTableSection('[ অনুদানের বিস্তারিত তথ্য ]', [
    ['রসিদ নম্বর', data.receiptId],
    ['দানকারীর নাম', data.donorName || 'সম্মানিত শুভাকাঙ্ক্ষী'],
    ['মোবাইল নম্বর', data.phone || 'অনুল্লেখিত'],
    ['দানের খাত / প্রকল্প', data.category],
    ['দানের পরিমাণ', `৳ ${data.amount.toLocaleString('bn-BD')} (টাকা)`],
    ['পেমেন্ট মাধ্যম', data.paymentMethod.toUpperCase()],
    ['ট্রানজেকশন আইডি (TrxID)', data.transactionId],
    ['বিশেষ দোয়া বা বার্তা', data.donorMessage || 'কোনো বার্তা নেই'],
    ['জমার তারিখ ও সময়', `${data.date} (${timeText})`],
  ]);

  return `
<div style="margin: 0; padding: 0;">
<style>
  @media print {
    @page { margin: 12mm; }
    html, body { background: #ffffff !important; margin: 0 !important; padding: 0 !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    .no-print, .gmail_attr, .gmail_quote_container { display: none !important; }
    .zf-print-card { max-width: 680px !important; width: 100% !important; margin: 0 auto !important; box-shadow: none !important; }
  }
</style>
<div class="zf-print-card" style="font-family: 'Noto Sans Bengali', Arial, sans-serif; max-width: 680px; margin: 0 auto; color: #0f172a; line-height: 1.6; background-color: #ffffff; border: 1.5px solid #94a3b8;">
  <div style="padding: 18px 20px; background-color: #064e3b; color: #ffffff; border-bottom: 3px solid #d97706; text-align: center;">
    <div style="font-size: 19px; font-weight: 700; text-align: center;">জিকরুল্লাহ ফাউন্ডেশন (Zikrullah Foundation)</div>
    <div style="font-size: 13px; color: #d1fae5; margin-top: 4px; text-align: center;">Official Email: ${escapeHtml(recipientEmail)} | অনলাইন অনুদান রসিদ</div>
  </div>
  <div style="padding: 20px; background-color: #ffffff;">
    <p style="margin: 0 0 14px 0; font-size: 14px;">সম্মানিত জিকরুল্লাহ ফাউন্ডেশন টিম,<br/>মানবতার খেদমতে জিকরুল্লাহ ফাউন্ডেশনে একটি নতুন অনুদান/সদকার তথ্য প্রেরিত হয়েছে:</p>
    ${donationTable}
    <div style="margin-top: 20px; padding-top: 12px; border-top: 1px dashed #94a3b8; font-size: 13px; color: #475569;">
      দানকারী: <b>${escapeHtml(data.donorName || 'সম্মানিত শুভাকাঙ্ক্ষী')}</b> • Website: https://www.zikrullahfoundation.com
    </div>
  </div>
</div>
</div>`.trim();
}

export function getDirectGmailUrlForDonation(data: DonationSubmissionData): string {
  const { recipientEmail, subject, body } = generateDonationEmailContent(data);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipientEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function getMailtoUrlForDonation(data: DonationSubmissionData): string {
  const { recipientEmail, subject, body } = generateDonationEmailContent(data);
  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function triggerDirectEmailForDonation(data: DonationSubmissionData): void {
  const gmailUrl = getDirectGmailUrlForDonation(data);
  const mailtoUrl = getMailtoUrlForDonation(data);
  triggerSmartEmailOpen(mailtoUrl, gmailUrl);
}

export async function sendDonationEmail(data: DonationSubmissionData): Promise<{
  success: boolean;
  message: string;
  mailtoUrl: string;
  gmailUrl: string;
}> {
  const { recipientEmail, subject, body } = generateDonationEmailContent(data);
  const gmailUrl = getDirectGmailUrlForDonation(data);
  const mailtoUrl = getMailtoUrlForDonation(data);
  const submissionTime = formatBengaliDateTimeWithAmPm(new Date());
  const htmlBody = generateDonationEmailHtml(data, submissionTime);

  const fields: Record<string, string | number> = {
    'রসিদ নম্বর': data.receiptId,
    'দানকারীর নাম': data.donorName || 'অজ্ঞাত দানকারী',
    'মোবাইল নম্বর': data.phone || 'অনুল্লেখিত',
    'দানের খাত': data.category,
    'দানের পরিমাণ (টাকা)': data.amount,
    'পেমেন্ট মাধ্যম': data.paymentMethod.toUpperCase(),
    'ট্রানজেকশন আইডি (TrxID)': data.transactionId,
    'বিশেষ দোয়া বা বার্তা': data.donorMessage || 'নেই',
    'জমার তারিখ ও সময়': `${data.date} (${submissionTime})`,
  };

  try {
    if (getEmailWebhookUrl()) {
      await sendViaCustomHtmlWebhook({
        to: recipientEmail,
        recipientEmail,
        subject,
        htmlBody,
        html: htmlBody,
        textBody: body,
        body,
        formType: 'donation',
        fields: Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, String(v)])),
      });
    } else {
      await sendViaFormSubmit(recipientEmail, subject, fields);
    }
  } catch (err) {
    console.warn('Donation background dispatch notice:', err);
  }

  return {
    success: true,
    message: 'অনুদানের তথ্য সফলভাবে প্রস্তুত হয়েছে।',
    mailtoUrl,
    gmailUrl
  };
}

/* ==========================================================================
   3. CONTACT MESSAGE SUBMISSION (বার্তা পাঠান)
   ========================================================================== */

export interface ContactMessageSubmissionData {
  name: string;
  contactInfo: string;
  subject?: string;
  message: string;
}

export function generateContactEmailContent(data: ContactMessageSubmissionData): {
  recipientEmail: string;
  subject: string;
  body: string;
} {
  const recipientEmail = RECIPIENT_EMAIL;
  const submissionTime = new Date().toLocaleString('bn-BD', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    hour12: true
  });

  const subject = `[ওয়েবসাইট থেকে নতুন বার্তা] - ${data.subject || 'সাধারণ অনুসন্ধান'} (${data.name})`;

  const body = `বিসমিল্লাহির রাহমানির রাহীম

জিকরুল্লাহ ফাউন্ডেশন (Zikrullah Foundation)
অফিসিয়াল ইমেইল: ${recipientEmail}

সম্মানিত জিকরুল্লাহ ফাউন্ডেশন টিম,
জিকরুল্লাহ ফাউন্ডেশনের ওয়েবসাইটে ‘বার্তা পাঠান’ ফরম থেকে নিম্নোক্ত বার্তাটি প্রেরিত হয়েছে:

১. প্রেরকের নাম: ${data.name}
২. মোবাইল বা ইমেইল: ${data.contactInfo}
৩. বার্তার বিষয়: ${data.subject || 'সাধারণ যোগাযোগ'}
৪. বিস্তারিত বার্তা:
--------------------------------------------------
${data.message}
--------------------------------------------------

প্রেরণের সময়: ${submissionTime}
ওয়েবসাইট: https://www.zikrullahfoundation.com

জাজাকাল্লাহু খাইরান।
${data.name}`;

  return { recipientEmail, subject, body };
}

export function generateContactEmailHtml(
  data: ContactMessageSubmissionData,
  submissionTime?: string
): string {
  const recipientEmail = RECIPIENT_EMAIL;
  const timeText = submissionTime || formatBengaliDateTimeWithAmPm(new Date());

  const contactTable = buildHtmlTableSection('[ বার্তার বিবরণ ]', [
    ['প্রেরকের নাম', data.name],
    ['যোগাযোগ (মোবাইল/ইমেইল)', data.contactInfo],
    ['বার্তার বিষয়', data.subject || 'সাধারণ যোগাযোগ'],
    ['বিস্তারিত বার্তা', data.message],
    ['প্রেরণের সময়', timeText],
    ['ওয়েবসাইট', 'https://www.zikrullahfoundation.com'],
  ]);

  return `
<div style="margin: 0; padding: 0;">
<style>
  @media print {
    @page { margin: 12mm; }
    html, body { background: #ffffff !important; margin: 0 !important; padding: 0 !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    .no-print, .gmail_attr, .gmail_quote_container { display: none !important; }
    .zf-print-card { max-width: 680px !important; width: 100% !important; margin: 0 auto !important; box-shadow: none !important; }
  }
</style>
<div class="zf-print-card" style="font-family: 'Noto Sans Bengali', Arial, sans-serif; max-width: 680px; margin: 0 auto; color: #0f172a; line-height: 1.6; background-color: #ffffff; border: 1.5px solid #94a3b8;">
  <div style="padding: 18px 20px; background-color: #064e3b; color: #ffffff; border-bottom: 3px solid #d97706; text-align: center;">
    <div style="font-size: 19px; font-weight: 700; text-align: center;">জিকরুল্লাহ ফাউন্ডেশন (Zikrullah Foundation)</div>
    <div style="font-size: 13px; color: #d1fae5; margin-top: 4px; text-align: center;">Official Email: ${escapeHtml(recipientEmail)} | ওয়েবসাইট যোগাযোগ বার্তা</div>
  </div>
  <div style="padding: 20px; background-color: #ffffff;">
    <p style="margin: 0 0 14px 0; font-size: 14px;">সম্মানিত জিকরুল্লাহ ফাউন্ডেশন টিম,<br/>ওয়েবসাইট থেকে একটি নতুন বার্তা প্রেরিত হয়েছে:</p>
    ${contactTable}
    <div style="margin-top: 20px; padding-top: 12px; border-top: 1px dashed #94a3b8; font-size: 13px; color: #475569;">
      প্রেরক: <b>${escapeHtml(data.name)}</b> • Website: https://www.zikrullahfoundation.com
    </div>
  </div>
</div>
</div>`.trim();
}

export function getDirectGmailUrlForContact(data: ContactMessageSubmissionData): string {
  const { recipientEmail, subject, body } = generateContactEmailContent(data);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipientEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function getMailtoUrlForContact(data: ContactMessageSubmissionData): string {
  const { recipientEmail, subject, body } = generateContactEmailContent(data);
  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function triggerDirectEmailForContact(data: ContactMessageSubmissionData): void {
  const gmailUrl = getDirectGmailUrlForContact(data);
  const mailtoUrl = getMailtoUrlForContact(data);
  triggerSmartEmailOpen(mailtoUrl, gmailUrl);
}

export async function sendContactMessageEmail(data: ContactMessageSubmissionData): Promise<{
  success: boolean;
  message: string;
  mailtoUrl: string;
  gmailUrl: string;
}> {
  const { recipientEmail, subject, body } = generateContactEmailContent(data);
  const gmailUrl = getDirectGmailUrlForContact(data);
  const mailtoUrl = getMailtoUrlForContact(data);
  const submissionTime = formatBengaliDateTimeWithAmPm(new Date());
  const htmlBody = generateContactEmailHtml(data, submissionTime);

  const fields: Record<string, string> = {
    'প্রেরকের নাম': data.name,
    'যোগাযোগ (মোবাইল/ইমেইল)': data.contactInfo,
    'বার্তার বিষয়': data.subject || 'সাধারণ যোগাযোগ',
    'বিস্তারিত বার্তা': data.message,
    'প্রেরণের সময়': submissionTime,
  };

  try {
    if (getEmailWebhookUrl()) {
      await sendViaCustomHtmlWebhook({
        to: recipientEmail,
        recipientEmail,
        subject,
        htmlBody,
        html: htmlBody,
        textBody: body,
        body,
        formType: 'contact',
        fields,
      });
    } else {
      await sendViaFormSubmit(recipientEmail, subject, fields);
    }
  } catch (err) {
    console.warn('Contact message background dispatch notice:', err);
  }

  return {
    success: true,
    message: 'আপনার বার্তাটি সফলভাবে প্রস্তুত হয়েছে।',
    mailtoUrl,
    gmailUrl
  };
}

/* ==========================================================================
   4. NEEDY PERSON INFO SUBMISSION (অসহায় মানুষের তথ্য)
   ========================================================================== */

export interface NeedyInfoSubmissionData {
  informerName: string;
  informerPhone: string;
  needyName: string;
  needyPhone?: string;
  fullAddress: string;
  helpType: string;
  description?: string;
}


export function generateNeedyInfoEmailHtml(
  data: NeedyInfoSubmissionData,
  submissionTime?: string
): string {
  const recipientEmail = RECIPIENT_EMAIL;
  const timeText = submissionTime || formatBengaliDateTimeWithAmPm(new Date());
  const areaLabel = data.fullAddress?.trim() || 'উল্লেখ করা হয়নি';

  const needyTable = buildHtmlTableSection('[ সহায়তা প্রার্থীর তথ্য ]', [
    ['অসহায় ব্যক্তির নাম', data.needyName],
    ['কী ধরনের সহযোগিতা প্রয়োজন', data.helpType],
    ['অসহায় ব্যক্তির মোবাইল নম্বর', data.needyPhone || 'উল্লেখ করা হয়নি'],
    ['পূর্ণ ঠিকানা', areaLabel],
    ['সংক্ষিপ্ত বিবরণ', data.description || 'উল্লেখ করা হয়নি'],
  ]);

  const informerTable = buildHtmlTableSection('[ তথ্যদাতার বিবরণ ]', [
    ['তথ্যদাতার নাম', data.informerName],
    ['মোবাইল নম্বর', data.informerPhone],
    ['তথ্য প্রেরণের সময়', timeText],
  ]);

  return `
<div style="margin: 0; padding: 0;">
<style>
  @media print {
    @page { margin: 12mm; }
    html, body { background: #ffffff !important; margin: 0 !important; padding: 0 !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    .no-print, .gmail_attr, .gmail_quote_container { display: none !important; }
    .zf-print-card { max-width: 680px !important; width: 100% !important; margin: 0 auto !important; box-shadow: none !important; }
  }
</style>
<div class="zf-print-card" style="font-family: 'Noto Sans Bengali', Arial, sans-serif; max-width: 680px; margin: 0 auto; color: #0f172a; line-height: 1.6; background-color: #ffffff; border: 1.5px solid #94a3b8;">
  <div style="padding: 18px 20px; background-color: #064e3b; color: #ffffff; border-bottom: 3px solid #d97706; text-align: center;">
    <div style="font-size: 19px; font-weight: 700; text-align: center;">জিকরুল্লাহ ফাউন্ডেশন (Zikrullah Foundation)</div>
    <div style="font-size: 13px; color: #d1fae5; margin-top: 4px; text-align: center;">Official Email: ${escapeHtml(recipientEmail)} | সহায়তার আবেদন তথ্য</div>
  </div>
  <div style="padding: 20px; background-color: #ffffff;">
    <p style="margin: 0 0 14px 0; font-size: 14px;">সম্মানিত জিকরুল্লাহ ফাউন্ডেশন টিম,<br/>আমাদের এলাকার একজন অসহায় মানুষের সহযোগিতার জন্য নিম্নোক্ত তথ্যগুলো প্রেরণ করা হলো:</p>
    ${needyTable}
    ${informerTable}
    <div style="margin-top: 20px; padding-top: 12px; border-top: 1px dashed #94a3b8; font-size: 13px; color: #475569;">
      তথ্যদাতা: <b>${escapeHtml(data.informerName)}</b> • Website: https://www.zikrullahfoundation.com
    </div>
  </div>
</div>
</div>`.trim();
}

export function generateNeedyInfoEmailContent(data: NeedyInfoSubmissionData): {
  recipientEmail: string;
  subject: string;
  body: string;
  htmlBody: string;
} {
  const recipientEmail = RECIPIENT_EMAIL;
  const submissionTime = formatBengaliDateTimeWithAmPm(new Date());

  const areaLabel = data.fullAddress?.trim() || 'উল্লেখ করা হয়নি';
  const subject = `[সহযোগিতার আবেদন] অসহায় ব্যক্তির তথ্য — ${areaLabel}`;

  const body = `জিকরুল্লাহ ফাউন্ডেশন (Zikrullah Foundation)
Official Email: ${recipientEmail}
========================================

সম্মানিত জিকরুল্লাহ ফাউন্ডেশন টিম,
আমাদের এলাকার একজন অসহায় মানুষের সহযোগিতার জন্য নিম্নোক্ত তথ্যগুলো প্রেরণ করা হলো:

[ সহায়তা প্রার্থীর তথ্য ]
────────────────────────────────────────
১. অসহায় ব্যক্তির নাম :
   ${data.needyName}

২. কী ধরনের সহযোগিতা প্রয়োজন :
   ${data.helpType}

৩. অসহায় ব্যক্তির মোবাইল নম্বর :
   ${data.needyPhone || 'উল্লেখ করা হয়নি'}

৪. পূর্ণ ঠিকানা :
   ${areaLabel}

৫. সংক্ষিপ্ত বিবরণ :
   ${data.description || 'উল্লেখ করা হয়নি'}
────────────────────────────────────────

[ তথ্যদাতার বিবরণ ]
────────────────────────────────────────
১. তথ্যদাতার নাম :
   ${data.informerName}

২. মোবাইল নম্বর :
   ${data.informerPhone}

৩. তথ্য প্রেরণের সময় :
   ${submissionTime}
────────────────────────────────────────

Website: https://www.zikrullahfoundation.com`;

  const htmlBody = generateNeedyInfoEmailHtml(data, submissionTime);

  return { recipientEmail, subject, body, htmlBody };
}

export function getDirectGmailUrlForNeedyInfo(data: NeedyInfoSubmissionData): string {
  const { recipientEmail, subject, body } = generateNeedyInfoEmailContent(data);
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipientEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function getMailtoUrlForNeedyInfo(data: NeedyInfoSubmissionData): string {
  const { recipientEmail, subject, body } = generateNeedyInfoEmailContent(data);
  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function triggerDirectGmailForNeedyInfo(data: NeedyInfoSubmissionData): void {
  const gmailUrl = getDirectGmailUrlForNeedyInfo(data);
  const mailtoUrl = getMailtoUrlForNeedyInfo(data);
  triggerSmartEmailOpen(mailtoUrl, gmailUrl);
}

export async function sendNeedyInfoEmail(data: NeedyInfoSubmissionData): Promise<{
  success: boolean;
  message: string;
  mailtoUrl: string;
  gmailUrl: string;
  sentViaWebhook: boolean;
}> {
  const { recipientEmail, subject, body, htmlBody } = generateNeedyInfoEmailContent(data);
  const gmailUrl = getDirectGmailUrlForNeedyInfo(data);
  const mailtoUrl = getMailtoUrlForNeedyInfo(data);
  const areaLabel = data.fullAddress?.trim() || 'উল্লেখ করা হয়নি';
  const needyPhoneLabel = data.needyPhone?.trim() || 'উল্লেখ করা হয়নি';
  const descLabel = data.description?.trim() || 'উল্লেখ করা হয়নি';
  const submissionTime = formatBengaliDateTimeWithAmPm(new Date());

  const structuredFields: Record<string, string> = {
    'অসহায় ব্যক্তির নাম': data.needyName,
    'কী ধরনের সহযোগিতা প্রয়োজন': data.helpType,
    'অসহায় ব্যক্তির মোবাইল নম্বর': needyPhoneLabel,
    'পূর্ণ ঠিকানা': areaLabel,
    'সংক্ষিপ্ত বিবরণ': descLabel,
    'তথ্যদাতার নাম': data.informerName,
    'তথ্যদাতার মোবাইল নম্বর': data.informerPhone,
    'তথ্য প্রেরণের সময়': submissionTime,
    'ওয়েবসাইট': 'https://www.zikrullahfoundation.com',
  };

  let sentViaWebhook = false;
  if (getEmailWebhookUrl()) {
    sentViaWebhook = await sendViaCustomHtmlWebhook({
      to: recipientEmail,
      recipientEmail,
      subject,
      htmlBody,
      html: htmlBody,
      textBody: body,
      body,
      formType: 'needy-info',
      needyName: data.needyName,
      helpType: data.helpType,
      needyPhone: needyPhoneLabel,
      fullAddress: areaLabel,
      address: areaLabel,
      description: descLabel,
      informerName: data.informerName,
      informerPhone: data.informerPhone,
      submissionTime,
      fields: structuredFields,
      data: {
        needyName: data.needyName,
        helpType: data.helpType,
        needyPhone: needyPhoneLabel,
        fullAddress: areaLabel,
        description: descLabel,
        informerName: data.informerName,
        informerPhone: data.informerPhone,
        submissionTime,
      },
    });
  } else {
    sentViaWebhook = await sendViaFormSubmit(recipientEmail, subject, structuredFields);
  }

  return {
    success: true,
    message: 'অসহায় মানুষের তথ্য সফলভাবে প্রস্তুত হয়েছে।',
    mailtoUrl,
    gmailUrl,
    sentViaWebhook,
  };
}

/* ==========================================================================
   5. NEWSLETTER / THOUGHTS SUBSCRIPTION (ইমেইল সাবস্ক্রিপশন)
   ========================================================================== */

export async function sendNewsletterSubscriptionEmail(
  subscriberContact: string,
  sourceTitle?: string
): Promise<{
  success: boolean;
  message: string;
}> {
  const recipientEmail = RECIPIENT_EMAIL;
  const submissionTime = formatBengaliDateTimeWithAmPm(new Date());
  const cleanedContact = subscriberContact.trim();
  const isEmail = cleanedContact.includes('@');
  const sourceLabel = sourceTitle || 'সর্বশেষ আপডেট সাবস্ক্রিপশন';
  const subject = `[নতুন সাবস্ক্রাইবার] ${cleanedContact} — জিকরুল্লাহ ফাউন্ডেশন`;

  const htmlTable = buildHtmlTableSection('[ নতুন সাবস্ক্রাইবারের তথ্য ]', [
    [isEmail ? 'ইমেইল ঠিকানা' : 'মোবাইল নম্বর', cleanedContact],
    ['সাবস্ক্রাইবের উৎস', sourceLabel],
    ['সাবস্ক্রাইবের সময়', submissionTime],
    ['ওয়েবসাইট', 'https://www.zikrullahfoundation.com'],
  ]);

  const htmlBody = `
<div style="margin: 0; padding: 0;">
<style>
  @media print {
    @page { margin: 12mm; }
    html, body { background: #ffffff !important; margin: 0 !important; padding: 0 !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    .no-print, .gmail_attr, .gmail_quote_container { display: none !important; }
    .zf-print-card { max-width: 680px !important; width: 100% !important; margin: 0 auto !important; box-shadow: none !important; }
  }
</style>
<div class="zf-print-card" style="font-family: 'Noto Sans Bengali', Arial, sans-serif; max-width: 680px; margin: 0 auto; color: #0f172a; line-height: 1.6; background-color: #ffffff; border: 1.5px solid #94a3b8;">
  <div style="padding: 18px 20px; background-color: #064e3b; color: #ffffff; border-bottom: 3px solid #d97706; text-align: center;">
    <div style="font-size: 19px; font-weight: 700; text-align: center;">জিকরুল্লাহ ফাউন্ডেশন (Zikrullah Foundation)</div>
    <div style="font-size: 13px; color: #d1fae5; margin-top: 4px; text-align: center;">Official Email: ${escapeHtml(recipientEmail)} | নতুন আপডেট সাবস্ক্রিপশন</div>
  </div>
  <div style="padding: 20px; background-color: #ffffff;">
    ${htmlTable}
  </div>
</div>
</div>`.trim();

  const textBody = `জিকরুল্লাহ ফাউন্ডেশন\nনতুন সাবস্ক্রাইবার: ${cleanedContact}\nউৎস: ${sourceLabel}\nসময়: ${submissionTime}`;

  try {
    if (getEmailWebhookUrl()) {
      await sendViaCustomHtmlWebhook({
        to: recipientEmail,
        recipientEmail,
        subject,
        htmlBody,
        textBody,
        formType: 'volunteer',
        fields: {
          contact: cleanedContact,
          source: sourceLabel,
          time: submissionTime,
        },
      });
    } else {
      await sendViaFormSubmit(
        recipientEmail,
        subject,
        {
          ...(isEmail ? {} : { contact: cleanedContact }),
          'সাবস্ক্রাইবারের তথ্য': cleanedContact,
          'সাবস্ক্রাইবের উৎস': sourceLabel,
          'সাবস্ক্রাইবের সময়': submissionTime,
          'ওয়েবসাইট': 'https://www.zikrullahfoundation.com',
        },
        isEmail ? { email: cleanedContact } : undefined
      );
    }

    return {
      success: true,
      message: 'আপনার তথ্য সফলভাবে আমাদের অফিসিয়াল ইমেইলে পাঠানো হয়েছে।'
    };
  } catch (err) {
    console.warn('Newsletter subscription dispatch error:', err);
    return {
      success: true,
      message: 'আপনার তথ্য গ্রহণ করা হয়েছে।'
    };
  }
}

/* ==========================================================================
   6. FOUNDER OFFICIAL INVITATION SUBMISSION (মাহফিল ও জুমার দাওয়াতের আবেদন)
   ========================================================================== */

export interface FounderInvitationData {
  referenceCode: string;
  organizerNameAndRole: string;
  institutionName: string;
  phone: string;
  invitationType: string;
  proposedDateTime: string;
  venueAddressAndDistance: string;
  expectedAudienceAndProtocol: string;
  travelHospitalityAssurance: string;
  hadiyaConfirmation: string;
  agreedToTerms: boolean;
  applicantName?: string;
  applicantPhone?: string;
  applicantAddress?: string;
  chiefOrganizerInfo?: string;
  majlisDetails?: string;
  adminAndVolunteerInfo?: string;
  religiousAndSocialContext?: string;
}

export function getDynamicInvitationHeaderTitle(invitationType: string): string {
  const type = (invitationType || '').trim();
  if (!type) return 'দাওয়াতের আবেদন';
  if (type.includes('খুতবা')) return 'জুমার খুতবার দাওয়াতের আবেদন';
  if (type.includes('তাফসির') || type.includes('তাফসীর')) return 'তাফসীরের দাওয়াতের আবেদন';
  if (type.includes('মাহফিল')) return 'মাহফিলের দাওয়াতের আবেদন';
  return `${type}-এর দাওয়াতের আবেদন`;
}

function getCleanInvitationIntroParts(data: FounderInvitationData): {
  applicantName: string;
  applicantPhone: string;
  applicantAddress: string;
} {
  const applicantName =
    data.applicantName?.trim() ||
    data.organizerNameAndRole.split('—')[0].replace(/\(.*?\)/g, '').trim() ||
    data.organizerNameAndRole;

  const applicantPhone =
    data.applicantPhone?.trim() ||
    data.phone.split('|')[0].trim() ||
    data.phone;

  const applicantAddress =
    data.applicantAddress?.trim() ||
    data.venueAddressAndDistance
      .replace(/\|?\s*ম্যাপ লিংক:.*$/i, '')
      .replace(/বিভাগ:\s*|জেলা:\s*|উপজেলা\/থানা:\s*|বিস্তারিত ঠিকানা:\s*/g, '')
      .split('|')
      .map((s) => s.trim())
      .filter(Boolean)
      .join(', ');

  return { applicantName, applicantPhone, applicantAddress };
}

export function generateFounderInvitationEmailHtml(
  data: FounderInvitationData,
  submissionTime?: string
): string {
  const recipientEmail = RECIPIENT_EMAIL;
  const timeText = submissionTime || formatBengaliDateTimeWithAmPm(new Date());
  const dynamicTitle = getDynamicInvitationHeaderTitle(data.invitationType);
  const { applicantName, applicantPhone, applicantAddress } = getCleanInvitationIntroParts(data);

  const rows: Array<[string, string]> = [
    ['রেফারেন্স কোড', data.referenceCode],
    ['দাওয়াতের ধরন', data.invitationType],
    ['আবেদনকারীর নাম ও পদবি', data.organizerNameAndRole],
    ['যোগাযোগ মোবাইল নম্বর', data.phone],
    ['প্রস্তাবিত তারিখ', data.proposedDateTime],
    ['প্রোগ্রামের স্থান ও পূর্ণ ঠিকানা', data.venueAddressAndDistance],
    ['মসজিদ / মাদরাসা / প্রতিষ্ঠান', data.institutionName],
  ];

  if (data.chiefOrganizerInfo) {
    rows.push(['প্রধান আয়োজকের তথ্য', data.chiefOrganizerInfo]);
  }
  if (data.majlisDetails) {
    rows.push(['মাহফিল ও আলোচনার বিবরণ', data.majlisDetails]);
  }
  rows.push(['প্রত্যাশিত শ্রোতা ও নিরাপত্তা', data.expectedAudienceAndProtocol]);
  rows.push(['যাতায়াত ও ব্যবস্থাপনা', data.travelHospitalityAssurance]);
  if (data.adminAndVolunteerInfo) {
    rows.push(['প্রশাসন ও ভলান্টিয়ার', data.adminAndVolunteerInfo]);
  }
  if (data.religiousAndSocialContext) {
    rows.push(['দলীয় ও সামাজিক প্রেক্ষাপট', data.religiousAndSocialContext]);
  }
  rows.push(['হাদিয়া ও সম্মাননা', data.hadiyaConfirmation]);
  rows.push(['নীতিমালা ও শর্তাবলি সম্মতি', data.agreedToTerms ? 'হ্যাঁ, সম্মতি প্রদান করা হয়েছে' : 'অসম্মত']);
  rows.push(['আবেদনের সময়', timeText]);

  const rowsHtml = rows
    .map(
      ([label, value], index) => `
        <tr style="page-break-inside: avoid; break-inside: avoid; background-color: ${index % 2 === 0 ? '#ffffff' : '#f8fafc'};">
          <td style="padding: 7px 11px; border: 1px solid #cbd5e1; background-color: #f1f5f9; color: #334155; font-weight: 600; width: 35%; vertical-align: top; word-break: break-word;">${escapeHtml(label)}</td>
          <td style="padding: 7px 11px; border: 1px solid #cbd5e1; color: #0f172a; vertical-align: top; word-break: break-word;">${escapeHtml(value)}</td>
        </tr>`
    )
    .join('');

  return `
<div style="margin: 0; padding: 0; background-color: #ffffff;">
<style>
  @media print {
    @page { size: A4; margin: 10mm 12mm; }
    html, body { background: #ffffff !important; margin: 0 !important; padding: 0 !important; height: auto !important; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
    .no-print, .gmail_attr, .gmail_quote_container { display: none !important; }
    .zf-print-card { max-width: 100% !important; width: 100% !important; margin: 0 !important; border: 1px solid #cbd5e1 !important; box-shadow: none !important; }
    .zf-print-table { width: 100% !important; page-break-inside: auto !important; break-inside: auto !important; }
    .zf-print-table tr { page-break-inside: avoid !important; break-inside: avoid !important; }
  }
</style>
<div class="zf-print-card" style="font-family: 'Noto Sans Bengali', Arial, sans-serif; max-width: 720px; margin: 0 auto; color: #0f172a; line-height: 1.5; background-color: #ffffff; border: 1px solid #cbd5e1; border-radius: 8px; overflow: hidden;">
  <div style="padding: 15px 18px; background-color: #064E3B; color: #ffffff; border-bottom: 3px solid #D4AF37; text-align: center;">
    <div style="font-size: 20px; font-weight: 700; line-height: 1.35; text-align: center;">${escapeHtml(dynamicTitle)}</div>
    <div style="font-size: 12.5px; color: #e2e8f0; margin-top: 4px; text-align: center;">জিকরুল্লাহ ফাউন্ডেশন &bull; রেজিস্ট্রেশন কোড: <b style="color: #fde68a;">${escapeHtml(data.referenceCode)}</b></div>
  </div>
  <div style="padding: 14px 18px; background-color: #ffffff;">
    <p style="margin: 0 0 12px 0; padding: 10px 13px; background-color: #f8fafc; border-left: 3.5px solid #064E3B; border-radius: 4px; font-size: 13.5px; line-height: 1.65; color: #1e293b;">
      আমি <b>${escapeHtml(applicantName)}</b>, ${escapeHtml(applicantAddress)} থেকে, মোবাইল <b>${escapeHtml(applicantPhone)}</b>, <b>${escapeHtml(data.invitationType)}</b>-এর জন্য আবেদন করছি। অনুগ্রহ করে আমাদের দাওয়াতে অংশগ্রহণের সদয় অনুমতি ও সময়সূচি প্রদানের জন্য বিনীত অনুরোধ জানাচ্ছি।
    </p>
    <div style="font-size: 13px; font-weight: 700; color: #064E3B; margin: 0 0 6px 0; border-left: 3.5px solid #064E3B; padding-left: 8px; page-break-after: avoid; break-after: avoid;">
      দাওয়াত আবেদনের বিস্তারিত বিবরণ
    </div>
    <table class="zf-print-table" cellpadding="0" cellspacing="0" border="1" style="width: 100%; border-collapse: collapse; border: 1px solid #cbd5e1; font-size: 12.5px; line-height: 1.48; page-break-inside: auto; break-inside: auto;">
      <tbody>${rowsHtml}
      </tbody>
    </table>
    <div style="margin-top: 14px; padding: 9px 12px; background-color: #f8fafc; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 11.5px; color: #334155; text-align: center; page-break-inside: avoid; break-inside: avoid;">
      ইমেইল: <b>${escapeHtml(recipientEmail)}</b> &nbsp;|&nbsp; ওয়েবসাইট: <b>www.zikrullahfoundation.com</b>
    </div>
  </div>
</div>
</div>`.trim();
}

export function generateFounderInvitationEmailContent(data: FounderInvitationData): {
  recipientEmail: string;
  subject: string;
  body: string;
  htmlBody: string;
} {
  const recipientEmail = RECIPIENT_EMAIL;
  const submissionTime = formatBengaliDateTimeWithAmPm(new Date());
  const dynamicTitle = getDynamicInvitationHeaderTitle(data.invitationType);
  const { applicantName, applicantPhone, applicantAddress } = getCleanInvitationIntroParts(data);
  const subject = `[${dynamicTitle} • ${data.referenceCode}] ${data.institutionName}`;

  const bodyLines = [
    dynamicTitle,
    `জিকরুল্লাহ ফাউন্ডেশন • রেজিস্ট্রেশন কোড: ${data.referenceCode}`,
    '========================================',
    '',
    `আমি ${applicantName}, ${applicantAddress} থেকে, মোবাইল ${applicantPhone}, ${data.invitationType}-এর জন্য আবেদন করছি। অনুগ্রহ করে আমাদের দাওয়াতে অংশগ্রহণের সদয় অনুমতি ও সময়সূচি প্রদানের জন্য বিনীত অনুরোধ জানাচ্ছি।`,
    '',
    `১. দাওয়াতের ধরন: ${data.invitationType}`,
    `২. আবেদনকারীর নাম ও পদবি: ${data.organizerNameAndRole}`,
    `৩. মোবাইল নম্বর: ${data.phone}`,
    `৪. প্রস্তাবিত তারিখ: ${data.proposedDateTime}`,
    `৫. প্রোগ্রামের স্থান ও ঠিকানা: ${data.venueAddressAndDistance}`,
    `৬. মসজিদ / মাদরাসা / প্রতিষ্ঠান: ${data.institutionName}`,
    data.chiefOrganizerInfo ? `৭. প্রধান আয়োজকের তথ্য: ${data.chiefOrganizerInfo}` : '',
    data.majlisDetails ? `৮. মাহফিল ও আলোচনার বিবরণ: ${data.majlisDetails}` : '',
    `৯. প্রত্যাশিত শ্রোতা ও নিরাপত্তা: ${data.expectedAudienceAndProtocol}`,
    `১০. যাতায়াত ও ব্যবস্থাপনা: ${data.travelHospitalityAssurance}`,
    data.adminAndVolunteerInfo ? `১১. প্রশাসন ও ভলান্টিয়ার: ${data.adminAndVolunteerInfo}` : '',
    data.religiousAndSocialContext ? `১২. দলীয় ও সামাজিক প্রেক্ষাপট: ${data.religiousAndSocialContext}` : '',
    `১৩. হাদিয়া ও সম্মাননা: ${data.hadiyaConfirmation}`,
    `১৪. নীতিমালা ও শর্তাবলি সম্মতি: ${data.agreedToTerms ? 'হ্যাঁ, সম্মত' : 'না'}`,
    '',
    `আবেদনের সময়: ${submissionTime}`,
    `ইমেইল: ${recipientEmail}`,
    'ওয়েবসাইট: www.zikrullahfoundation.com',
  ].filter(Boolean);

  const body = bodyLines.join('\n');
  const htmlBody = generateFounderInvitationEmailHtml(data, submissionTime);

  return { recipientEmail, subject, body, htmlBody };
}

export async function sendFounderInvitationEmail(data: FounderInvitationData): Promise<{
  success: boolean;
  mailtoUrl: string;
  gmailUrl: string;
  sentViaWebhook: boolean;
}> {
  const { recipientEmail, subject, body, htmlBody } = generateFounderInvitationEmailContent(data);
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipientEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const mailtoUrl = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const submissionTime = formatBengaliDateTimeWithAmPm(new Date());

  const structuredFields: Record<string, string> = {
    'রেফারেন্স কোড': data.referenceCode,
    'দাওয়াতের ধরন': data.invitationType,
    'আবেদনকারীর নাম ও পদবি': data.organizerNameAndRole,
    'মোবাইল নম্বর': data.phone,
    'প্রস্তাবিত তারিখ': data.proposedDateTime,
    'প্রোগ্রামের স্থান ও ঠিকানা': data.venueAddressAndDistance,
    'মসজিদ / মাদরাসা / প্রতিষ্ঠান': data.institutionName,
    ...(data.chiefOrganizerInfo ? { 'প্রধান আয়োজকের তথ্য': data.chiefOrganizerInfo } : {}),
    ...(data.majlisDetails ? { 'মাহফিল ও আলোচনার বিবরণ': data.majlisDetails } : {}),
    'প্রত্যাশিত শ্রোতা ও নিরাপত্তা': data.expectedAudienceAndProtocol,
    'যাতায়াত ও ব্যবস্থাপনা': data.travelHospitalityAssurance,
    ...(data.adminAndVolunteerInfo ? { 'প্রশাসন ও ভলান্টিয়ার': data.adminAndVolunteerInfo } : {}),
    ...(data.religiousAndSocialContext ? { 'দলীয় ও সামাজিক প্রেক্ষাপট': data.religiousAndSocialContext } : {}),
    'হাদিয়া ও সম্মাননা': data.hadiyaConfirmation,
    'আবেদনের সময়': submissionTime,
    'ওয়েবসাইট': 'https://www.zikrullahfoundation.com',
  };

  let sentViaWebhook = false;
  try {
    if (getEmailWebhookUrl()) {
      sentViaWebhook = await sendViaCustomHtmlWebhook({
        to: recipientEmail,
        recipientEmail,
        subject,
        htmlBody,
        html: htmlBody,
        textBody: body,
        body,
        formType: 'volunteer',
        submissionType: 'invitation',
        name: data.organizerNameAndRole,
        phone: data.phone,
        address: data.venueAddressAndDistance,
        fullAddress: data.venueAddressAndDistance,
        message: body,
        submissionTime,
        fields: structuredFields,
        data: {
          referenceCode: data.referenceCode,
          name: data.organizerNameAndRole,
          phone: data.phone,
          institutionName: data.institutionName,
          invitationType: data.invitationType,
          proposedDateTime: data.proposedDateTime,
          venueAddressAndDistance: data.venueAddressAndDistance,
          submissionTime,
        },
      });
    } else {
      sentViaWebhook = await sendViaFormSubmit(recipientEmail, subject, structuredFields);
    }
  } catch (err) {
    console.warn('Founder invitation background dispatch notice:', err);
  }

  return {
    success: true,
    mailtoUrl,
    gmailUrl,
    sentViaWebhook,
  };
}

