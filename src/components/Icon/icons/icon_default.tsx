import React from "react";
import { colors } from "@src/theme/tokens";

export default function IconDefault() {
  return (
    <g fill="none" fillRule="evenodd">
      <circle cx="16" cy="16" r="16" fill="currentColor" />
      <path
        d="M27.8 12.2s-.2-1.7-1-2.4c-.9-1-1.9-1-2.4-1-3.4-.2-8.4-.2-8.4-.2s-5 0-8.4.2c-.5.1-1.5.1-2.4 1-.7.7-1 2.4-1 2.4S4 14.1 4 16.1v1.8c0 1.9.2 3.9.2 3.9s.2 1.7 1 2.4c.9 1 2.1.9 2.6 1 1.9.2 8.2.2 8.2.2s5 0 8.4-.3c.5-.1 1.5-.1 2.4-1 .7-.7 1-2.4 1-2.4s.2-1.9.2-3.9V16c0-1.9-.2-3.8-.2-3.8zm-14.3 7.9v-6.7l6.5 3.4-6.5 3.3z"
        fill={colors.panel}
        fillRule="nonzero"
      />
    </g>
  );
}
