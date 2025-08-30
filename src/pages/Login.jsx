import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { signIn } = useAuth()
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    signIn({ email })
    navigate('/')
  }

  return (
    <section className="section">
      <div className="container max-w-md card p-6">
        <h1 className="section-title">Log in</h1>
        <form className="space-y-4" onSubmit={submit}>
          <input type="email" placeholder="Email" className="w-full border rounded-xl p-2" value={email} onChange={e=>setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" className="w-full border rounded-xl p-2" value={password} onChange={e=>setPassword(e.target.value)} required />
          <button className="btn-primary w-full">Log in</button>
        </form>
      </div>
    </section>
  )
}
