import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SITE } from "@/data/siteConfig";
import { sendContactMessage } from "@/lib/sendContactMessage";

const EMPTY = { name: "", email: "", subject: "", message: "" };
type Status = "idle" | "sending" | "sent" | "failed";

const Contact = () => {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<Status>("idle");

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await sendContactMessage(form);
      setForm(EMPTY);
      setStatus("sent");
    } catch (err) {
      console.error(err);
      setStatus("failed");
    }
  };

  const field = "mt-2 h-12 bg-card text-base md:text-base";

  return (
    <div className="wrap grid gap-14 pb-20 pt-16 sm:pb-32 sm:pt-24 lg:grid-cols-2 lg:gap-20">
      <div>
        <h1 className="t-page t-page-in lg:text-[clamp(3.5rem,6vw,5.75rem)]">Contact me</h1>
        <p className="lead mt-5">
          I am available for full-time roles and client projects. I usually reply within 24 hours.
        </p>
        <dl className="mt-10 divide-y divide-border border-y border-border">
          {[
            { label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
            { label: "Phone", value: SITE.phoneLabel, href: `tel:${SITE.phone}` },
            { label: "LinkedIn", value: "shivanshu-nigam01", href: SITE.linkedin },
            { label: "GitHub", value: "shivanshunigam01", href: SITE.github },
          ].map((c) => (
            <div key={c.label} className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr]">
              <dt className="text-muted-foreground">{c.label}</dt>
              <dd>
                <a href={c.href} className="link break-all" {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
                  {c.value}
                </a>
              </dd>
            </div>
          ))}
          <div className="grid gap-1 py-4 sm:grid-cols-[7rem_1fr]">
            <dt className="text-muted-foreground">Location</dt>
            <dd>
              {SITE.city}, {SITE.region}, India
            </dd>
          </div>
        </dl>
      </div>

      <form onSubmit={onSubmit} className="h-fit space-y-5 paper rounded-3xl p-6 sm:p-9">
        <h2 className="text-3xl sm:text-4xl">Send a message</h2>
        <div>
          <label htmlFor="name" className="font-semibold">
            Your name
          </label>
          <Input id="name" name="name" autoComplete="name" required value={form.name} onChange={onChange} className={field} />
        </div>
        <div>
          <label htmlFor="email" className="font-semibold">
            Your email
          </label>
          <Input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={onChange} className={field} />
        </div>
        <div>
          <label htmlFor="subject" className="font-semibold">
            Subject
          </label>
          <Input id="subject" name="subject" required value={form.subject} onChange={onChange} className={field} />
        </div>
        <div>
          <label htmlFor="message" className="font-semibold">
            What do you need?
          </label>
          <Textarea
            id="message"
            name="message"
            required
            rows={6}
            value={form.message}
            onChange={onChange}
            className="mt-2 bg-card text-base md:text-base"
          />
        </div>
        <button type="submit" disabled={status === "sending"} className="btn btn-main w-full disabled:opacity-60">
          {status === "sending" ? "Sending message" : "Send message"}
        </button>
        <p role="status" className="min-h-6">
          {status === "sent" && <span className="text-primary">Message sent. I will reply to your email address.</span>}
          {status === "failed" && (
            <span className="text-destructive">
              The message was not sent. Check your connection and try again, or email{" "}
              <a className="underline" href={`mailto:${SITE.email}`}>
                {SITE.email}
              </a>
              .
            </span>
          )}
        </p>
      </form>
    </div>
  );
};

export default Contact;
