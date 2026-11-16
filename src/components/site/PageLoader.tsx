import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useVertical } from "@/lib/subdomain-context";

export function PageLoader() {
  const { isSoftware } = useVertical();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isPending = useRouterState({ select: (s) => s.status === "pending" || s.isLoading });

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let timer: any;
    if (isPending) {
      setVisible(true);
    } else {
      timer = setTimeout(() => {
        setVisible(false);
      }, 120);
    }

    return () => {
      if (timer) clearTimeout(timer);
    };
  }, [isPending, pathname]);

  if (!visible && !isPending) return null;

  return (
    <div
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center backdrop-blur-xl transition-opacity duration-150 pointer-events-none ${
        isSoftware ? "bg-black/85 text-white" : "bg-white/85 text-slate-900"
      } ${isPending ? "opacity-100" : "opacity-0"}`}
    >
      <div className="relative z-10 flex flex-col items-center text-center space-y-4 px-6 max-w-sm animate-in fade-in zoom-in-95 duration-150">
        <div
          className={`p-3.5 rounded-3xl border shadow-2xl backdrop-blur-md ${
            isSoftware ? "border-white/10 bg-[#0d0d12]/95" : "border-white/90 bg-white/90"
          }`}
        >
          <img
            src={isSoftware ? "/logo-rect-dark.webp" : "/logo-rect.webp"}
            alt="One World Solutions"
            className="h-9 sm:h-11 w-auto object-contain"
          />
        </div>

        {/* Brand Custom Conic Loader */}
        <div className="custom-brand-loader my-1"></div>

        <p
          className={`text-[11px] font-mono font-extrabold uppercase tracking-widest ${
            isSoftware ? "text-purple-400" : "text-blue-600"
          }`}
        >
          Loading Page...
        </p>
      </div>
    </div>
  );
}
