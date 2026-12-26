import { useEffect, useState } from 'react';

const EMAIL = 'mdshowkotulislam32@gmail.com';
const WA_NUMBER = '8801873886337';
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
  'Hi Showkotul, I saw your portfolio and would love to talk about a project.'
)}`;
const WA_ICON = 'https://cdn.jsdelivr.net/npm/simple-icons@11/icons/whatsapp.svg';

const INDEX = [
  { href: '#top', label: 'Home' },
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#cp', label: 'CP History' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
];

const SOCIALS = [
  { href: WA_URL, label: 'WhatsApp' },
  { href: 'https://github.com/SaKin32', label: 'GitHub' },
  { href: 'https://codeforces.com/profile/Comando_32', label: 'Codeforces' },
  { href: 'https://www.facebook.com/showkotul.islam.16', label: 'Facebook' },
  { href: 'https://www.instagram.com/s___a___k___i__n__32/', label: 'Instagram' },
  { href: 'https://x.com/SaKin_32', label: 'X' },
  { href: 'https://discord.com/users/1158131329016283187', label: 'Discord' },
];

function useDhakaClock() {
  const [time, setTime] = useState('--:--');

  useEffect(() => {
    const update = () => {
      try {
        setTime(
          new Intl.DateTimeFormat('en-US', {
            timeZone: 'Asia/Dhaka',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          }).format(new Date())
        );
      } catch {
        setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
      }
    };
    update();
    const id = window.setInterval(update, 10000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const dhakaTime = useDhakaClock();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // Clipboard fallback ignored
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <footer id="contact">
        <h2>
          Let’s build something <em>limitless.</em>
        </h2>

        <div className="ft-top">
          <div className="ft-mail">
            <small className="ft-label accent">Have a project in mind?</small>
            <button type="button" className="ft-email" onClick={copyEmail}>
              {EMAIL}
            </button>
            <small className="ft-hint">
              {copied ? '✓ Copied to clipboard' : 'Click to copy'}
            </small>
          </div>

          <div className="ft-col">
            <small className="ft-label">Index</small>
            {INDEX.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </div>

          <div className="ft-col">
            <small className="ft-label">Socials</small>
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label} <span className="ft-arrow">↗</span>
              </a>
            ))}
          </div>

          <div className="ft-col ft-time">
            <small className="ft-label">Local time</small>
            <strong>{dhakaTime}</strong>
            <small className="ft-hint">Dhaka, GMT+6</small>
          </div>
        </div>

        <div className="ft-word" aria-hidden="true">
          <span>Showkotul</span>
          <em>Sakin32</em>
        </div>

        <div className="ft-bio">
          <p>
            Md Showkotul Islam (SaKin32) is a web developer &amp; competitive
            programmer in Dhaka, Bangladesh.
          </p>
          <p className="ft-tag">Search “Showkotul Islam SaKin32” on Google to find me.</p>
        </div>

        <div className="ft-end">
          <span>© {new Date().getFullYear()} Md Showkotul Islam · SaKin32</span>
          <span>Designed &amp; built by hand</span>
          <span>Dhaka, Bangladesh</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>

      <a
        className="pill wa float"
        href={WA_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <img src={WA_ICON} alt="" />
        WhatsApp
      </a>
    </>
  );
}
