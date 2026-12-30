const { sendMail } = require("../service/mailerService");
const crypto = require("crypto");
const {
  enqueueLiveEnquiry,
  deliverQueuedLiveEnquiry,
} = require("../service/liveEnquiryService");

// Stops a double-click, an accidental refresh, or a client retry from
// creating another email for the same enquiry. This process is single-server,
// so an in-memory window is sufficient here.
const recentEnquiries = new Map();
const DUPLICATE_ENQUIRY_WINDOW_MS = 60 * 1000;

const getEnquiryFingerprint = (values) =>
  crypto
    .createHash("sha256")
    .update(values.map((value) => String(value || "").trim().toLowerCase()).join("|"))
    .digest("hex");

const clearExpiredEnquiries = () => {
  const now = Date.now();
  for (const [fingerprint, entry] of recentEnquiries) {
    if (!entry.inFlight && now - entry.createdAt > DUPLICATE_ENQUIRY_WINDOW_MS) {
      recentEnquiries.delete(fingerprint);
    }
  }
};

/* =========================================================
   EMAIL ASSETS
   =========================================================

   IMPORTANT:
   Email ke andar relative paths jaise:
   /logo.png
   ../images/logo.png

   kaam nahi karenge.

   Hamesha public absolute HTTPS URLs use karo.

   Example:
   https://brainadzlive.in/email-assets/logo.png
========================================================= */

const EMAIL_ASSET_BASE_URL = (
  process.env.EMAIL_ASSET_BASE_URL ||
  "https://brainadzlive.com/enquire-form"
).replace(/\/$/, "");

// Version query Gmail ke failed-image proxy cache ko invalidate karti hai.
const EMAIL_ASSET_VERSION = "20260714";

const emailAssetUrl = (fileName) =>
  `${EMAIL_ASSET_BASE_URL}/${fileName}?v=${EMAIL_ASSET_VERSION}`;

const EMAIL_ASSETS = {
  // Top main BrainADZ Live logo
  mainLogo: emailAssetUrl("BrainADZLive.png"),

  // Main enquiry heading ke left wala circular icon
  enquiryIcon: emailAssetUrl("BrainADZ-Icon.png"),

  // Bottom Thank You section wala small logo/icon
  footerIcon: emailAssetUrl("BrainADZ-Icon.png"),

  // Table row icons
  nameIcon: emailAssetUrl("name.svg"),

  emailIcon: emailAssetUrl("email.svg"),

  phoneIcon: emailAssetUrl("phn.svg"),

  companyIcon: emailAssetUrl("company.svg"),

  solutionIcon: emailAssetUrl("solutions.svg"),

  serviceIcon: emailAssetUrl("services.svg"),

  messageIcon: emailAssetUrl("message.svg"),

  pageUrlIcon: emailAssetUrl("url.svg"),

  submittedIcon: emailAssetUrl("submitted.svg"),
};

/* =========================================================
   ENQUIRY RECIPIENTS
========================================================= */

const getEnquiryRecipients = () => {
  const recipients = [
    process.env.ENQUIRY_EMAIL_1,
    process.env.ENQUIRY_EMAIL_2,
    process.env.ENQUIRY_EMAIL_3 || "social@brainadz.com",
  ]
    .map((email) => String(email || "").trim())
    .filter(Boolean);

  // Duplicate email IDs remove kar do.
  return [...new Set(recipients)];
};



/* =========================================================
   HTML ESCAPE
========================================================= */

const escapeHtml = (value = "") => {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
};


/* =========================================================
   EMAIL VALIDATION
========================================================= */

const isValidEmail = (email = "") => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
};


/* =========================================================
   CREATE DETAIL ROW
========================================================= */

