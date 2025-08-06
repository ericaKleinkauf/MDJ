const enviarBtn = document.getElementById("enviarBtn");

import nodemailer from "nodemailer";

enviarBtn.addEventListener("click", async (e) => {
    e.preventDefault();

    const mensagem = document.getElementById("contactText");

let transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: "suportemanualdojovem@gmail.com",
    pass: "suporteMDJ123"
  }
})

transporter.sendMail({
  from: 'guilherme quaiato <suportemanualdojovem@gmail.com>',
  to: 'suportemanualdojovem@gmail.com',
  subject: 'feedback do usuário',
  text: mensagem,
  html: "<p>Suporte manual do jovem</p>"
}).then(message => {
  console.log(message)
}).catch(err => {
  console.log(err)
})

})
