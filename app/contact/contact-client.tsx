'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import * as Select from '@radix-ui/react-select';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Youtube,
} from 'lucide-react';
import { PageHero } from '@/components/revamp/page-hero';
import { Reveal } from '@/components/revamp/ui';
import { COUNTRIES } from '@/lib/countries';
import { ALL_PROGRAMS_WITH_RESEARCH } from '@/lib/courses';
import {
  ENQUIRY_TYPES,
  SITE,
} from '@/lib/revamp-data';

const fieldClass =
  'h-12 w-full rounded-xl border border-[#0A1640]/15 bg-white px-4 text-sm text-[#0A1640] outline-none placeholder:text-[#0A1640]/40 focus:border-[#0047FF]';

const selectTriggerClass =
  'flex h-12 w-full items-center justify-between rounded-xl border border-[#0A1640]/15 bg-white px-4 text-left text-sm text-[#0A1640] outline-none focus:border-[#0047FF]';

function Label({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="eyebrow mb-2 block !text-[0.7rem] text-[#0A1640]/60">
        {label}
      </span>
      {children}
    </label>
  );
}

function FieldSelect({
  value,
  onChange,
  options,
  placeholder,
  testId,
}: {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
  testId?: string;
}) {
  return (
    <Select.Root value={value} onValueChange={onChange}>
      <Select.Trigger className={selectTriggerClass} data-testid={testId}>
        <Select.Value placeholder={placeholder ?? 'Select'} />
        <Select.Icon>
          <ChevronDown className="h-4 w-4 text-[#0A1640]/50" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          position="popper"
          sideOffset={6}
          className="z-[60] max-h-72 overflow-hidden rounded-2xl border border-[#0A1640]/10 bg-white shadow-[0_24px_60px_-20px_rgba(10,22,64,0.3)]"
        >
          <Select.Viewport className="max-h-64 overflow-y-auto p-1">
            {options.map((option) => (
              <Select.Item
                key={option.value}
                value={option.value}
                className="flex cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-sm text-[#0A1640] outline-none data-[highlighted]:bg-[#F5F6F2]"
              >
                <Select.ItemText>{option.label}</Select.ItemText>
                <Select.ItemIndicator>
                  <Check className="h-4 w-4 text-[#0047FF]" />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}

export function ContactClient() {
  const searchParams = useSearchParams();
  const requestedType = searchParams.get('type');
  const defaultType = ENQUIRY_TYPES.includes(requestedType ?? '')
    ? (requestedType as string)
    : 'Program Enrollment';

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    institution: '',
    enquiry_type: defaultType,
    program: '',
    message: '',
  });
  const [country, setCountry] = useState('IN');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const dial =
    COUNTRIES.find((item) => item.iso === country)?.dial ?? '+91';

  const update = (key: keyof typeof form) => (value: string) =>
    setForm((previous) => ({ ...previous, [key]: value }));

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSending(true);

    const phone = form.phone.trim().startsWith('+')
      ? form.phone
      : `${dial}${form.phone.replace(/^0+/, '')}`;

    const subject = `Enquiry – ${form.enquiry_type} – ${form.name}`;
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Phone: ${phone}`,
      form.institution ? `Institution: ${form.institution}` : null,
      `Enquiry type: ${form.enquiry_type}`,
      form.program ? `Program of interest: ${form.program}` : null,
      '',
      'Message:',
      form.message,
    ]
      .filter((line) => line !== null)
      .join('\n');

    const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setTimeout(() => {
      window.location.href = mailto;
      setSending(false);
      setSent(true);
    }, 400);
  };

  const contactCards = [
    { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}`, k: 'email' },
    { icon: Phone, label: 'Phone', value: SITE.phone, href: `tel:${SITE.tel}`, k: 'phone' },
    { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us', href: SITE.whatsapp, k: 'whatsapp' },
    { icon: MapPin, label: 'Address', value: SITE.address.join(' '), href: SITE.map, k: 'address' },
  ];

  const socials = [
    [Facebook, SITE.facebook, 'facebook'],
    [Instagram, SITE.instagram, 'instagram'],
    [Linkedin, SITE.linkedin, 'linkedin'],
    [MessageCircle, SITE.whatsapp, 'whatsapp'],
    [Youtube, SITE.youtube, 'youtube'],
  ] as const;

  return (
    <div data-testid="contact-page">
      <PageHero
        testId="contact-hero"
        eyebrow="/ Contact"
        lines={[
          'Get in',
          <span key="touch" className="text-[#0047FF]">
            Touch.
          </span>,
        ]}
        text="Have questions about our programs? We're here to help."
      />

      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-28 sm:px-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="space-y-4">
          <Reveal className="rounded-[1.4rem] border border-[#0A1640]/10 bg-white p-6">
            <p className="font-display text-2xl font-semibold text-[#0A1640]">
              Aeroin EduTech
            </p>
            <p className="mt-1 text-sm text-[#0A1640]/70">
              Education division of Aeroin SpaceTech Pvt. Ltd.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              data-testid="contact-email-us"
              className="mt-4 inline-flex rounded-full bg-[#0047FF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0A1640]"
            >
              Email Us
            </a>
          </Reveal>

          {contactCards.map((item, index) => (
            <Reveal key={item.k} delay={index * 0.06}>
              <a
                href={item.href}
                target={['whatsapp', 'address'].includes(item.k) ? '_blank' : undefined}
                rel="noreferrer"
                data-testid={`contact-${item.k}`}
                className="group flex items-center gap-5 rounded-[1.4rem] border border-[#0A1640]/10 bg-white p-6 transition-colors duration-500 hover:border-[#0047FF] hover:bg-[#0047FF]"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#0047FF]/10 text-[#0047FF] transition-colors duration-500 group-hover:bg-white/20 group-hover:text-white">
                  <item.icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="eyebrow block !text-[0.7rem] text-[#0A1640]/60 transition-colors group-hover:text-white/80">
                    {item.label}
                  </span>
                  <span className="block break-words font-display text-lg font-semibold text-[#0A1640] transition-colors group-hover:text-white">
                    {item.value}
                  </span>
                </span>
              </a>
            </Reveal>
          ))}

          <Reveal delay={0.2} className="rounded-[1.4rem] bg-[#0A1640] p-6 text-white">
            <p className="eyebrow text-orange-300">Follow the journey</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {socials.map(([Icon, href, label]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  data-testid={`contact-social-${label}`}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition-colors hover:bg-[#FF5A1F]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <h2 className="mb-5 font-display text-3xl font-semibold text-[#0A1640]">
            Send Us a Message
          </h2>

          {sent ? (
            <div
              data-testid="enquiry-success"
              className="flex min-h-[420px] flex-col items-start justify-center rounded-[1.6rem] border border-[#0A1640]/10 bg-white p-10"
            >
              <CheckCircle2 className="h-12 w-12 text-[#0047FF]" />
              <h3 className="mt-6 font-display text-3xl font-semibold text-[#0A1640]">
                Transmission received.
              </h3>
              <p className="mt-3 max-w-md text-[#0A1640]/70">
                Thank you, {form.name.split(' ')[0]}. Our team will contact you
                at {form.email} with the next steps.
              </p>
              <button
                type="button"
                data-testid="enquiry-send-another"
                onClick={() => {
                  setSent(false);
                  setForm((previous) => ({ ...previous, message: '' }));
                }}
                className="mt-8 text-sm font-semibold text-[#0047FF] underline underline-offset-4"
              >
                Send another enquiry
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              data-testid="enquiry-form"
              className="grid gap-5 rounded-[1.6rem] border border-[#0A1640]/10 bg-white p-6 sm:grid-cols-2 sm:p-10"
            >
              <Label label="Full name *">
                <input
                  required
                  minLength={2}
                  value={form.name}
                  onChange={(event) => update('name')(event.target.value)}
                  placeholder="Your name"
                  className={fieldClass}
                  data-testid="enquiry-name-input"
                />
              </Label>
              <Label label="Email *">
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(event) => update('email')(event.target.value)}
                  placeholder="you@example.com"
                  className={fieldClass}
                  data-testid="enquiry-email-input"
                />
              </Label>
              <Label label="Phone *">
                <div className="flex gap-2">
                  <div className="w-[104px] shrink-0">
                    <Select.Root value={country} onValueChange={setCountry}>
                      <Select.Trigger
                        aria-label="Country code"
                        className={`${selectTriggerClass} px-2.5`}
                        data-testid="enquiry-phone-country-select"
                      >
                        <Select.Value>{`${country} ${dial}`}</Select.Value>
                        <Select.Icon>
                          <ChevronDown className="h-3.5 w-3.5 text-[#0A1640]/50" />
                        </Select.Icon>
                      </Select.Trigger>
                      <Select.Portal>
                        <Select.Content
                          position="popper"
                          sideOffset={6}
                          className="z-[60] overflow-hidden rounded-2xl border border-[#0A1640]/10 bg-white shadow-[0_24px_60px_-20px_rgba(10,22,64,0.3)]"
                        >
                          <Select.Viewport className="max-h-60 overflow-y-auto p-1">
                            {COUNTRIES.map((item) => (
                              <Select.Item
                                key={item.iso}
                                value={item.iso}
                                className="cursor-pointer rounded-lg px-2 py-1.5 text-[13px] leading-5 text-[#0A1640] outline-none data-[highlighted]:bg-[#F5F6F2]"
                              >
                                <Select.ItemText>
                                  {item.name} ({item.dial})
                                </Select.ItemText>
                              </Select.Item>
                            ))}
                          </Select.Viewport>
                        </Select.Content>
                      </Select.Portal>
                    </Select.Root>
                  </div>
                  <input
                    required
                    minLength={6}
                    type="tel"
                    inputMode="tel"
                    value={form.phone}
                    onChange={(event) => update('phone')(event.target.value)}
                    placeholder="Phone number"
                    className={`${fieldClass} min-w-0 flex-1`}
                    data-testid="enquiry-phone-input"
                  />
                </div>
              </Label>
              <Label label="Institution / Organisation">
                <input
                  value={form.institution}
                  onChange={(event) =>
                    update('institution')(event.target.value)
                  }
                  placeholder="College, school or company"
                  className={fieldClass}
                  data-testid="enquiry-institution-input"
                />
              </Label>
              <Label label="Enquiry type *">
                <FieldSelect
                  value={form.enquiry_type}
                  onChange={update('enquiry_type')}
                  options={ENQUIRY_TYPES.map((type) => ({
                    value: type,
                    label: type,
                  }))}
                  testId="enquiry-type-select"
                />
              </Label>
              <Label label="Program of interest">
                <FieldSelect
                  value={form.program || 'none'}
                  onChange={(value) =>
                    update('program')(value === 'none' ? '' : value)
                  }
                  options={[
                    { value: 'none', label: 'Not sure yet' },
                    ...ALL_PROGRAMS_WITH_RESEARCH.map((program) => ({
                      value: program.name,
                      label: program.name,
                    })),
                  ]}
                  placeholder="Select a program"
                  testId="enquiry-program-select"
                />
              </Label>
              <div className="sm:col-span-2">
                <Label label="Message">
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(event) => update('message')(event.target.value)}
                    placeholder="Tell us about your goals, preferred duration or institution needs"
                    className="w-full rounded-xl border border-[#0A1640]/15 bg-white px-4 py-3 text-sm text-[#0A1640] outline-none placeholder:text-[#0A1640]/40 focus:border-[#0047FF]"
                    data-testid="enquiry-message-input"
                  />
                </Label>
              </div>
              <div className="flex flex-col items-start gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-[#0A1640]/60">
                  We usually respond within one working day.
                </p>
                <button
                  type="submit"
                  disabled={sending}
                  data-testid="enquiry-submit-button"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#0047FF] py-2 pl-6 pr-2 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#0A1640] disabled:opacity-60"
                >
                  {sending ? 'Sending…' : 'Send enquiry'}
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15 transition-transform duration-500 group-hover:translate-x-1">
                    <Send className="h-4 w-4" />
                  </span>
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </section>
    </div>
  );
}