const createDetailRow = ({
  icon,
  label,
  value,
  isLink = false,
  href = "",
  isMessage = false,
  isLast = false,
}) => {
  const borderStyle = isLast
    ? ""
    : "border-bottom:1px solid #e2e8f0;";

  const valueContent = isLink
    ? `
      <a
        href="${href}"
        target="_blank"
        style="
          color:#0b63e5;
          text-decoration:none;
          font-size:15px;
          font-weight:500;
          line-height:1.6;
          word-break:break-word;
        "
      >
        ${value}
      </a>
    `
    : `
      <div
        style="
          color:#26364d;
          font-size:${isMessage ? "15px" : "15px"};
          font-weight:${isMessage ? "400" : "500"};
          line-height:${isMessage ? "1.75" : "1.6"};
          word-break:break-word;
          white-space:pre-line;
        "
      >
        ${value}
      </div>
    `;

  return `
    <tr class="detail-row${isLast ? " detail-row--last" : ""}">
      <td
        class="detail-label"
        style="
          width:200px;
          padding:15px 18px;
          vertical-align:${isMessage ? "top" : "middle"};
          ${borderStyle}
          border-right:1px solid #e2e8f0;
        "
      >
        <table
          cellpadding="0"
          cellspacing="0"
          border="0"
          role="presentation"
        >
          <tr>
            <td
              width="28"
              valign="${isMessage ? "top" : "middle"}"
              style="padding-right:12px;"
            >
              <img
                src="${icon}"
                alt=""
                width="20"
                height="20"
                style="
                  display:block;
                  width:20px;
                  height:20px;
                  border:0;
                  object-fit:contain;
                "
              />
            </td>

            <td
              valign="${isMessage ? "top" : "middle"}"
              style="
                color:#172033;
                font-size:15px;
                font-weight:700;
                line-height:1.5;
                white-space:nowrap;
              "
            >
              ${label}
            </td>
          </tr>
        </table>
      </td>

      <td
        class="detail-value"
        style="
          padding:15px 22px;
          vertical-align:${isMessage ? "top" : "middle"};
          ${borderStyle}
        "
      >
        ${valueContent}
      </td>
    </tr>
  `;
};


/* =========================================================
   SEND ENQUIRY EMAIL
========================================================= */

