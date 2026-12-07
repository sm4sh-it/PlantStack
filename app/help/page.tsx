import fs from "fs";
import path from "path";
import Markdown from "react-markdown";
import { prisma } from "@/lib/prisma";
import { t } from "@/lib/i18n";
import HelpTabs from "@/components/HelpTabs";

export const dynamic = "force-dynamic";

function extractPlainText(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(extractPlainText).join("");
  if (node && typeof node === "object" && "props" in node) {
    return extractPlainText((node as { props?: { children?: React.ReactNode } }).props?.children);
  }
  return "";
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9äöüß\s_-]/g, "")
    .replace(/\s/g, "-");
}

function loadHomeAssistantGuide(lang: string): string {
  const filename = lang === "de" ? "home-assistant.de.md" : "home-assistant.md";
  const fallbackName = "home-assistant.md";
  const candidates = [
    path.join(process.cwd(), "docs", filename),
    path.join(process.cwd(), "docs", fallbackName),
  ];

  for (const filePath of candidates) {
    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, "utf8");
      // Strip top H1 title + relative GitHub language-switch line so /help renders cleanly
      return raw
        .replace(/^# .*\r?\n+/, "")
        .replace(/^\[English\]\(home-assistant\.md\)\s*\|\s*\[Deutsch\]\(home-assistant\.de\.md\)\r?\n+/, "");
    }
  }

  return lang === "de"
    ? "Die Home-Assistant-Anleitung (`docs/home-assistant.de.md`) wurde nicht gefunden."
    : "Home Assistant guide (`docs/home-assistant.md`) was not found.";
}

export default async function HelpPage() {
  let lang = "en";
  try {
    const appConfig = await prisma.appConfig.findUnique({ where: { id: 1 } });
    if (appConfig?.language) {
      lang = appConfig.language;
    }
  } catch {
    // Fallback to default language if DB is unavailable
  }

  const haMarkdown = loadHomeAssistantGuide(lang);

  const homeAssistantContent = (
    <Markdown
      components={{
        h2: ({ children, ...props }) => {
          const id = slugifyHeading(extractPlainText(children));
          return (
            <h2 id={id} className="scroll-mt-24" {...props}>
              {children}
            </h2>
          );
        },
        h3: ({ children, ...props }) => {
          const id = slugifyHeading(extractPlainText(children));
          return (
            <h3 id={id} className="scroll-mt-24" {...props}>
              {children}
            </h3>
          );
        },
      }}
    >
      {haMarkdown}
    </Markdown>
  );

  return (
    <HelpTabs
      lang={lang}
      backLabel={t("backToDashboard", lang)}
      homeAssistantContent={homeAssistantContent}
    />
  );
}
