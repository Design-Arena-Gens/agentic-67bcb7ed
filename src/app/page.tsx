import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

const navLinks = [
  { label: "Product", href: "#features" },
  { label: "Solutions", href: "#workflow" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

const stats = [
  { label: "Teams onboarded", value: "280+" },
  { label: "Avg. time saved", value: "18 hrs" },
  { label: "NPS score", value: "72" },
];

const features = [
  {
    title: "Realtime collaboration",
    description:
      "Co-create journeys with live cursors, comments, and shared context so everyone stays aligned.",
    icon: "/icons/spark.svg",
  },
  {
    title: "Insight automations",
    description:
      "Surface the next best action using signals from product analytics, CRM, and support in one view.",
    icon: "/icons/automation.svg",
  },
  {
    title: "Adaptive playbooks",
    description:
      "Launch targeted engagements with AI-assisted copy and ready-to-ship templates that convert.",
    icon: "/icons/playbook.svg",
  },
];

const workflowSteps = [
  {
    title: "Capture",
    description:
      "Import moments from your product, marketing, and revenue tools with a single click.",
  },
  {
    title: "Align",
    description:
      "Map every touchpoint on a unified canvas and assign owners without leaving the flow.",
  },
  {
    title: "Activate",
    description:
      "Trigger personalized campaigns directly from the canvas with built-in approvals.",
  },
];

const testimonialList = [
  {
    name: "Sophia Martinez",
    role: "Head of Lifecycle, Lumen",
    quote:
      "We went from launch meetings taking 3 hours to 35 minutes. The shared canvas is the only place where marketing, product, and success actually collaborate.",
    avatar: "/avatars/sophia.svg",
  },
  {
    name: "David Kim",
    role: "Growth Lead, Vanta",
    quote:
      "Our live metrics are now part of the workflow. Everyone understands the impact of their work in real time. It changed how we ship.",
    avatar: "/avatars/david.svg",
  },
];

const pricingPlans = [
  {
    title: "Starter",
    price: "$59",
    cadence: "per month",
    highlighted: false,
    description: "Perfect for emerging teams ready to centralize their journeys.",
    items: [
      "3 workspaces with unlimited canvases",
      "Live collaboration for up to 10 teammates",
      "Native integrations with HubSpot & Segment",
      "Access to the template gallery",
    ],
    cta: "Start free trial",
  },
  {
    title: "Scale",
    price: "$149",
    cadence: "per month",
    highlighted: true,
    description: "Unlock automation and advanced analytics for growing orgs.",
    items: [
      "Unlimited workspaces & guests",
      "Automation workflows and playbook library",
      "Advanced insights & AI recommendations",
      "Priority support with success partner",
    ],
    cta: "Book a demo",
  },
  {
    title: "Enterprise",
    price: "Custom",
    cadence: "get a quote",
    highlighted: false,
    description:
      "Governance, security, and tailored onboarding for global organizations.",
    items: [
      "SSO, SCIM, data residency controls",
      "Private deployment options",
      "Dedicated solutions architect",
      "Quarterly journey reviews",
    ],
    cta: "Talk to sales",
  },
];

const faqs = [
  {
    question: "Can I invite collaborators outside of my org?",
    answer:
      "Absolutely. Guests can be added with granular permissions so that external partners and agencies stay in sync without over-sharing sensitive data.",
  },
  {
    question: "Do you integrate with our existing tools?",
    answer:
      "We connect with popular analytics, CRM, support, and data warehouse platforms. Our GraphQL API and Zapier integration cover custom workflows.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes, every plan starts with a 14-day full-feature trial. No credit card required, and you can cancel anytime from your workspace settings.",
  },
  {
    question: "What support is included?",
    answer:
      "Starter customers receive email support with 24-hour response times. Scale and Enterprise include live chat, dedicated onboarding, and quarterly reviews.",
  },
];

export default function Home() {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles.navbar}>
          <Link href="/" className={styles.brand}>
            <span className={styles.brandMark} aria-hidden />
            <span className={styles.brandText}>Flowforge</span>
          </Link>
          <nav className={styles.navLinks}>
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className={styles.navLink}>
                {link.label}
              </a>
            ))}
          </nav>
          <div className={styles.navActions}>
            <a href="#pricing" className={styles.linkButton}>
              Pricing
            </a>
            <a href="#contact" className={styles.primaryButton}>
              Request demo
            </a>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.hero} id="hero">
          <div className={styles.heroContent}>
            <div className={styles.badge}>Customer journey orchestration</div>
            <h1 className={styles.heroTitle}>
              Align every moment from awareness to advocacy on a single canvas.
            </h1>
            <p className={styles.heroSubtitle}>
              Flowforge unifies product, marketing, and success teams with an
              adaptive journey workspace so you can ship experiences your
              customers actually feel.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#contact">
                Book live walkthrough
              </a>
              <a className={styles.secondaryButton} href="#features">
                Explore features
              </a>
            </div>
            <div className={styles.stats}>
              {stats.map((item) => (
                <div key={item.label} className={styles.statCard}>
                  <span className={styles.statValue}>{item.value}</span>
                  <span className={styles.statLabel}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.heroGlare} />
            <div className={styles.heroCard}>
              <header className={styles.heroCardHeader}>
                <span className={styles.heroCardTitle}>Launch campaign</span>
                <span className={styles.heroCardStatus}>On track</span>
              </header>
              <div className={styles.heroTimeline}>
                <div className={styles.heroStep}>
                  <span className={styles.heroStepBadge} />
                  <div>
                    <p className={styles.heroStepTitle}>Define lifecycle goals</p>
                    <p className={styles.heroStepMeta}>Updated 12 min ago</p>
                  </div>
                </div>
                <div className={styles.heroStep}>
                  <span className={styles.heroStepBadge} data-state="active" />
                  <div>
                    <p className={styles.heroStepTitle}>
                      Sync product signals
                    </p>
                    <p className={styles.heroStepMeta}>Awaiting review</p>
                  </div>
                </div>
                <div className={styles.heroStep}>
                  <span className={styles.heroStepBadge} data-state="queued" />
                  <div>
                    <p className={styles.heroStepTitle}>Automate outreach</p>
                    <p className={styles.heroStepMeta}>Scheduled for 09:00</p>
                  </div>
                </div>
              </div>
              <div className={styles.heroChart}>
                <span className={styles.heroChartLine} />
                <div className={styles.heroChartTicks}>
                  <span>30%</span>
                  <span>45%</span>
                  <span>60%</span>
                  <span>78%</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.partners} aria-label="Customer logos">
          <span className={styles.partnersLabel}>Trusted by teams at</span>
          <div className={styles.partnerRow}>
            {["Pioneer", "Northwind", "Acme", "Sunset Labs", "Pulse"].map(
              (name) => (
                <span key={name} className={styles.partner}>
                  {name}
                </span>
              ),
            )}
          </div>
        </section>

        <section className={styles.features} id="features">
          <div className={styles.sectionHeader}>
            <h2>A modular workspace that keeps teams in flow</h2>
            <p>
              Strategize, orchestrate, and measure every customer journey without
              leaving the canvas. Flowforge adapts to each launch cycle.
            </p>
          </div>
          <div className={styles.featureGrid}>
            {features.map((feature) => (
              <article key={feature.title} className={styles.featureCard}>
                <div className={styles.featureIcon}>
                  <Image
                    src={feature.icon}
                    alt=""
                    width={32}
                    height={32}
                    aria-hidden
                  />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <a className={styles.featureLink} href="#contact">
                  Learn how it works
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.showcase}>
          <div className={styles.showcaseContent}>
            <h2>See everything, orchestrate anything</h2>
            <p>
              Visualize lifecycles with connected data layers, drag contextual
              playbooks into each moment, and ship experiences that respond to
              real-time insight.
            </p>
            <ul className={styles.showcaseChecklist}>
              <li>Layer product analytics beside engagement journeys</li>
              <li>Preview experiment impact with predictive scoring</li>
              <li>Lock critical swimlanes for compliance-ready workflows</li>
            </ul>
            <a className={styles.secondaryButton} href="#contact">
              View product tour
            </a>
          </div>
          <div className={styles.showcaseVisual}>
            <div className={styles.canvas}>
              <div className={styles.canvasHeader}>
                <span />
                <span />
                <span />
              </div>
              <div className={styles.canvasGrid}>
                <div className={styles.canvasCard}>
                  <span className={styles.canvasLabel}>Activation</span>
                  <strong>53% → 68%</strong>
                  <p>Multi-touch onboarding with in-app nudges</p>
                </div>
                <div className={styles.canvasCard} data-accent="teal">
                  <span className={styles.canvasLabel}>Expansion</span>
                  <strong>$182K</strong>
                  <p>Upsell sequence triggered by usage spikes</p>
                </div>
                <div className={styles.canvasCard} data-accent="purple">
                  <span className={styles.canvasLabel}>Advocacy</span>
                  <strong>+342</strong>
                  <p>New champions invited into advocacy hub</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.workflow} id="workflow">
          <div className={styles.sectionHeader}>
            <h2>Launch journeys in three simple loops</h2>
            <p>
              Flowforge keeps every launch transparent so teams can create,
              review, and activate campaigns without switching tools.
            </p>
          </div>
          <div className={styles.workflowGrid}>
            {workflowSteps.map((step, index) => (
              <article key={step.title} className={styles.workflowCard}>
                <span className={styles.workflowIndex}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.testimonials} id="testimonials">
          <div className={styles.sectionHeader}>
            <h2>Teams scale outcomes, not meetings</h2>
            <p>
              Leaders across lifecycle, marketing, and product use Flowforge to
              orchestrate their most critical launches.
            </p>
          </div>
          <div className={styles.testimonialGrid}>
            {testimonialList.map((testimonial) => (
              <figure key={testimonial.name} className={styles.testimonialCard}>
                <div className={styles.testimonialAvatar}>
                  <Image
                    src={testimonial.avatar}
                    alt={`${testimonial.name} avatar`}
                    width={48}
                    height={48}
                  />
                </div>
                <blockquote>{testimonial.quote}</blockquote>
                <figcaption>
                  <span>{testimonial.name}</span>
                  <span>{testimonial.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className={styles.pricing} id="pricing">
          <div className={styles.sectionHeader}>
            <h2>Choose a plan that matches your rhythm</h2>
            <p>
              Whether you&apos;re aligning a single launch or globalizing your
              lifecycle practice, there&apos;s a Flowforge plan designed for your
              momentum.
            </p>
          </div>
          <div className={styles.pricingGrid}>
            {pricingPlans.map((plan) => (
              <article
                key={plan.title}
                className={`${styles.pricingCard} ${
                  plan.highlighted ? styles.pricingCardHighlighted : ""
                }`}
              >
                <div>
                  <h3>{plan.title}</h3>
                  <p className={styles.pricingDescription}>{plan.description}</p>
                </div>
                <div className={styles.pricingValue}>
                  <span>{plan.price}</span>
                  <span>{plan.cadence}</span>
                </div>
                <ul>
                  {plan.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a
                  className={
                    plan.highlighted ? styles.primaryButton : styles.secondaryButton
                  }
                  href="#contact"
                >
                  {plan.cta}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.faq} id="faq">
          <div className={styles.sectionHeader}>
            <h2>Answers before you ask</h2>
            <p>
              Everything you need to know about getting started with Flowforge
              and keeping your teams aligned.
            </p>
          </div>
          <div className={styles.faqList}>
            {faqs.map((item) => (
              <article key={item.question} className={styles.faqItem}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.contact} id="contact">
          <div className={styles.contactContent}>
            <h2>See Flowforge in action</h2>
            <p>
              Tell us about your growth goals and we&apos;ll craft a tailored
              walkthrough for your team. No slide decks—just your workflows in a
              unified canvas.
            </p>
            <div className={styles.contactInfo}>
              <div>
                <span>Email</span>
                <a href="mailto:hello@flowforge.io">hello@flowforge.io</a>
              </div>
              <div>
                <span>Offices</span>
                <p>San Francisco · Berlin · Singapore</p>
              </div>
            </div>
          </div>
          <form className={styles.contactForm}>
            <label className={styles.inputField}>
              <span>Full name</span>
              <input type="text" placeholder="Ada Lovelace" />
            </label>
            <label className={styles.inputField}>
              <span>Work email</span>
              <input type="email" placeholder="ada@company.com" />
            </label>
            <label className={styles.inputField}>
              <span>Team size</span>
              <select defaultValue="">
                <option value="" disabled>
                  Select an option
                </option>
                <option value="1-10">1-10</option>
                <option value="11-50">11-50</option>
                <option value="51-200">51-200</option>
                <option value="201+">201+</option>
              </select>
            </label>
            <label className={styles.inputField}>
              <span>What should we focus on?</span>
              <textarea rows={4} placeholder="Tell us about your launch goals" />
            </label>
            <button type="submit" className={styles.primaryButton}>
              Schedule session
            </button>
          </form>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerTop}>
          <Link href="/" className={styles.brand}>
            <span className={styles.brandMark} aria-hidden />
            <span className={styles.brandText}>Flowforge</span>
          </Link>
          <p>
            A shared journey canvas for teams who believe exceptional customer
            experiences are built together.
          </p>
        </div>
        <div className={styles.footerBottom}>
          <span>© {new Date().getFullYear()} Flowforge Inc. All rights reserved.</span>
          <div className={styles.footerLinks}>
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#accessibility">Accessibility</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
