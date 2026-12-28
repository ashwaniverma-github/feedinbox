"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loading } from "@/components/ui/loading";
import {
    ArrowRight,
    Check,
    ChevronDown,
} from "lucide-react";
import { CodeBlock } from "@/components/ui/code-block";
import { AISetupPrompt } from "@/components/dashboard/ai-setup-prompt";
import { getEmbedCode } from "@/lib/snippets";
import Image from "next/image";

interface OnboardingData {
    projectName: string;
    projectDomain: string;
}

export default function OnboardingPage() {
    const router = useRouter();
    const { data: session, status } = useSession();
    const [currentStep, setCurrentStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [projectKey, setProjectKey] = useState("");
    const [error, setError] = useState("");
    const [origin, setOrigin] = useState("");

    const [data, setData] = useState<OnboardingData>({
        projectName: "",
        projectDomain: "",
    });

    const [showManual, setShowManual] = useState(false);

    useEffect(() => {
        setOrigin(window.location.origin);
    }, []);

    // Check if user already has projects
    useEffect(() => {
        const checkProjects = async () => {
            try {
                const res = await fetch("/api/projects");
                const projects = await res.json();
                if (Array.isArray(projects) && projects.length > 0) {
                    router.replace("/dashboard");
                }
            } catch (error) {
                console.error("Failed to check projects:", error);
            }
        };
        if (status === "authenticated") {
            checkProjects();
        }
    }, [status, router]);

    const canProceed = () => {
        switch (currentStep) {
            case 1:
                return data.projectName.trim().length > 0;
            case 2:
                return true;
            default:
                return false;
        }
    };

    const createProject = async () => {
        setLoading(true);
        setError("");
        try {
            const res = await fetch("/api/projects", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: data.projectName,
                    domain: data.projectDomain || undefined,
                }),
            });

            if (!res.ok) {
                const result = await res.json();
                throw new Error(result.error || "Failed to create project");
            }

            const project = await res.json();
            setProjectKey(project.widgetKey);

            setCurrentStep(2);
        } catch (err) {
            setError(err instanceof Error ? err.message : "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    const handleFinish = () => {
        router.push("/dashboard");
    };

    if (status === "loading") {
        return (
            <div className="flex h-screen items-center justify-center bg-background">
                <Loading size="lg" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <div className="border-b border-border bg-card/50 backdrop-blur-xl">
                <div className="mx-auto max-w-3xl px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <Image
                                src="/feedinbox.png"
                                alt="Feedinbox"
                                width={120}
                                height={32}
                                className="h-8 rounded-full w-auto"
                            />
                            <span className="ml-2 text-lg font-bold tracking-tight">Feedinbox</span>
                        </div>
                        <div className="flex items-center gap-2">
                            {[1, 2].map((step) => (
                                <div
                                    key={step}
                                    className={cn(
                                        "flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-all",
                                        currentStep === step
                                            ? "bg-primary text-primary-foreground"
                                            : currentStep > step
                                                ? "bg-primary/20 text-primary"
                                                : "bg-muted text-muted-foreground"
                                    )}
                                >
                                    {currentStep > step ? <Check className="h-4 w-4" /> : step}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-3xl px-4 py-12">
                {/* Step 1: Create Project */}
                {currentStep === 1 && (
                    <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                        <div className="text-center mb-10">
                            <h1 className="text-3xl font-bold text-foreground">
                                Welcome{session?.user?.name ? `, ${session.user.name.split(" ")[0]}` : ""}! 👋
                            </h1>
                            <p className="mt-2 text-muted-foreground">
                                Create your first project to start collecting feedback.
                                <br />
                                A project is the site or app you'll install Feedinbox on.
                            </p>
                        </div>

                        <Card className="mx-auto max-w-md">
                            <CardContent className="p-6 space-y-6">
                                <Input
                                    label="Project Name"
                                    placeholder="My Awesome App"
                                    value={data.projectName}
                                    onChange={(e) => setData((prev) => ({ ...prev, projectName: e.target.value }))}
                                />
                                <Input
                                    label="Domain (optional)"
                                    placeholder="myapp.com"
                                    value={data.projectDomain}
                                    onChange={(e) => setData((prev) => ({ ...prev, projectDomain: e.target.value }))}
                                />
                                {error && <p className="text-sm text-destructive">{error}</p>}
                            </CardContent>
                        </Card>
                    </div>
                )}

                {/* Step 2: Install */}
                {currentStep === 2 && (
                    <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                        <div className="text-center mb-10">
                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                                <Check className="h-7 w-7 text-green-600 dark:text-green-400" />
                            </div>
                            <h1 className="text-3xl font-bold text-foreground">Project created</h1>
                            <p className="mx-auto mt-2 max-w-md text-muted-foreground">
                                One last step: get the script onto your site. Hand the prompt to your
                                AI agent, or install it yourself.
                            </p>
                        </div>

                        <div className="mx-auto max-w-2xl space-y-5">
                            {/* State of the project, as one quiet list rather than the pair of
                                coloured banners that used to float between the sections. */}
                            <div className="rounded-xl border border-border bg-card p-5">
                                <h2 className="text-sm font-semibold text-foreground">What&apos;s ready</h2>
                                <ul className="mt-3 space-y-2.5 text-sm">
                                    <li className="flex items-start gap-2.5">
                                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600 dark:text-green-400" />
                                        <span className="text-muted-foreground">
                                            <span className="font-medium text-foreground">{data.projectName}</span>{" "}
                                            created, with its own project key.
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-2.5">
                                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-green-600 dark:text-green-400" />
                                        <span className="text-muted-foreground">
                                            <span className="font-medium text-foreground">Feedback widget is on.</span>{" "}
                                            It needs no extra code beyond the script.
                                        </span>
                                    </li>
                                </ul>
                            </div>

                            {/* Primary path: AI agent */}
                            <AISetupPrompt projectKey={projectKey} origin={origin} />

                            {/* Secondary path: a real disclosure rather than a bare text link,
                                so it reads as an alternative and not an afterthought. */}
                            <div className="overflow-hidden rounded-xl border border-border">
                                <button
                                    onClick={() => setShowManual((s) => !s)}
                                    aria-expanded={showManual}
                                    className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted/50"
                                >
                                    Prefer to install it yourself?
                                    <ChevronDown
                                        className={cn(
                                            "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
                                            showManual && "rotate-180"
                                        )}
                                    />
                                </button>

                                {showManual && (
                                    <div className="space-y-6 border-t border-border p-5">
                                        <div className="space-y-3">
                                            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
                                                Add the script to your site
                                            </h3>
                                            <p className="text-sm text-muted-foreground">
                                                Paste this before the closing{" "}
                                                <code className="rounded bg-muted px-1.5 py-0.5 text-xs">&lt;/body&gt;</code> tag.
                                            </p>
                                            <CodeBlock code={getEmbedCode("html", projectKey, origin)} language="html" filename="Your website" />
                                        </div>

                                        <p className="text-sm text-muted-foreground">
                                            Full reference:{" "}
                                            <a href="/docs" target="_blank" rel="noopener" className="text-primary hover:underline">/docs</a>.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Navigation: a single primary action per step. */}
                {currentStep === 1 ? (
                    <div className="mt-10 flex justify-center">
                        <Button onClick={createProject} disabled={!canProceed() || loading} size="lg">
                            {loading ? (
                                <Loading size="sm" />
                            ) : (
                                <>
                                    Create Project
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </>
                            )}
                        </Button>
                    </div>
                ) : (
                    <div className="mt-10 flex justify-center">
                        <Button onClick={handleFinish} size="lg">
                            Go to Dashboard
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
