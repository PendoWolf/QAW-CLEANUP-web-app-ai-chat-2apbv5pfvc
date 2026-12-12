// The Pendo agent, when it is installed on the page, exposes trackAgent for
// tracking interactions with the Tripwise Assistant.
interface Window {
  pendo?: {
    trackAgent: (eventType: "prompt" | "agent_response" | "user_reaction", metadata: object) => void;
  };
}
