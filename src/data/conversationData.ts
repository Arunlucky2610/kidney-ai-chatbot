interface Greeting {
  triggers: string[];
  responses: string[];
}

export const basicConversation: Record<string, Greeting> = {
  "greetings": {
    triggers: ["హలో", "హాయ్", "నమస్కారం", "hi", "hello", "hey"],
    responses: [
      "నమస్కారం! నేను మీ కిడ్నీ ఆరోగ్య సహాయకురాలిని. నేను మీకు ఎలా సహాయపడగలను?",
      "హలో! కిడ్నీ ఆరోగ్యం గురించి మీకు ఏమి తెలుసుకోవాలనుకుంటున్నారు?",
      "నమస్కారం! కిడ్నీ సమస్యలు, ఆహారం లేదా జాగ్రత్తల గురించి అడగండి."
    ]
  },
  "thanks": {
    triggers: ["ధన్యవాదాలు", "థాంక్స్", "thanks", "thank you"],
    responses: [
      "ఎప్పుడైనా! మీ ఆరోగ్యమే నా ప్రధమ ఆలోచన.",
      "మీకు సహాయపడగలిగినందుకు సంతోషం!",
      "స్వస్థంగా ఉండండి!"
    ]
  }
};