import express from "express";
import nodemailer from "nodemailer";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config(); 

const app = express();
app.use(cors());
app.use(express.json());

const transporter = nodemailer.createTransport({
  service: "gmail", 
  auth: {
    user: process.env.EMAIL_USER, 
    pass: process.env.EMAIL_PASS, 
  },
});

app.post("/send", async (req, res) => {
  const { nom, telephone, email, sujet, message } = req.body;

  try {
    await transporter.sendMail({
      from: `"${nom}" <${email}>`,
      to: process.env.EMAIL_TO, 
      subject: sujet,
      text: `
        Nom : ${nom}
        Téléphone : ${telephone}
        Email : ${email}
        Sujet : ${sujet}
        Message :
        ${message}
      `,
    });

    res.json({ success: true, message: " Email envoyé avec succès !" });
  } catch (error) {
    console.error(" Erreur :", error);
    res.status(500).json({ success: false, message: "Erreur lors de l'envoi de l'email." });
  }
});

app.get("/", async (req, res) => {
   res.json({ message: " Hello world !" });
})

app.listen(process.env.PORT || 5000, () => {
  console.log(`Backend lancé sur http://localhost:${process.env.PORT || 5000}`);
});
