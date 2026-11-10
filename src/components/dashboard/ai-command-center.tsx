"use client";

import { useState } from "react";

import {
  Sparkles,
  ArrowUp,
  Lightbulb,
  Bot,
  CheckCircle2,
} from "lucide-react";

const suggestions = [
  "Create a marketing strategy for my business",
  "Analyze my competitors",
  "Help me increase my sales",
];

export default function AICommandCenter() {
  const [command, setCommand] = useState("");
  const [response, setResponse] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = () => {
    if (!command.trim()) return;

    setIsLoading(true);
    setResponse("");

    // Simulated AI response
    setTimeout(() => {
      setResponse(
        `AURA received your command: "${command}". Your Business Strategist will analyze this request, Research Analyst will gather insights, and Marketing Manager will prepare recommendations.`
      );

      setIsLoading(false);
    }, 1200);
  };

  return (
    <section className="mt-8 rounded-2xl border border-purple-500/20 bg-gradient-to-br from-[#151329] to-[#0D101B] p-6">

      {/* Heading */}
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/15">
          <Sparkles className="text-purple-400" size={23} />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white">
            AI Command Center
          </h2>

          <p className="text-sm text-gray-400">
            What would you like your AI workforce to do?
          </p>
        </div>

        <span className="ml-auto rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">
          ● Ready
        </span>
      </div>

      {/* Command Input */}
      <div className="rounded-xl border border-white/10 bg-[#080A12] p-4 focus-within:border-purple-500/50">

        <textarea
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          placeholder="Describe your business goal or task..."
          rows={3}
          className="w-full resize-none bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
        />

        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">

          <p className="text-xs text-gray-500">
            <Lightbulb size={14} className="mr-1 inline" />
            Be specific for better results
          </p>

          <button
            onClick={handleSubmit}
            disabled={!command.trim() || isLoading}
            className="flex items-center gap-2 rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? "Processing..." : "Execute Command"}

            <ArrowUp size={16} />
          </button>

        </div>
      </div>

      {/* Suggestions */}
      <div className="mt-5">
        <p className="mb-3 text-xs font-medium text-gray-500">
          TRY THESE COMMANDS
        </p>

        <div className="flex flex-wrap gap-2">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => setCommand(suggestion)}
              className="rounded-lg border border-white/10 px-3 py-2 text-xs text-gray-400 transition hover:border-purple-500/40 hover:text-white"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Demo Response */}
      {response && (
        <div className="mt-6 rounded-xl border border-purple-500/20 bg-purple-500/5 p-5">

          <div className="mb-3 flex items-center gap-2">
            <Bot size={19} className="text-purple-400" />

            <h3 className="text-sm font-semibold text-white">
              AURA Response
            </h3>

            <span className="ml-auto rounded-full bg-yellow-500/10 px-2 py-1 text-[10px] text-yellow-400">
              DEMO
            </span>
          </div>

          <p className="text-sm leading-6 text-gray-300">
            {response}
          </p>

          <div className="mt-4 flex items-center gap-2 text-xs text-emerald-400">
            <CheckCircle2 size={15} />
            Command received successfully
          </div>

        </div>
      )}

    </section>
  );
}