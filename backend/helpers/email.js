require("dotenv").config();
const SibApiV3Sdk = require("sib-api-v3-sdk");

const defaultClient = SibApiV3Sdk.ApiClient.instance;
defaultClient.authentications["api-key"].apiKey = process.env.BREVO_API_KEY;

const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

const sendEmailOTP = async (toEmail, otp) => {
  try {
    console.log(process.env.BREVO_API_KEY)
    const sendSmtpEmail = {
      to: [{ email: toEmail }],
      sender: { email: "pprrbb2006@gmail.com", name: "Pushkar" },
      subject: "Your OTP Code",
      htmlContent: `<p>Your OTP is <strong>${otp}</strong></p>`,
    };

    await apiInstance.sendTransacEmail(sendSmtpEmail);
    return true;
  } catch (error) {
    console.error("Brevo Error:", error.response?.text || error.message);
    return false;
  }
};
module.exports = { sendEmailOTP };
