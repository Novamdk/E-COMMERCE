import { useState } from 'react';
import { FiCheckCircle, FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { FormField } from '@/components/ui/FormField';
import { Input } from '@/components/ui/Input';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageShell } from '@/components/layout/PageShell';
import { useForm } from '@/hooks/useForm';
import { usePageMeta } from '@/hooks/usePageMeta';
import { CONTACT } from '@/lib/constants';
import { email as validateEmail, required } from '@/lib/validators';

const SCHEMA = {
  firstName: required('First name'),
  email: validateEmail,
  message: (value) => {
    const text = String(value ?? '').trim();
    if (!text) return 'Please tell us how we can help.';
    return text.length < 20 ? 'Please give us a little more detail (20 characters or more).' : null;
  },
};

const DETAILS = [
  { icon: FiMail, label: 'Email', value: CONTACT.EMAIL, href: `mailto:${CONTACT.EMAIL}` },
  { icon: FiPhone, label: 'Phone', value: CONTACT.PHONE, href: CONTACT.PHONE_HREF },
  { icon: FiClock, label: 'Business hours', value: 'Monday – Friday: 9:00 AM – 5:00 PM' },
  { icon: FiMapPin, label: 'Mailing address', value: CONTACT.ADDRESS_LINES.join(', ') },
];

/**
 * The form has no mail server behind it, so it hands the message to the
 * shopper's own email app, addressed to us and filled in. Nothing is lost
 * and replies land in their inbox.
 */
function openEmailDraft({ firstName, lastName, email, phone, message }) {
  const name = `${firstName.trim()} ${lastName.trim()}`.trim();
  const body = [message.trim(), '', name, email.trim(), phone.trim()]
    .filter((line, index) => index < 2 || line)
    .join('\n');
  window.location.href = `mailto:${CONTACT.EMAIL}?subject=${encodeURIComponent(
    `Message from ${name}`,
  )}&body=${encodeURIComponent(body)}`;
}

export default function ContactPage() {
  usePageMeta({ title: 'Contact us', path: '/contact' });
  const [isSent, setIsSent] = useState(false);

  const form = useForm({
    initialValues: { firstName: '', lastName: '', email: '', phone: '', message: '' },
    schema: SCHEMA,
    onSubmit: (values) => {
      openEmailDraft(values);
      setIsSent(true);
    },
  });

  // Classic version: today's contact page layout. "Get in touch / Let's
  // connect" with the contact cards on the left, "We're here to help" and
  // the form on the right. SK's own email and phone, not the old Gmail.
  return (
    <PageShell>
      <PageHeader title="Contact" banner="contact" />

      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-gold-600 text-xs font-semibold tracking-[0.18em] uppercase">
            Get in touch
          </p>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl">Let&apos;s Connect</h2>
          <p className="text-content-muted mt-4 max-w-lg leading-relaxed">
            Have questions about our products or your order? Our friendly support team is here to
            help. Reach out to us anytime, and we’ll respond as quickly as possible.
          </p>

          <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {DETAILS.map((detail) => (
              <div
                key={detail.label}
                className="border-border bg-surface-raised rounded-panel shadow-card flex items-center gap-4 border p-4"
              >
                <span className="bg-gold-500 grid size-11 shrink-0 place-items-center rounded-full text-white">
                  <detail.icon aria-hidden="true" className="size-5" />
                </span>
                <div className="min-w-0">
                  <dt className="font-semibold">{detail.label}</dt>
                  <dd className="text-content-muted text-sm break-words">
                    {detail.href ? (
                      <a href={detail.href} className="hover:text-content hover:underline">
                        {detail.value}
                      </a>
                    ) : (
                      detail.value
                    )}
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="font-display text-3xl sm:text-4xl">We&apos;re Here to Help</h2>
          <p className="text-content-muted mt-4 leading-relaxed">
            Whether you have a question about our products, your order, or need personalized
            assistance, we’re here to help. Complete the form below, and we’ll respond as quickly as
            possible.
          </p>

          <div className="border-border bg-surface-sunken rounded-panel mt-6 border p-5 sm:p-7">
            {isSent ? (
              <div>
                <span className="bg-success-50 text-success-600 grid size-12 place-items-center rounded-full">
                  <FiCheckCircle aria-hidden="true" className="size-6" />
                </span>
                <h3 className="font-display mt-5 text-2xl">Almost there</h3>
                <p className="text-content-muted mt-2 text-sm leading-relaxed">
                  Your email app should have opened with your message ready to send. Press send
                  there and we will reply as soon as we can. Nothing opened? Email us at{' '}
                  <a
                    href={`mailto:${CONTACT.EMAIL}`}
                    className="text-content font-medium underline"
                  >
                    {CONTACT.EMAIL}
                  </a>
                  .
                </p>
                <Button
                  variant="secondary"
                  className="mt-6"
                  onClick={() => {
                    form.reset();
                    setIsSent(false);
                  }}
                >
                  Write another message
                </Button>
              </div>
            ) : (
              <form onSubmit={form.handleSubmit} noValidate className="flex flex-col gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField id="firstName" label="First name" error={form.errors.firstName}>
                    <Input
                      autoComplete="given-name"
                      hasError={Boolean(form.errors.firstName)}
                      {...form.getFieldProps('firstName')}
                    />
                  </FormField>
                  <FormField id="lastName" label="Last name">
                    <Input autoComplete="family-name" {...form.getFieldProps('lastName')} />
                  </FormField>
                  <FormField id="email" label="Email" error={form.errors.email}>
                    <Input
                      type="email"
                      autoComplete="email"
                      hasError={Boolean(form.errors.email)}
                      {...form.getFieldProps('email')}
                    />
                  </FormField>
                  <FormField id="phone" label="Phone number (optional)">
                    <Input type="tel" autoComplete="tel" {...form.getFieldProps('phone')} />
                  </FormField>
                </div>

                <FormField id="message" label="Message" error={form.errors.message}>
                  <textarea
                    rows={5}
                    placeholder="Tell us what you need…"
                    aria-invalid={Boolean(form.errors.message) || undefined}
                    className={`rounded-field bg-surface-raised placeholder:text-content-subtle w-full border px-3.5 py-3 text-[0.9375rem] ${
                      form.errors.message
                        ? 'border-danger-500'
                        : 'border-border hover:border-border-strong focus:border-brand-600'
                    }`}
                    {...form.getFieldProps('message')}
                  />
                </FormField>

                <Button
                  type="submit"
                  size="lg"
                  isFullWidth
                  className="bg-gold-500 hover:bg-gold-600"
                >
                  Send message
                </Button>
                <p className="text-content-subtle text-center text-xs">
                  Opens your email app with the message ready to send.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
