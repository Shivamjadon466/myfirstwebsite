import React from "react";
import {
  Bot,
  Code2,
  Globe,
  Layers,
  Megaphone,
  SearchCheck,
} from "lucide-react";
import type { ServiceIconKey } from "@/data/services";

interface ServiceIconProps {
  name: ServiceIconKey;
  className?: string;
}

export function ServiceIcon({ name, className = "h-6 w-6" }: ServiceIconProps) {
  switch (name) {
    case "megaphone":
      return <Megaphone className={className} />;
    case "search":
      return <SearchCheck className={className} />;
    case "bot":
      return <Bot className={className} />;
    case "layers":
      return <Layers className={className} />;
    case "globe":
      return <Globe className={className} />;
    case "code":
      return <Code2 className={className} />;
  }
}
