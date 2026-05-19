import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/store/authStore";
import { Loader2 } from "lucide-react";

export default function AuthCallbackPage() {
  const navigate = useNavigate();
  const hasProcessed = useRef(false);

  useEffect(() => {
    if (hasProcessed.current) return;
    hasProcessed.current = true;

    const handleCallback = async () => {
      if (!supabase) {
        navigate("/login?error=no-supabase", { replace: true });
        return;
      }

      try {
        const { data, error } = await supabase.auth.getSession();

        if (error) {
          console.error("Auth callback error:", error.message);
          navigate("/login?error=auth-failed", { replace: true });
          return;
        }

        if (data?.session) {
          const user = data.session.user;

          let { data: profile } = await supabase
            .from("profiles")
            .select("*")
            .eq("id", user.id)
            .maybeSingle();

          if (!profile) {
            const fullName = user.user_metadata?.full_name || "";
            const avatarUrl = user.user_metadata?.avatar_url || "";

            const { data: newProfile, error: insertError } = await supabase
              .from("profiles")
              .insert({
                id: user.id,
                email: user.email!,
                full_name: fullName,
                avatar_url: avatarUrl,
              })
              .select()
              .maybeSingle();

            if (!insertError && newProfile) {
              profile = newProfile;
            }
          }

          const userData = {
            id: user.id,
            email: user.email!,
            full_name: profile?.full_name || user.user_metadata?.full_name,
            avatar_url: profile?.avatar_url || user.user_metadata?.avatar_url,
          };

          useAuthStore.setState({ user: userData, loading: false });
          navigate("/dashboard", { replace: true });
        } else {
          navigate("/login?error=no-session", { replace: true });
        }
      } catch (err) {
        console.error("Callback processing failed:", err);
        navigate("/login?error=callback-failed", { replace: true });
      }
    };

    handleCallback();
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "var(--background)" }}>
      <div className="flex flex-col items-center gap-4">
        <Loader2 className="w-10 h-10 animate-spin" style={{ color: "var(--primary)" }} />
        <p className="text-sm font-medium" style={{ color: "var(--secondary-text)" }}>
          Completing sign in...
        </p>
      </div>
    </div>
  );
}
