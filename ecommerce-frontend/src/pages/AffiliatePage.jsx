import { useState } from 'react';
import { FiCheckCircle } from 'react-icons/fi';
import { Button } from '@/components/ui/Button';
import { FormField } from '@/components/ui/FormField';
import { Input } from '@/components/ui/Input';
import { PageHeader } from '@/components/layout/PageHeader';
import { PageShell } from '@/components/layout/PageShell';
import { useForm } from '@/hooks/useForm';
import { usePageMeta } from '@/hooks/usePageMeta';
import { CONTACT } from '@/lib/constants';
import { email as validateEmail, required } from '@/lib/validators';
import { AFFILIATE_PHOTO } from '@/features/classic';

const PLATFORMS = ['Facebook', 'Instagram', 'TikTok', 'Pinterest'];
const FOLLOWERS = [
  'Just starting out',
  'Less than 7,500',
  '7,500 – 8,500',
  '8,500 – 10,000',
  '10,000 – 15,000',
  'More than 15,000',
];
// SK's own products. The old form listed products SK does not sell (a
// leftover from the page template), so it now lists the real range.
const PRODUCTS = [
  'Argan Oil Shampoo & Conditioner',
  'Protein Repair Hair Mask',
  'Hair Serum',
  'Magic Hair Dye Color Shampoo',
  'Lash & Brow Serum',
  'Dark Spot Collagen Cream',
  'Anti-Aging Eye Cream',
  'Foot Peel Mask',
  'Surprise me',
];
const CONTENT = ['Post review', 'Video demo or video review', 'Both'];

const SCHEMA = {
  name: required('Your name'),
  email: validateEmail,
  handle: required('Your handle'),
};

const CHOICE =
  'border-border bg-surface-raised has-[:checked]:border-content has-[:checked]:bg-surface-sunken flex items-center gap-2.5 rounded-field border px-3.5 py-2.5 text-sm';

function ChoiceGroup({ legend, name, options, type, value, onChange }) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-medium">{legend}</legend>
      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((option) => (
          <label key={option} className={CHOICE}>
            <input
              type={type}
              name={name}
              value={option}
              checked={type === 'radio' ? value === option : value.includes(option)}
              onChange={() => onChange(option)}
              className="accent-[var(--color-content)]"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * Classic version of the Affiliate page: "Join the SK Envision Time
 * Community" beside its photo, and the creator sign-up form. The form has no
 * mail server behind it yet, so it opens the creator's email app with the
 * answers filled in, addressed to SK.
 */
export default function AffiliatePage() {
  usePageMeta({ title: 'Affiliate program', path: '/affiliate' });
  const [isSent, setIsSent] = useState(false);
  const [platforms, setPlatforms] = useState([]);
  const [followers, setFollowers] = useState('');
  const [products, setProducts] = useState([]);
  const [content, setContent] = useState('');
  const [inUsOrCanada, setInUsOrCanada] = useState('');

  const toggle = (list, setList) => (option) =>
    setList(list.includes(option) ? list.filter((item) => item !== option) : [...list, option]);

  const form = useForm({
    initialValues: { name: '', email: '', handle: '', address: '' },
    schema: SCHEMA,
    onSubmit: (values) => {
      const lines = [
        `Name: ${values.name.trim()}`,
        `Email: ${values.email.trim()}`,
        `Handle: ${values.handle.trim()}`,
        `Platforms: ${platforms.join(', ') || '-'}`,
        `Followers: ${followers || '-'}`,
        `Products: ${products.join(', ') || '-'}`,
        `Content: ${content || '-'}`,
        `In the U.S. or Canada: ${inUsOrCanada || '-'}`,
        values.address.trim() && `Ship products to: ${values.address.trim()}`,
      ].filter(Boolean);
      window.location.href = `mailto:${CONTACT.EMAIL}?subject=${encodeURIComponent(
        'Affiliate application',
      )}&body=${encodeURIComponent(lines.join('\n'))}`;
      setIsSent(true);
    },
  });

  return (
    <PageShell>
      <PageHeader title="Affiliate" banner="about" />

      <div className="mt-12 grid items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <h2 className="font-display text-3xl leading-tight sm:text-4xl">
            Join the SK Envision Time Community
          </h2>
          <div className="text-content-muted mt-5 space-y-4 leading-relaxed">
            <p>
              Love natural hair and body care? Share SK Envision with your followers. Tell us about
              your channel below, pick the products you would like to try, and we will be in touch.
            </p>
            <p>Ready to get started? Fill in the form and send it our way.</p>
          </div>
          <img
            src={AFFILIATE_PHOTO}
            alt=""
            loading="lazy"
            decoding="async"
            className="rounded-panel mt-8 w-full object-contain"
          />
        </div>

        <div className="border-border bg-surface-sunken rounded-panel border p-5 sm:p-7">
          {isSent ? (
            <div>
              <span className="bg-success-50 text-success-600 grid size-12 place-items-center rounded-full">
                <FiCheckCircle aria-hidden="true" className="size-6" />
              </span>
              <h3 className="font-display mt-5 text-2xl">Almost there</h3>
              <p className="text-content-muted mt-2 text-sm leading-relaxed">
                Your email app should have opened with your answers ready. Press send there and we
                will get back to you.
              </p>
            </div>
          ) : (
            <form onSubmit={form.handleSubmit} noValidate className="flex flex-col gap-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField id="name" label="Name" error={form.errors.name}>
                  <Input
                    autoComplete="name"
                    hasError={Boolean(form.errors.name)}
                    {...form.getFieldProps('name')}
                  />
                </FormField>
                <FormField id="email" label="Email address" error={form.errors.email}>
                  <Input
                    type="email"
                    autoComplete="email"
                    hasError={Boolean(form.errors.email)}
                    {...form.getFieldProps('email')}
                  />
                </FormField>
              </div>

              <ChoiceGroup
                legend="Where do you post?"
                name="platforms"
                type="checkbox"
                options={PLATFORMS}
                value={platforms}
                onChange={toggle(platforms, setPlatforms)}
              />
              <ChoiceGroup
                legend="How many followers do you have?"
                name="followers"
                type="radio"
                options={FOLLOWERS}
                value={followers}
                onChange={setFollowers}
              />
              <FormField id="handle" label="Your handle" error={form.errors.handle}>
                <Input
                  placeholder="@yourname"
                  hasError={Boolean(form.errors.handle)}
                  {...form.getFieldProps('handle')}
                />
              </FormField>
              <ChoiceGroup
                legend="Which products would you like to try?"
                name="products"
                type="checkbox"
                options={PRODUCTS}
                value={products}
                onChange={toggle(products, setProducts)}
              />
              <ChoiceGroup
                legend="What would you make?"
                name="content"
                type="radio"
                options={CONTENT}
                value={content}
                onChange={setContent}
              />
              <ChoiceGroup
                legend="Are you in the U.S. or Canada?"
                name="region"
                type="radio"
                options={['Yes', 'No']}
                value={inUsOrCanada}
                onChange={setInUsOrCanada}
              />
              {inUsOrCanada === 'Yes' && (
                <FormField id="address" label="Where should we send your products?">
                  <Input autoComplete="street-address" {...form.getFieldProps('address')} />
                </FormField>
              )}

              <Button type="submit" size="lg" isFullWidth>
                Send application
              </Button>
              <p className="text-content-subtle -mt-3 text-center text-xs">
                Opens your email app with your answers ready to send.
              </p>
            </form>
          )}
        </div>
      </div>
    </PageShell>
  );
}
