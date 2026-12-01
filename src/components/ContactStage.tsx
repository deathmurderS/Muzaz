import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { PROFILE_CONFIG, SOCIAL_LINKS } from '../data/projects';
import { AnimatedDivider } from './AnimatedDivider';
import { Button } from './Button';

export function ContactStage() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Mohon isi nama, email, dan pesan Anda terlebih dahulu.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
    setErrorMsg('');
  };

  return (
    <div className="p-6 sm:p-10 lg:p-12">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Direct Info */}
        <div className="lg:col-span-5">
          <p className="text-xs font-medium tracking-wide text-[#60A5FA]">
            Kontak
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Hubungi Saya
          </h2>
          <AnimatedDivider width={72} className="mt-3" />

          <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
            Tertarik berdiskusi soal desain web, UI/UX, pengembangan game, atau eksperimen AI &amp; data? Kirim pesan langsung melalui formulir atau surel di bawah.
          </p>

          <div className="mt-7 rounded-xl border border-white/[0.08] bg-[#242428] p-4">
            <p className="text-xs text-zinc-500">Surel Langsung</p>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
              <a
                href={`mailto:${PROFILE_CONFIG.email}`}
                className="font-mono text-sm text-zinc-100 transition-colors hover:text-[#2864E8]"
              >
                {PROFILE_CONFIG.email}
              </a>
              <motion.button
                type="button"
                onClick={handleCopyEmail}
                whileTap={{ scale: 0.94 }}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-white/10 bg-[#18181B] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-[#2864E8]/60 hover:text-white whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#2864E8]" aria-hidden="true" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                    <span>Salin</span>
                  </>
                )}
              </motion.button>
            </div>
          </div>

          <div className="mt-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {SOCIAL_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[48px] items-center justify-between py-2.5 text-sm text-zinc-300 transition-colors hover:text-[#2864E8]"
              >
                <span>{item.label}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-zinc-500 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#2864E8]"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-white/[0.08] bg-[#242428] p-6 sm:p-7">
            <AnimatePresence mode="wait" initial={false}>
              {submitted ? (
                <motion.div
                  key="submitted"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="py-8"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#2864E8]/15 text-[#2864E8]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                    Pesan siap dikirim
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
                    Terima kasih, <span className="font-medium text-zinc-200">{name}</span>. Lanjutkan lewat aplikasi email Anda atau kirim ulang formulir baru.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button
                      href={`mailto:${PROFILE_CONFIG.email}?subject=${encodeURIComponent(
                        `Pesan Portofolio dari ${name}`
                      )}&body=${encodeURIComponent(
                        `Nama: ${name}\nEmail: ${email}\n\n${message}`
                      )}`}
                      className="min-h-[42px] py-2"
                    >
                      <span>Buka Aplikasi Email</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[42px] items-center rounded-md border border-white/10 bg-[#18181B] px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-white/20 whitespace-nowrap shrink-0"
                    >
                      Tulis Pesan Lain
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-4"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="stage-name" className="block text-xs font-medium text-zinc-300">
                        Nama
                      </label>
                      <input
                        id="stage-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Nama Anda"
                        className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#18181B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#2864E8] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="stage-email" className="block text-xs font-medium text-zinc-300">
                        Email
                      </label>
                      <input
                        id="stage-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nama@domain.com"
                        className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#18181B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#2864E8] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="stage-message" className="block text-xs font-medium text-zinc-300">
                      Pesan
                    </label>
                    <textarea
                      id="stage-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tulis pesan atau ide kolaborasi Anda..."
                      className="mt-1.5 w-full resize-y rounded-lg border border-white/10 bg-[#18181B] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#2864E8] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs font-medium text-rose-400">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex items-center justify-end pt-1">
                    <Button type="submit">
                      <span>Kirim Pesan</span>
                      <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    </Button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
