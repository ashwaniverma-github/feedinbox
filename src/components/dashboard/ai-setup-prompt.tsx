"use client";

import { CodeBlock } from "@/components/ui/code-block";
import { Sparkles } from "lucide-react";

function buildPrompt(projectKey: string, origin: string) {
    return `Read ${origin}/llms.txt (the Feedinbox integration guide) and integrate Feedinbox into my app. Detect my framework and use the right approach.

Add the Feedinbox feedback widget using data-project-key="${projectKey}".`;
}

export function AISetupPrompt({
    projectKey,
    origin,
}: {
    projectKey: string;
    origin: string;
}) {
    const prompt = buildPrompt(projectKey, origin);

    return (
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-5">
            <div className="flex items-center gap-2 mb-1">
                <Sparkles className="h-4 w-4 text-primary" />
                <h3 className="font-semibold">Set it up with your AI assistant</h3>
                <span className="ml-auto rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                    Fastest
                </span>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
                Paste this into Cursor, Claude Code, Copilot, or any AI coding agent. It reads our guide
                and wires Feedinbox into your codebase for you.
            </p>
            <CodeBlock code={prompt} language="text" filename="Prompt for your AI assistant" />
            <p className="text-xs text-muted-foreground mt-3">
                It reads{" "}
                <a href={`${origin}/llms.txt`} target="_blank" rel="noopener" className="text-primary hover:underline">
                    {origin.replace(/^https?:\/\//, "")}/llms.txt
                </a>
                , a complete plain-text guide written for AI agents. Full docs:{" "}
                <a href="/docs" target="_blank" rel="noopener" className="text-primary hover:underline">
                    /docs
                </a>
                .
            </p>
        </div>
    );
}
