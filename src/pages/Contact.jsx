/*
  File: Contact.jsx
  Student: Ulises Arcentales
  Student ID: 301142094
  Date: 2025-09-25
  Description: Contact page with contact info and interactive contact form.
*/

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Contact() {
  const nav = useNavigate()
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', contact: '', message: '' })

  function onChange(e) { setForm({ ...form, [e.target.name]: e.target.value }) }
  function onSubmit(e) { e.preventDefault(); alert(`Thanks ${form.firstName}! Your message was captured.`); nav('/') }

  return (
    <>
      <h1>Contact</h1>
      <div>
        <p><strong>Email:</strong> ulisesarcent@gmail.com</p>
        <p><strong>Phone Number:</strong> 647-551-8631</p>
      </div>
      <form onSubmit={onSubmit}>
        <input name="firstName" placeholder="First Name" required value={form.firstName} onChange={onChange} />
        <input name="lastName" placeholder="Last Name" required value={form.lastName} onChange={onChange} />
        <input type="email" name="email" placeholder="Email" required value={form.email} onChange={onChange} />
        <input name="contact" placeholder="Contact Number" value={form.contact} onChange={onChange} />
        <textarea name="message" rows="4" placeholder="Message" required value={form.message} onChange={onChange} />
        <button type="submit">Send</button>
      </form>
    </>
  )
}
export default Contact
