import Link from 'next/link'

export default function Home() {
  return (
    <div className="page">
      <h1>Tuğçe & Tayfur</h1>
      <p>Bir ömür boyu sürecek mutluluğumuza ilk adımı atarken siz değerli dostlarımızı aramızda görmekten onur duyarız.</p>
      <p>Detaylar için aşağı kaydırınız..</p>
      <Link href="/details">➡ Detaylara Git</Link>
    </div>
  )
}
