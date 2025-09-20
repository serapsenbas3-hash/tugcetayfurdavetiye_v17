import { useState } from 'react'

export default function RSVP() {
  const [name, setName] = useState('')
  const [count, setCount] = useState(1)

  const handleSubmit = (e) => {
    e.preventDefault()
    fetch('/api/sendMail', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, count })
    })
    alert('Katılım bilginiz gönderildi!')
  }

  return (
    <div className="page rsvp">
      <h2>Katılım Bildirimi</h2>
      <form onSubmit={handleSubmit} className="form">
        <label>Adınız Soyadınız:</label>
        <input value={name} onChange={(e) => setName(e.target.value)} required />
        <label>Katılımcı Sayısı:</label>
        <input type="number" value={count} min="1" onChange={(e) => setCount(e.target.value)} required />
        <button type="submit" className="button green">Gönder</button>
      </form>
    </div>
  )
}
