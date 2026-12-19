import { ViewTransition } from "react";

/**
 * Templates remount on every navigation, so the page content fades out and
 * rises in. The header and the WhatsApp button are named in their own
 * components and stay still. See globals.css for the animation.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
