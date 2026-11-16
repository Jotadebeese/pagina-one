export const HONEYPOT_FIELD_NAME = "hp_company";

const CLOUDFLARE_TEST_SECRET = "1x0000000000000000000000000000000AA";

interface TurnstileVerifyResponse {
  success: boolean;
  "error-codes"?: string[];
}

/**
 * Returns true if a hidden honeypot field was populated by an automated bot.
 */
export function isHoneypotTriggered(formData: FormData): boolean {
  const value = formData.get(HONEYPOT_FIELD_NAME);
  return typeof value === "string" && value.trim().length > 0;
}

/**
 * Verifies a Cloudflare Turnstile response token when TURNSTILE_SECRET_KEY is configured.
 * Bypasses verification cleanly in local development or before Turnstile keys are provisioned.
 */
export async function verifyTurnstileToken(
  token: string | null | undefined,
  remoteIp?: string,
): Promise<{ success: boolean; error?: string }> {
  const isProd = process.env.NODE_ENV === "production";
  const secretKey =
    process.env.TURNSTILE_SECRET_KEY ||
    (!isProd ? CLOUDFLARE_TEST_SECRET : null);

  if (!secretKey) {
    console.warn(
      "Turnstile: TURNSTILE_SECRET_KEY is not configured; bypassing verification.",
    );
    return { success: true };
  }

  if (!token) {
    if (!isProd && !process.env.TURNSTILE_SECRET_KEY) {
      return { success: true };
    }
    return {
      success: false,
      error: "Please complete the security check before submitting.",
    };
  }

  try {
    const body = new URLSearchParams();
    body.append("secret", secretKey);
    body.append("response", token);
    if (remoteIp) {
      body.append("remoteip", remoteIp);
    }

    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body,
      },
    );

    if (!res.ok) {
      return {
        success: false,
        error: "Security verification service unavailable. Please try again.",
      };
    }

    const data: TurnstileVerifyResponse = await res.json();
    if (!data.success) {
      return {
        success: false,
        error: "Security verification failed. Please try again.",
      };
    }

    return { success: true };
  } catch {
    return {
      success: false,
      error: "Failed to verify security check. Please try again later.",
    };
  }
}
