import emailjs from "@emailjs/browser";
console.log("KEY:", import.meta.env.VITE_PUBLIC_ID);
emailjs.init(import.meta.env.VITE_PUBLIC_ID);

const SendMail = async (data: Record<string, string>) => {
  return emailjs.send(
    import.meta.env.VITE_SERVICES_ID,
    import.meta.env.VITE_TEMPLATE_ID,
    { ...data }
  );
};

export default SendMail;