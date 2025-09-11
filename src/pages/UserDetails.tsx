import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useUserAddress, useUserName } from '../stores/useUsersStore'

export default function UserDetails() {
  const {id} = useParams<{ id: string }>()
  const userName = useUserName(id!)
  const {address, updateAddress} = useUserAddress(id!);
  const navigate = useNavigate()

  const [form, setForm] = useState(() => ({
    street: address.street ?? '',
    city: address.city ?? '',
    state: address.state ?? '',
    zip: address.zip ?? '',
    country: address.country ?? '',
  }))

  if (!address) {
    return (
      <section>
        <h1>User not found</h1>
        <p>
          <Link to="/users">Back to Users</Link>
        </p>
      </section>
    )
  }

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const {name, value} = e.target
    setForm((f) => ({...f, [name]: value}))
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!id) return
    updateAddress((addr) => {
      addr.street = form.street
      addr.city = form.city
      addr.state = form.state
      addr.zip = form.zip
      addr.country = form.country
    })
    navigate('/users')
  }

  return (
    <section>
      <h1>User Details</h1>
      <p><strong>Name:</strong> {userName}</p>
      <form onSubmit={onSubmit} style={{display: 'grid', gap: 8, maxWidth: 400}}>
        <label>
          Street
          <input name="street" value={form.street} onChange={onChange} placeholder="123 Main St"/>
        </label>
        <label>
          City
          <input name="city" value={form.city} onChange={onChange} placeholder="Anytown"/>
        </label>
        <label>
          State
          <input name="state" value={form.state} onChange={onChange} placeholder="CA"/>
        </label>
        <label>
          ZIP
          <input name="zip" value={form.zip} onChange={onChange} placeholder="90210"/>
        </label>
        <label>
          Country
          <input name="country" value={form.country} onChange={onChange} placeholder="USA"/>
        </label>
        <div style={{display: 'flex', gap: 8}}>
          <button type="submit">Save Address</button>
          <Link to="/users">Back to Users</Link>
        </div>
      </form>
    </section>
  )
}
