import configData from "./config.json";

export const getConfigData = () => {
  return configData;
};

export const getGmailComposeUrl = () => {
  const { email, emailSubject, emailBody } = configData;
  return (
    "https://mail.google.com/mail/?view=cm&fs=1" +
    `&to=${email}` +
    `&su=${encodeURIComponent(emailSubject)}` +
    `&body=${encodeURIComponent(emailBody)}`
  );
};
