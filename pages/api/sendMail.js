import nodemailer from 'nodemailer'

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { name, count } = req.body

    let transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'tt16052025@gmail.com',
        pass: process.env.EMAIL_PASS
      }
    })

    try {
      await transporter.sendMail({
        from: 'tt16052025@gmail.com',
        to: 'tt16052025@gmail.com',
        subject: 'Yeni Katılım Bildirimi',
        text: `Ad: ${name}, Katılımcı Sayısı: ${count}`
      })
      res.status(200).json({ message: 'Mail gönderildi' })
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  } else {
    res.status(405).json({ message: 'Method not allowed' })
  }
}
