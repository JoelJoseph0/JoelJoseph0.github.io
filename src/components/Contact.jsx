import { useState } from 'react'
import { links, profile } from '../data/content'
import SectionHead from './SectionHead'
import { ArrowUpRight, Check, Code, Github, Linkedin, Mail, Phone, Send } from './icons'

export default function Contact() {
  const [sent, setSent] = useState(false)

  // Static site: the form opens the visitor's email app with the message filled in.
  const onSubmit = (e) => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const subject = `Portfolio message from ${f.get('name')}`
    const body = `${f.get('message')}\n\n— ${f.get('name')} (${f.get('email')})`
    window.location.href = `mailto:${links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
    setTimeout(() => setSent(false), 5000)
  }

  const rows = [
    { icon: Mail, label: links.email, href: `mailto:${links.email}` },
    { icon: Linkedin, label: 'LinkedIn', href: links.linkedin },
    { icon: Github, label: 'GitHub', href: links.github },
    { icon: Code, label: 'LeetCode', href: links.leetcode },
  ]
  if (links.showPhone) rows.splice(1, 0, { icon: Phone, label: links.phone, href: `tel:${links.phone.replace(/\s/g, '')}` })

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHead
          num="07"
          label="Contact"
          title="Let us build something."
          intro={`${profile.openTo}. If you have a role, a project or just a question, I would like to hear from you.`}
        />
        <div className="contact">
          <div className="contact__links reveal">
            {rows.map(({ icon: Icon, label, href }) => (
              <a key={label} href={href} className="clink" target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                <span className="clink__icon">
                  <Icon />
                </span>
                <span>{label}</span>
                <ArrowUpRight width={18} height={18} />
              </a>
            ))}
            <p className="contact__loc">Based in {profile.location}. Replies usually within a day or two.</p>
          </div>

          <form className="form card reveal" onSubmit={onSubmit} style={{ '--d': '100ms' }}>
            <label>
              Name
              <input name="name" required autoComplete="name" placeholder="Your name" />
            </label>
            <label>
              Email
              <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
            </label>
            <label>
              Message
              <textarea name="message" required rows="5" placeholder="What would you like to talk about?" />
            </label>
            <button className="btn btn--primary" type="submit">
              {sent ? <Check /> : <Send />} {sent ? 'Opening your email app…' : 'Send message'}
            </button>
            <small>This opens your email app with the message ready to send.</small>
          </form>
        </div>
      </div>
    </section>
  )
}

const YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          © {YEAR} {profile.name}. Built with React and Three.js.
        </p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  )
}
