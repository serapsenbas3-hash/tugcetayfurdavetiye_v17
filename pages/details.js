import Link from 'next/link'

export default function Details() {
  return (
    <div className="page details">
      <h2>Düğün Bilgileri</h2>
      <p>Adres: Ezo Davet 33, Denizköşkler, Dr. Sadık Ahmet Cd., 34315 Avcılar/İstanbul</p>
      <p>Tarih: 4 Ekim 2025 Cumartesi</p>
      <p>Saat: 19:00</p>
      <p>Nikah: 19:15</p>
      <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="button green">Yol Tarifi</a>
      <br /><br />
      <Link href="/rsvp">➡ Katılım Bildir</Link>
    </div>
  )
}
