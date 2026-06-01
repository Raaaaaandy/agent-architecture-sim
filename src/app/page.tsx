"use client";

import { useEffect, useState } from "react";
import { MessageSquare, Phone, Mail, Plus, type LucideIcon } from "lucide-react";
import { ScrollingLog } from "@/components/ScrollingLog";

interface Option {
  label: string;
  Icon: LucideIcon;
  events: string[];
}

const OPTIONS: Option[] = [
  {
    label: "Chat",
    Icon: MessageSquare,
    events: [
      "Creating web chat channel...",
      "Provisioning Cloud Run endpoint...",
      "✓ Endpoint live in us-central1",
      "Generating JavaScript embed snippet...",
      "Configuring CORS policy...",
      "Enabling Cloud Firestore for sessions...",
      "✓ Session store initialized",
      "✓ Chat channel ready",
    ],
  },
  {
    label: "Voice",
    Icon: Phone,
    events: [
      "Requesting Twilio phone number...",
      "✓ Provisioned: +1 (555) 019-2847",
      "Creating inbound webhook handler...",
      "Deploying Cloud Run service...",
      "✓ Cloud Run endpoint live",
      "Registering webhook URL with Twilio...",
      "✓ Webhook active",
      "Enabling Cloud Speech-to-Text API...",
      "Configuring streaming recognition...",
      "✓ Voice channel ready",
    ],
  },
  {
    label: "Email",
    Icon: Mail,
    events: [
      "Provisioning inbound email address...",
      "✓ agent@inbox.yourdomain.com",
      "Creating Cloud Pub/Sub topic...",
      "Deploying email processor to Cloud Run...",
      "✓ Processor live",
      "Configuring SendGrid inbound parse...",
      "Updating DNS MX records...",
      "✓ Email channel ready",
    ],
  },
];

export default function Home() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Option | null>(null);
  const [logMessages, setLogMessages] = useState<string[]>([]);

  // Tick through events one by one after selection
  useEffect(() => {
    if (!selected) return;
    let i = 0;
    const id = setInterval(() => {
      if (i >= selected.events.length) { clearInterval(id); return; }
      setLogMessages((prev) => [...prev, selected.events[i]]);
      i++;
    }, 900);
    return () => clearInterval(id);
  }, [selected]);

  function handleSelect(option: Option) {
    setSelected(option);
    setLogMessages([]);
    setOpen(false);
  }

  const SelectedIcon = selected?.Icon;

  return (
    <main
      className="min-h-screen w-full flex items-center justify-center"
      style={{
        backgroundColor: "#e8e8e8",
        backgroundImage: `
          linear-gradient(rgba(0,0,0,0.07) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,0,0,0.07) 1px, transparent 1px)
        `,
        backgroundSize: "40px 40px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        {/* The circle / pill */}
        <div
          style={{
            position: "relative",
            borderRadius: 9999,
            overflow: "hidden",
            background: "linear-gradient(135deg, #a100c2, #f06292, #ec407a)",
            width: selected ? 96 : open ? 264 : 96,
            height: 96,
            transition: "width 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        >
          {/* White options area — only visible when pill is open and nothing selected */}
          {!selected && (
            <div
              style={{
                position: "absolute",
                top: 2,
                right: 2,
                bottom: 2,
                left: open ? 56 : 96,
                borderRadius: 9999,
                background: "white",
                display: "flex",
                alignItems: "center",
                transition: "left 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 4,
                  paddingRight: 10,
                  opacity: open ? 1 : 0,
                  pointerEvents: open ? "auto" : "none",
                  transition: open ? "opacity 0.2s ease 0.3s" : "opacity 0.1s ease",
                }}
              >
                {OPTIONS.map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => handleSelect(opt)}
                    className="flex flex-col items-center gap-1.5 rounded-xl px-4 py-2 transition-colors duration-150 hover:bg-gray-100"
                    style={{ color: "#9ca3af" }}
                  >
                    <opt.Icon size={18} strokeWidth={1.75} />
                    <span style={{ fontSize: 12, fontWeight: 500 }}>{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Button area — gradient bg shows through from outer div */}
          <button
            onClick={selected ? undefined : () => setOpen((o) => !o)}
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: !selected && open ? 56 : 96,
              height: 96,
              zIndex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: selected ? "default" : "pointer",
              transition: "width 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            {selected && SelectedIcon ? (
              // Selected state: white icon + label on gradient
              <>
                <SelectedIcon
                  size={24}
                  strokeWidth={1.75}
                  color="white"
                  style={{ transform: "translateY(-8px)" }}
                />
                <span
                  style={{
                    position: "absolute",
                    bottom: 18,
                    color: "white",
                    fontSize: 12,
                    fontWeight: 500,
                    letterSpacing: "0.02em",
                    pointerEvents: "none",
                  }}
                >
                  {selected.label}
                </span>
              </>
            ) : (
              // Default state: + and "Add Input"
              <>
                <Plus
                  size={28}
                  strokeWidth={2.5}
                  color="white"
                  style={{
                    transform: `translateY(${open ? 0 : -8}px) rotate(${open ? 45 : 0}deg)`,
                    transition: "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    bottom: 18,
                    color: "white",
                    fontSize: 12,
                    fontWeight: 500,
                    letterSpacing: "0.02em",
                    pointerEvents: "none",
                    opacity: open ? 0 : 1,
                    transition: "opacity 0.15s",
                  }}
                >
                  Add Input
                </span>
              </>
            )}
          </button>
        </div>

        {/* Scrolling log — appears once something is selected */}
        {selected && (
          <ScrollingLog messages={logMessages} />
        )}
      </div>
    </main>
  );
}
