import { auth } from "@/lib/auth";
import Link from "next/link";
import { Metadata } from "next";
import Navbar from "@/components/sm-components/navbar";
import Footer from "@/components/sm-components/footer";
import { CodeBlock } from "@/components/ui/code-block";
import { getEmbedCode } from "@/lib/snippets";

export const metadata: Metadata = {
    title: "Docs: Install Feedinbox",
    description:
        "How to install the Feedinbox feedback widget: one script tag, no other code. Examples for Next.js, React, plain HTML, and no-code platforms.",
    alternates: { canonical: "https://feedinbox.vercel.app/docs" },
};

const ORIGIN = "https://feedinbox.vercel.app";

const nav = [
    { id: "overview", label: "Overview" },
    { id: "install", label: "Add the script" },
    { id: "customize", label: "Customize the widget" },
    { id: "behavior", label: "What gets collected" },
    { id: "troubleshoot", label: "Troubleshooting" },
    { id: "ai", label: "Install with your AI agent" },
];

export default async function DocsPage() {
    const session = await auth();
    const isLoggedIn = !!session?.user;

    return (
        <div className="min-h-screen bg-white text-neutral-900 font-sans">
            <Navbar isLoggedIn={isLoggedIn} />

            <main className="mx-auto max-w-6xl px-4 sm:px-6 pt-32 pb-24">
                <div className="lg:grid lg:grid-cols-[220px_1fr] lg:gap-12">
                    {/* TOC */}
                    <aside className="hidden lg:block">
                        <div className="sticky top-28">
                            <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400 mb-3">
                                On this page
                            </p>
                            <nav className="space-y-1.5 text-sm">
                                {nav.map((n) => (
                                    <a
                                        key={n.id}
                                        href={`#${n.id}`}
                                        className="block text-neutral-600 hover:text-neutral-900 transition-colors"
                                    >
                                        {n.label}
                                    </a>
                                ))}
                            </nav>
                        </div>
                    </aside>

                    {/* Content */}
                    <article className="max-w-2xl">
                        <p className="text-sm font-semibold text-red-500 mb-2">Docs</p>
                        <h1 className="text-4xl font-extrabold tracking-tight mb-4">Install Feedinbox</h1>
                        <p className="text-lg text-neutral-600 leading-relaxed">
                            Feedinbox adds a floating feedback button to your site. Users click it, send you
                            a bug, an idea, or a question, and it lands in your dashboard and your inbox.
                            One script tag is the whole install.
                        </p>

                        {/* Overview */}
                        <Section id="overview" title="Overview">
                            <ol className="list-decimal pl-5 space-y-2 text-neutral-700">
                                <li>Create a project and copy its key.</li>
                                <li>Add the script to your site, once.</li>
                                <li>Send yourself a test message and check your inbox.</li>
                            </ol>
                        </Section>

                        {/* Install */}
                        <Section id="install" title="Add the script">
                            <p className="text-neutral-700 mb-4">
                                Paste this before the closing <Code>&lt;/body&gt;</Code> tag on your site. Replace{" "}
                                <Code>YOUR_PROJECT_KEY</Code> with your key from{" "}
                                <span className="font-medium">Dashboard → Project → Settings → Project Key</span>.
                            </p>
                            <CodeBlock code={getEmbedCode("html", "YOUR_PROJECT_KEY", ORIGIN)} language="html" filename="Any site" />

                            <h3 className="text-lg font-semibold mt-8 mb-3">Framework snippets</h3>
                            <p className="text-neutral-700 mb-3">Next.js (App Router):</p>
                            <CodeBlock code={getEmbedCode("nextjs", "YOUR_PROJECT_KEY", ORIGIN)} language="typescript" filename="app/layout.tsx" />
                            <p className="text-neutral-700 mb-3 mt-6">React (Vite / CRA):</p>
                            <CodeBlock code={getEmbedCode("react", "YOUR_PROJECT_KEY", ORIGIN)} language="html" filename="index.html" />

                            <Callout>
                                <strong>No-code platforms:</strong> use the platform&apos;s custom-code slot. Webflow:
                                Project Settings → Custom Code → Footer. Shopify: <Code>theme.liquid</Code> before{" "}
                                <Code>&lt;/body&gt;</Code>. Framer: Site Settings → Custom Code → End of{" "}
                                <Code>&lt;body&gt;</Code>. Google Tag Manager: a Custom HTML tag firing on all pages.
                            </Callout>
                        </Section>

                        {/* Customize */}
                        <Section id="customize" title="Customize the widget">
                            <p className="text-neutral-700 mb-4">
                                Open your project and click <span className="font-medium">Widget</span>. Changes apply
                                on the next page load, with no redeploy.
                            </p>
                            <ul className="list-disc pl-5 space-y-2 text-neutral-700">
                                <li>
                                    <strong>Every plan:</strong> show or hide the feedback button.
                                </li>
                                <li>
                                    <strong>Pro:</strong> color, position, icon, corner radius, header text, the email
                                    field, and removing Feedinbox branding.
                                </li>
                            </ul>
                        </Section>

                        {/* Behavior */}
                        <Section id="behavior" title="What gets collected">
                            <ul className="list-disc pl-5 space-y-2 text-neutral-700">
                                <li>The message, and a category: General, Bug Report, Feature Request, or Question.</li>
                                <li>An email address, if the user chooses to leave one.</li>
                                <li>The page URL and browser user agent, so you can reproduce the problem.</li>
                            </ul>
                            <p className="text-neutral-700 mt-4">
                                Each submission is emailed to you when it arrives. The free plan accepts 20 a month,
                                Pro accepts 1,000.
                            </p>
                        </Section>

                        {/* Troubleshooting */}
                        <Section id="troubleshoot" title="Troubleshooting">
                            <ul className="list-disc pl-5 space-y-2 text-neutral-700">
                                <li>
                                    <strong>The button doesn&apos;t appear:</strong> check the project key, that the
                                    script tag is on the page, and that the button is switched on in the Widget editor.
                                </li>
                                <li>
                                    <strong>Blocked by a Content Security Policy:</strong> allow{" "}
                                    <Code>{ORIGIN}</Code> in <Code>script-src</Code> and <Code>connect-src</Code>, and
                                    permit inline styles in <Code>style-src</Code>.
                                </li>
                                <li>
                                    <strong>Submissions fail:</strong> the project may have reached its monthly limit.
                                </li>
                                <li>
                                    <strong>Still have <Code>window.feedinbox(&apos;event&apos;, ...)</Code> calls from an
                                    older snippet?</strong> They no longer do anything and won&apos;t throw. Remove them
                                    when convenient.
                                </li>
                            </ul>
                        </Section>

                        {/* AI */}
                        <Section id="ai" title="Install with your AI agent">
                            <p className="text-neutral-700">
                                Using Cursor, Claude Code, or another AI assistant? Point it at our machine-readable
                                guide and it can add Feedinbox for you:
                            </p>
                            <div className="mt-3">
                                <CodeBlock code={`Read ${ORIGIN}/llms.txt and add the Feedinbox feedback widget to my app. My project key is YOUR_PROJECT_KEY.`} language="text" filename="Prompt for your AI assistant" />
                            </div>
                            <p className="text-neutral-700 mt-4">
                                The guide at{" "}
                                <a href="/llms.txt" className="text-red-500 hover:underline font-medium">/llms.txt</a>{" "}
                                is a complete, plain-text version of this page written for AI agents.
                            </p>
                        </Section>

                        <div className="mt-12 border-t border-neutral-200 pt-8">
                            <Link
                                href={isLoggedIn ? "/dashboard" : "/login"}
                                className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-neutral-900 px-6 text-sm font-semibold text-white transition-all hover:bg-neutral-800"
                            >
                                {isLoggedIn ? "Go to dashboard" : "Get your project key"}
                            </Link>
                        </div>
                    </article>
                </div>
            </main>

            <Footer />
        </div>
    );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
    return (
        <section id={id} className="scroll-mt-28 mt-14">
            <h2 className="text-2xl font-bold tracking-tight mb-4">{title}</h2>
            {children}
        </section>
    );
}

function Code({ children }: { children: React.ReactNode }) {
    return (
        <code className="rounded bg-neutral-100 px-1.5 py-0.5 text-[0.85em] font-mono text-neutral-800">
            {children}
        </code>
    );
}

function Callout({ children }: { children: React.ReactNode }) {
    return (
        <div className="mt-5 rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-600 leading-relaxed">
            {children}
        </div>
    );
}
