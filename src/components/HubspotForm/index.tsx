import React from "react";
import { colors, fonts } from "@src/theme/tokens";

export function HubspotForm({
  formId,
  onFormSubmitted,
}: {
  formId: string;
  onFormSubmitted?: () => void;
}) {
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    const windowAsAny = window as any;
    setIsClient(true);

    // Load HubSpot script if not already loaded
    if (typeof window !== "undefined" && !windowAsAny.hbspt) {
      const script = document.createElement("script");
      script.src = "//js.hsforms.net/forms/embed/v2.js";
      script.async = true;
      script.onload = () => {
        // Create the form after script loads
        if (windowAsAny.hbspt) {
          windowAsAny.hbspt.forms.create({
            portalId: "21748317",
            formId: formId,
            region: "na1",
            target: `#hubspot-form-${formId}`,
            onFormSubmitted: onFormSubmitted,
          });
        }
      };
      document.head.appendChild(script);
    } else if (windowAsAny.hbspt) {
      // Script already loaded, create form immediately
      windowAsAny.hbspt.forms.create({
        portalId: "21748317",
        formId: formId,
        region: "na1",
        target: `#hubspot-form-${formId}`,
        onFormSubmitted: onFormSubmitted,
      });
    }
  }, [formId]);

  // Only render the container div on the client
  if (!isClient) {
    return <div id={`hubspot-form-${formId}`} />;
  }

  return (
    <>
      {/* eslint-disable-next-line react/no-unknown-property */}
      <style jsx global>{`
        /* Container styles */
        .hubspot-form {
          min-height: 200px;
          min-width: 200px;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          border-radius: 12px;
          background: linear-gradient(
            135deg,
            ${colors.surfaceHover} 0%,
            ${colors.surfaceHover} 100%
          );
          border: 1px solid ${colors.lineStrong};
          backdrop-filter: blur(10px);
        }

        /* Form element styles */
        .hubspot-form form {
          background: transparent !important;
        }

        .hubspot-form .hs-form-field {
          margin-bottom: 20px !important;
        }

        /* Label styles */
        .hubspot-form .hs-form-field label {
          display: block !important;
          color: ${colors.onAction} !important;
          font-size: 14px !important;
          font-weight: 500 !important;
          margin-bottom: 8px !important;
          font-family: ${fonts.text} !important;
        }

        /* Specific styles for text and email inputs */
        .hubspot-form input[type="text"],
        .hubspot-form input[type="email"] {
          width: 100% !important;
          padding: 12px 16px !important;
          border: 2px solid ${colors.lineStrong} !important;
          border-radius: 8px !important;
          background: ${colors.surfaceHover} !important;
          color: ${colors.onAction} !important;
          font-size: 14px !important;
          font-family: ${fonts.text} !important;
          transition: all 0.3s ease !important;
          outline: none !important;
          margin-bottom: 8px !important;
          box-sizing: border-box !important;
          -webkit-appearance: none !important;
          -moz-appearance: none !important;
          appearance: none !important;
        }

        .hubspot-form input[type="text"]:focus,
        .hubspot-form input[type="email"]:focus {
          border-color: ${colors.accent} !important;
          background: ${colors.surfaceHover} !important;
          box-shadow: 0 0 0 1px ${colors.focus} !important;
        }

        .hubspot-form input[type="text"]::placeholder,
        .hubspot-form input[type="email"]::placeholder {
          color: ${colors.textMuted} !important;
        }

        /* Button styles */
        .hubspot-form .hs-button {
          margin-top: 23px;
          background: ${colors.action};
          color: ${colors.onAction} !important;
          border: 1px solid ${colors.action} !important;
          padding: 14px 28px !important;
          border-radius: 8px !important;
          font-size: 16px !important;
          font-weight: 600 !important;
          font-family: ${fonts.text} !important;
          cursor: pointer !important;
          transition: all 0.3s ease !important;
          text-transform: none !important;
          letter-spacing: 0.5px !important;
          width: auto !important;
          min-width: 200px !important;
        }

        .hubspot-form .hs-button:hover {
          background: ${colors.actionHover};
          border-color: ${colors.actionHover} !important;
        }

        .hubspot-form .hs-button:active {
          transform: translateY(0) !important;
          box-shadow: none !important;
        }

        /* Error message styles */
        .hubspot-form .hs-error-msgs {
          color: ${colors.danger} !important;
          font-size: 12px !important;
          margin-top: 4px !important;
          font-family: ${fonts.text} !important;
        }

        .hubspot-form .hs-error-msgs ul {
          list-style: none !important;
          padding: 0 !important;
          margin: 0 !important;
        }

        /* Privacy notice styles */
        .hubspot-form .hs-form-field .hs-form-field__reminder {
          color: ${colors.text} !important;
          font-size: 12px !important;
          margin-top: 8px !important;
          font-family: ${fonts.text} !important;
        }

        .hubspot-form .hs-form-field .hs-form-field__reminder a {
          color: ${colors.accent} !important;
          text-decoration: underline !important;
        }

        /* Responsive design */
        @media (max-width: 768px) {
          .hubspot-form {
            padding: 16px !important;
          }

          .hubspot-form input[type="text"],
          .hubspot-form input[type="email"] {
            padding: 10px 14px !important;
            font-size: 16px !important; /* Prevents zoom on iOS */
          }

          .hubspot-form .hs-button {
            width: 100% !important;
            padding: 16px 24px !important;
          }
        }
      `}</style>
      <div id={`hubspot-form-${formId}`} className="hubspot-form" />
    </>
  );
}
