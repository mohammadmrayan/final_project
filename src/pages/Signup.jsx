import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Signup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')

  const { signIn } = useAuth()
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    if (password !== confirm) return alert('Passwords do not match')
    localStorage.setItem('demo_user', JSON.stringify({ name, email }))
    signIn({ name, email })
    navigate('/')
  }

  return (
    <section className="section">
      <div className="container max-w-md card p-6">
        <h1 className="section-title">Create account</h1>
        <form className="space-y-4" onSubmit={submit}>
          <input type="text" placeholder="Full name" className="w-full border rounded-xl p-2" value={name} onChange={e=>setName(e.target.value)} required />
          <input type="email" placeholder="Email" className="w-full border rounded-xl p-2" value={email} onChange={e=>setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" className="w-full border rounded-xl p-2" value={password} onChange={e=>setPassword(e.target.value)} required />
          <input type="password" placeholder="Confirm password" className="w-full border rounded-xl p-2" value={confirm} onChange={e=>setConfirm(e.target.value)} required />
          <button className="btn-primary w-full">Sign up</button>
        </form>
      </div>
    </section>
  )
}
