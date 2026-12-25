import { useEffect, useState } from 'react';

const EMAIL = 'mdshowkotulislam32@gmail.com';
const WA_NUMBER = '8801873886337';
const WA_DISPLAY = '+880 1873-886337';
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
  'Hi Showkotul, I saw your portfolio and would love to talk about a project.'
)}`;
const ICON_BASE = 'https://cdn.jsdelivr.net/npm/simple-icons@11/icons/';

const SOCIALS = [
  { href: 'https://github.com/SaKin32', label: 'GitHub', icon: `${ICON_BASE}github.svg` },
  { href: 'https://codeforces.com/profile/Comando_32', label: 'Codeforces', icon: `${ICON_BASE}codeforces.svg` },
  { href: 'https://www.facebook.com/showkotul.islam.16', label: 'Facebook', icon: `${ICON_BASE}facebook.svg` },
  { href: 'https://www.instagram.com/s___a___k___i__n__32/', label: 'Instagram', icon: `${ICON_BASE}instagram.svg` },
  { href: 'https://x.com/SaKin_32', label: 'X', icon: `${ICON_BASE}x.svg` },
  { href: 'https://discord.com/users/1158131329016283187', label: 'Discord', icon: `${ICON_BASE}discord.svg` },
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

        <div className="fg">
          <div>
            <div className="pills">
              <a
                className="pill wa"
                href={WA_URL}
                target="_blank"
                rel="noreferrer"
              >
                <img src={`${ICON_BASE}whatsapp.svg`} alt="" />
                WhatsApp · {WA_DISPLAY}
              </a>
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  className="pill"
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={s.icon} alt="" />
                  {s.label}
                </a>
              ))}
            </div>

            <button type="button" className="mail" onClick={copyEmail}>
              {EMAIL}
            </button>
            <small style={{ opacity: 0.65, fontFamily: '"Geist Mono", ui-monospace, monospace' }}>
              {copied ? '✓ Copied to clipboard!' : 'Click email to copy'}
            </small>
          </div>

          <div className="cols">
            <div>
              <small>Menu</small>
              <a href="#top">Home</a>
              <a href="#work">Work</a>
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#education">Education</a>
            </div>

            <div>
              <small>Direct</small>
              <a href={`tel:+${WA_NUMBER}`}>{WA_DISPLAY}</a>
              <span>Dhaka, Bangladesh</span>
            </div>

            <div>
              <small>Local time</small>
              <strong style={{ fontSize: '20px', fontFamily: '"Geist Mono", ui-monospace, monospace' }}>
                {dhakaTime}
              </strong>
              <span style={{ opacity: 0.55, fontSize: '12px' }}>GMT+6</span>
            </div>
          </div>
        </div>

        <div className="word" aria-hidden="true">
          SHOWKOTUL <em>SAKIN32</em>
        </div>

        <div className="end">
          <span>© {new Date().getFullYear()} Md Showkotul Islam · SaKin32</span>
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
        <img src={`${ICON_BASE}whatsapp.svg`} alt="" />
        WhatsApp
      </a>
    </>
  );
}
