## Packages
framer-motion | Essential for the "stunning" animations and smooth transitions required
date-fns | For formatting dates in chat and lists
clsx | For conditional class names
tailwind-merge | For merging tailwind classes in reusable components

## Notes
Tailwind Config - extend fontFamily:
fontFamily: {
  display: ["var(--font-display)"],
  body: ["var(--font-body)"],
}
Chat integration uses SSE (Server-Sent Events) for streaming responses.
The app relies on Replit Auth for user identity.
