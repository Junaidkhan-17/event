
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

export const subscribeToNewsletter = async (email) => {
  if (!API_BASE_URL) {
    throw new Error(
      "Newsletter service is not configured. Please configure VITE_API_BASE_URL."
    );
  }

  const response = await fetch(
    `${API_BASE_URL}/api/newsletter/subscribe`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email }),
    }
  );

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      result.message || "Newsletter subscription failed."
    );
  }

  return result;
};