const sendEnquireNow = async (req, res) => {
  let enquiryFingerprint;
  let enquiryReservation;
  res.set("Cache-Control", "no-store");
  const respond = (status, body) => {
    if (enquiryReservation) {
      enquiryReservation.inFlight = null;
      enquiryReservation.resolve({ status, body });
    }
    return res.status(status).json(body);
  };

  try {
    const {
      name,
      email,
      phone,
      company,
      location,
      solution,
      service,
      message,
      pageUrl,
    } = req.body;


    /* =====================================================
       REQUIRED FIELDS
    ===================================================== */

    const city = typeof location === "string" ? location.trim() : "";
    if (!city || city.length > 200) {
      return res.status(400).json({
        success: false,
        message: "Please enter your city or area (up to 200 characters).",
      });
    }

    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name, email and phone are required.",
      });
    }


    /* =====================================================
       VALIDATE EMAIL
    ===================================================== */

    const rawEmail = String(email).trim();

    if (!isValidEmail(rawEmail)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    const phoneDigits = String(phone).replace(/\D/g, "");
    const normalizedPhone =
      phoneDigits.length === 12 && phoneDigits.startsWith("91")
        ? phoneDigits.slice(2)
        : phoneDigits;

    if (!/^\d{10}$/.test(normalizedPhone)) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid 10-digit phone number.",
      });
    }


    /* =====================================================
       SAFE VALUES
    ===================================================== */

    const safeName = escapeHtml(String(name).trim());
    const safeEmail = escapeHtml(rawEmail);
    const safePhone = escapeHtml(`+91 ${normalizedPhone}`);

    const safeCompany = escapeHtml(
      company || "Not provided"
    );

    const safeSolution = escapeHtml(
      solution || "Not selected"
    );

    const safeService = escapeHtml(
      service || "Not selected"
    );

    const safeMessage = escapeHtml(
      message || "No message provided"
    );

    const rawPageUrl = String(pageUrl || "").trim();
    const hasValidPageUrl = /^https?:\/\//i.test(rawPageUrl);
    const safePageUrl = escapeHtml(
      hasValidPageUrl ? rawPageUrl : "Not available"
    );

    enquiryFingerprint = getEnquiryFingerprint([
      name,
      rawEmail,
      normalizedPhone,
      company,
      city,
      solution,
      service,
      message,
      rawPageUrl,
    ]);

    clearExpiredEnquiries();
    const existing = recentEnquiries.get(enquiryFingerprint);
    if (existing?.inFlight) {
      const result = await existing.inFlight;
      return res.status(result.status).json(result.body);
    }
    if (existing?.emailSent) {
      return res.status(200).json({
        success: true,
        message: "This enquiry was already submitted.",
      });
    }
    enquiryReservation = existing || {
      requestId: crypto.randomUUID(),
      createdAt: Date.now(),
      emailSent: false,
    };
    enquiryReservation.inFlight = new Promise((resolve) => {
      enquiryReservation.resolve = resolve;
    });
    recentEnquiries.set(enquiryFingerprint, enquiryReservation);

    // Persist the CRM copy before sending email so a CRM outage cannot lose it.
    await enqueueLiveEnquiry({
      requestId: enquiryReservation.requestId,
      submittedAt: new Date(enquiryReservation.createdAt).toISOString(),
      name: String(name).trim().slice(0, 160),
      email: rawEmail.toLowerCase(),
      phone: `+91 ${normalizedPhone}`,
      company: String(company || "").trim().slice(0, 200),
      location: city,
      serviceCategory: String(solution || "").trim().slice(0, 160),
      service: String(service || "").trim().slice(0, 240),
      message: String(message || "").trim().slice(0, 10000),
      pageUrl: hasValidPageUrl ? rawPageUrl.slice(0, 2048) : "",
    });

    /* =====================================================
       SUBMITTED DATE & TIME
    ===================================================== */

    const submittedOn = new Intl.DateTimeFormat(
      "en-IN",
      {
        timeZone: "Asia/Kolkata",
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }
    ).format(new Date());


    /* =====================================================
       SEND EMAIL
    ===================================================== */

    const enquiryRecipients = getEnquiryRecipients();

    if (enquiryRecipients.length < 2) {
      console.error(
        "Both ENQUIRY_EMAIL_1 and ENQUIRY_EMAIL_2 must be configured in .env"
      );

      return respond(500, {
        success: false,
        message: "Enquiry email recipients are not configured properly.",
      });
    }

    await sendMail({
      // String form Nodemailer aur most custom wrappers dono ke saath safe hai.
      to: enquiryRecipients.join(", "),
      replyTo: rawEmail,

      subject: `New Website Enquiry Received - ${safeName}`,

      html: `
<!DOCTYPE html>

<html lang="en">

<head>

  <meta charset="UTF-8" />

  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  />

  <meta
    name="color-scheme"
    content="light"
  />

  <meta
    name="supported-color-schemes"
    content="light"
  />

  <title>
    New Website Enquiry Received
  </title>

  <style>
    @media only screen and (max-width: 600px) {
      .email-outer { padding: 0 !important; }
      .email-shell { width: 100% !important; border-radius: 0 !important; }
      .email-logo-cell { padding: 22px 20px 16px !important; }
      .email-divider { padding: 0 20px !important; }
      .email-section { padding: 22px 20px !important; }
      .email-heading-icon, .email-heading-text { display: block !important; width: auto !important; }
      .email-heading-icon { padding: 0 0 14px !important; }
      .email-heading-text h1 { font-size: 22px !important; }
      .detail-label, .detail-value { display: block !important; width: auto !important; }
      .detail-label { padding: 14px 16px 5px !important; border-right: 0 !important; border-bottom: 0 !important; }
      .detail-value { padding: 0 16px 14px !important; border-bottom: 1px solid #e2e8f0 !important; }
      .detail-row--last .detail-value { border-bottom: 0 !important; }
      .email-footer { padding: 0 20px 22px !important; }
      .email-note { padding: 14px 20px 18px !important; }
    }
  </style>

</head>


<body
  style="
    margin:0;
    padding:0;
    background:#f5f7fb;
    font-family:Arial,Helvetica,sans-serif;
    color:#172033;
  "
>


  <!-- EMAIL BACKGROUND -->

  <table
    width="100%"
    cellpadding="0"
    cellspacing="0"
    border="0"
    role="presentation"
    style="
      width:100%;
      background:#f5f7fb;
    "
  >

    <tr>

      <td
        align="center"
        class="email-outer"
        style="
          padding:32px 12px;
        "
      >


        <!-- MAIN EMAIL CONTAINER -->

        <table
          class="email-shell"
          width="100%"
          cellpadding="0"
          cellspacing="0"
          border="0"
          role="presentation"
          style="
            width:100%;
            max-width:760px;
            background:#ffffff;
            border:1px solid #e2e8f0;
            border-radius:18px;
            border-collapse:separate;
            overflow:hidden;
          "
        >


          <!-- =================================================
               TOP LOGO AREA
          ================================================== -->

          <tr>

            <td
              align="center"
              class="email-logo-cell"
              style="
                padding:28px 28px 18px;
                background:#ffffff;
              "
            >

              <img
                src="${EMAIL_ASSETS.mainLogo}"
                alt="BrainADZ Live"
                width="260"
                style="
                  display:block;
                  width:260px;
                  max-width:100%;
                  height:auto;
                  margin:0 auto;
                  border:0;
                "
              />

            </td>

          </tr>


          <!-- BLUE DIVIDER -->

          <tr>

            <td
              class="email-divider"
              style="
                padding:0 32px;
              "
            >

              <div
                style="
                  width:100%;
                  height:4px;
                  background:#1769e0;
                  border-radius:10px;
                "
              ></div>

            </td>

          </tr>


          <!-- =================================================
               HEADING SECTION
          ================================================== -->

          <tr>

            <td
              class="email-section"
              style="
                padding:28px 32px 22px;
              "
            >

              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                role="presentation"
              >

                <tr>


                  <!-- HEADING ICON -->

                  <td
                    class="email-heading-icon"
                    width="78"
                    valign="middle"
                    style="
                      width:78px;
                      padding-right:18px;
                    "
                  >

                    <table
                      width="70"
                      height="70"
                      cellpadding="0"
                      cellspacing="0"
                      border="0"
                      role="presentation"
                      style="
                        width:70px;
                        height:70px;
                        background:#1769e0;
                        border-radius:50%;
                      "
                    >

                      <tr>

                        <td
                          align="center"
                          valign="middle"
                        >

                          <img
                            src="${EMAIL_ASSETS.enquiryIcon}"
                            alt=""
                            width="34"
                            height="34"
                            style="
                              display:block;
                              width:34px;
                              height:34px;
                              object-fit:contain;
                              border:0;
                            "
                          />

                        </td>

                      </tr>

                    </table>

                  </td>


                  <!-- HEADING TEXT -->

                  <td
                    valign="middle"
                    class="email-heading-text"
                  >

                    <h1
                      style="
                        margin:0;
                        color:#10223f;
                        font-size:26px;
                        font-weight:700;
                        line-height:1.25;
                        letter-spacing:-0.4px;
                      "
                    >
                      New Website Enquiry Received
                    </h1>

                    <p
                      style="
                        margin:8px 0 0;
                        color:#5f6b7a;
                        font-size:15px;
                        line-height:1.6;
                      "
                    >
                      A new enquiry has been submitted through your website.
                    </p>

                  </td>


                </tr>

              </table>

            </td>

          </tr>


          <!-- =================================================
               DETAILS TABLE
          ================================================== -->

          <tr>

            <td
              class="email-section"
              style="
                padding:0 32px 28px;
              "
            >

              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                role="presentation"
                style="
                  width:100%;
                  background:#ffffff;
                  border:1px solid #dfe5ee;
                  border-radius:14px;
                  border-collapse:separate;
                  overflow:hidden;
                "
              >

                ${createDetailRow({
                  icon: EMAIL_ASSETS.nameIcon,
                  label: "Name:",
                  value: safeName,
                })}


                ${createDetailRow({
                  icon: EMAIL_ASSETS.emailIcon,
                  label: "Email:",
                  value: safeEmail,
                  isLink: true,
                  href: `mailto:${rawEmail}`,
                })}


                ${createDetailRow({
                  icon: EMAIL_ASSETS.phoneIcon,
                  label: "Phone:",
                  value: safePhone,
                })}


                ${createDetailRow({
                  icon: EMAIL_ASSETS.companyIcon,
                  label: "Company:",
                  value: safeCompany,
                })}


                ${createDetailRow({
                  icon: EMAIL_ASSETS.pageUrlIcon,
                  label: "Location:",
                  value: escapeHtml(city),
                })}


                ${createDetailRow({
                  icon: EMAIL_ASSETS.solutionIcon,
                  label: "Solution:",
                  value: safeSolution,
                })}


                ${createDetailRow({
                  icon: EMAIL_ASSETS.serviceIcon,
                  label: "Service:",
                  value: safeService,
                })}


                ${createDetailRow({
                  icon: EMAIL_ASSETS.messageIcon,
                  label: "Message:",
                  value: safeMessage,
                  isMessage: true,
                })}


                ${createDetailRow({
                  icon: EMAIL_ASSETS.pageUrlIcon,
                  label: "Page URL:",
                  value: safePageUrl,
                  isLink: hasValidPageUrl,
                  href: hasValidPageUrl ? safePageUrl : "",
                })}


                ${createDetailRow({
                  icon: EMAIL_ASSETS.submittedIcon,
                  label: "Submitted On:",
                  value: submittedOn,
                  isLast: true,
                })}

              </table>

            </td>

          </tr>


          <!-- =================================================
               FOOTER THANK YOU SECTION
          ================================================== -->

          <tr>

            <td
              class="email-footer"
              style="
                padding:0 32px 28px;
              "
            >

              <table
                width="100%"
                cellpadding="0"
                cellspacing="0"
                border="0"
                role="presentation"
                style="
                  width:100%;
                  background:#f2f7ff;
                  border-radius:14px;
                "
              >

                <tr>

                  <td
                    align="center"
                    style="
                      padding:20px 20px 22px;
                    "
                  >


                    <!-- MANUAL FOOTER LOGO / ICON -->

                    <img
                      src="${EMAIL_ASSETS.footerIcon}"
                      alt="BrainADZ Live"
                      width="48"
                      height="48"
                      style="
                        display:block;
                        width:48px;
                        height:48px;
                        object-fit:contain;
                        margin:0 auto 12px;
                        border:0;
                      "
                    />


                    <p
                      style="
                        margin:0;
                        color:#435067;
                        font-size:15px;
                        line-height:1.5;
                      "
                    >
                      Thank you,
                    </p>


                    <p
                      style="
                        margin:4px 0 0;
                        color:#172033;
                        font-size:16px;
                        font-weight:700;
                        line-height:1.5;
                      "
                    >
                      BrainADZ Live Team
                    </p>


                    <p
                      style="
                        margin:8px 0 0;
                      "
                    >

                      <a
                        href="https://brainadzlive.com"
                        target="_blank"
                        style="
                          color:#1769e0;
                          text-decoration:none;
                          font-size:14px;
                          font-weight:500;
                        "
                      >
                        www.brainadzlive.com
                      </a>

                    </p>


                  </td>

                </tr>

              </table>

            </td>

          </tr>


        </table>


        <!-- SMALL SYSTEM NOTE -->

        <table
          width="100%"
          cellpadding="0"
          cellspacing="0"
          border="0"
          role="presentation"
          style="
            width:100%;
            max-width:760px;
          "
        >

          <tr>

            <td
              align="center"
              class="email-note"
              style="
                padding:16px 12px 0;
              "
            >

              <p
                style="
                  margin:0;
                  color:#8a94a6;
                  font-size:11px;
                  line-height:1.6;
                "
              >
                Automated website enquiry notification from BrainADZ Live.
              </p>

            </td>

          </tr>

        </table>


      </td>

    </tr>

  </table>


</body>

</html>
      `,
    });


    /* =====================================================
       SUCCESS RESPONSE
    ===================================================== */

    enquiryReservation.emailSent = true;
    const crmDelivery = await deliverQueuedLiveEnquiry(enquiryReservation.requestId)
      .catch((error) => {
        console.error("Live enquiry CRM delivery deferred", {
          requestId: enquiryReservation.requestId,
          code: error.code || "OUTBOX_ERROR",
        });
        return { queued: true };
      });
    return respond(200, {
      success: true,
      message: "Enquiry submitted successfully.",
      crmQueued: crmDelivery.queued === true,
    });

  } catch (error) {


    console.error(
      "Enquire now mail error:",
      error
    );

    return respond(500, {
      success: false,
      message: "Failed to send enquiry.",
    });

  }
};


module.exports = {
  sendEnquireNow,
};
