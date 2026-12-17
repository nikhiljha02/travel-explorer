import { tripPlanSchema } from "../schemas/tripPlanSchema";

const API_URL = "https://api.openai.com/v1/responses";
const MODEL = "gpt-6-luna";

function parseCompletedRootFields(jsonText) {
  if (!jsonText.startsWith("{")) return {};

  const fields = {};
  let index = 1;
  const skipWhitespace = () => {
    while (/\s/.test(jsonText[index] ?? "")) index += 1;
  };
  const readStringEnd = (start) => {
    let escaped = false;
    for (let cursor = start + 1; cursor < jsonText.length; cursor += 1) {
      const char = jsonText[cursor];
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') return cursor + 1;
    }
    return null;
  };
  const readValueEnd = (start) => {
    const first = jsonText[start];
    if (first === '"') return readStringEnd(start);
    if (first === "{" || first === "[") {
      const stack = [first === "{" ? "}" : "]"];
      let inString = false;
      let escaped = false;
      for (let cursor = start + 1; cursor < jsonText.length; cursor += 1) {
        const char = jsonText[cursor];
        if (inString) {
          if (escaped) escaped = false;
          else if (char === "\\") escaped = true;
          else if (char === '"') inString = false;
          continue;
        }
        if (char === '"') inString = true;
        else if (char === "{") stack.push("}");
        else if (char === "[") stack.push("]");
        else if (char === stack.at(-1)) {
          stack.pop();
          if (stack.length === 0) return cursor + 1;
        }
      }
      return null;
    }

    for (let cursor = start; cursor < jsonText.length; cursor += 1) {
      if (jsonText[cursor] === "," || jsonText[cursor] === "}") return cursor;
    }
    return null;
  };

  while (index < jsonText.length) {
    skipWhitespace();
    if (jsonText[index] !== '"') break;
    const keyEnd = readStringEnd(index);
    if (keyEnd === null) break;

    let key;
    try {
      key = JSON.parse(jsonText.slice(index, keyEnd));
    } catch {
      break;
    }

    index = keyEnd;
    skipWhitespace();
    if (jsonText[index] !== ":") break;
    index += 1;
    skipWhitespace();

    const valueStart = index;
    const valueEnd = readValueEnd(valueStart);
    if (valueEnd === null) break;
    try {
      fields[key] = JSON.parse(jsonText.slice(valueStart, valueEnd));
    } catch {
      break;
    }

    index = valueEnd;
    skipWhitespace();
    if (jsonText[index] === ",") index += 1;
    else break;
  }

  return fields;
}

const API_KEY = import.meta.env.VITE_OPENAI_API_KEY;

export const generateTravelPlan = async (preferences, onProgress) => {
  if (!API_KEY) {
    throw new Error("OpenAI API key is missing. Check your .env file.");
  }

  const prompt = `You are a practical travel planner. Create a concise, personalized trip guide for these preferences:
${JSON.stringify(preferences)}

Rules:
- Set trip.destination_image_query to a concise Unsplash search phrase for a real, recognizable scene from this destination. Base it on the destination and named landmarks, not generic travel terms.
- Include one itinerary entry per trip day with exactly 2 activities. Give each a local time, duration, place, a short description of at most 12 words, category, and estimated cost.
- Add exactly 4 well-known attractions with accurate coordinates for the named place, a short description, address, best time, and visit duration. Do not use city-center coordinates as attraction pins.
- Include the destination IANA time zone. Make route nights add up to trip duration.
- Use the requested currency. Keep budget category amounts consistent with the total and remaining budget.
- Tailor the plan to style, interests, and special requirements. Never say a booking is confirmed or invent live prices, availability, opening hours, or events.
- Keep every text field concise. Return only data matching the schema.`;

  try {
    const startTime = performance.now();
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
      body: JSON.stringify({
        model: MODEL,
        reasoning: { effort: "none" },
        service_tier: "fast",
        stream: true,
        input: prompt,
        text: {
          format: {
            type: "json_schema",
            name: "travel_plan",
            strict: true,
            schema: tripPlanSchema,
          },
        },
        max_output_tokens: 12000,
      }),
    });
    if (!response.ok) {
      const errorResult = await response.json();
      throw new Error(
        errorResult.error?.message || "Failed to generate travel plan.",
      );
    }

    if (!response.body) {
      throw new Error("The AI response stream is not available in this browser.");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let generatedText = "";
    let completedResponse = null;
    let partialTripSent = false;
    let partialSpotsSent = false;
    let firstMapSeconds = null;

    const handleEvent = (event) => {
      if (event.type === "response.output_text.delta") {
        generatedText += event.delta;
        if ((!partialTripSent || !partialSpotsSent) && onProgress) {
          const partial = parseCompletedRootFields(generatedText);
          const hasTrip = Boolean(partial.trip);
          const hasSpots = Array.isArray(partial.famous_spots);
          if ((hasTrip && !partialTripSent) || (hasSpots && !partialSpotsSent)) {
            if (hasTrip) partialTripSent = true;
            if (hasSpots) {
              partialSpotsSent = true;
              firstMapSeconds = ((performance.now() - startTime) / 1000).toFixed(2);
            }
            onProgress({
              trip: partial.trip,
              famous_spots: partial.famous_spots,
            });
          }
        }
      } else if (event.type === "response.completed") {
        completedResponse = event.response;
      } else if (event.type === "response.incomplete") {
        throw new Error("The AI response was incomplete. Please try again.");
      } else if (event.type === "response.failed" || event.type === "error") {
        throw new Error(
          event.response?.error?.message || event.error?.message || "Failed to generate travel plan.",
        );
      }
    };

    const processBlock = (block) => {
      const data = block
        .split(/\r?\n/)
        .filter((line) => line.startsWith("data:"))
        .map((line) => line.slice(5).trim())
        .join("\n");
      if (!data || data === "[DONE]") return;
      try {
        handleEvent(JSON.parse(data));
      } catch (error) {
        if (error instanceof SyntaxError) return;
        throw error;
      }
    };

    while (true) {
      const { value, done } = await reader.read();
      buffer += decoder.decode(value, { stream: !done });
      const blocks = buffer.split(/\r?\n\r?\n/);
      buffer = blocks.pop() || "";

      for (const block of blocks) processBlock(block);

      if (done) {
        if (buffer.trim()) processBlock(buffer);
        break;
      }
    }

    if (!completedResponse) {
      throw new Error("The AI response ended before the guide was complete. Please try again.");
    }

    const elapsedSeconds = ((performance.now() - startTime) / 1000).toFixed(2);
    console.info(`Trip plan response: ${elapsedSeconds}s`, {
      model: MODEL,
      serviceTier: "fast",
      firstMapSeconds,
      inputTokens: completedResponse.usage?.input_tokens,
      outputTokens: completedResponse.usage?.output_tokens,
    });

    const outputContent = completedResponse.output
      ?.filter((item) => item.type === "message")
      .flatMap((item) => item.content || []);

    const refusal = outputContent?.find((item) => item.type === "refusal");

    if (refusal) {
      throw new Error(refusal.refusal || "The AI refused this request.");
    }

    generatedText ||= outputContent?.find(
      (item) => item.type === "output_text",
    )?.text;

    if (!generatedText) {
      throw new Error("No travel plan was returned by the AI.");
    }

    const travelPlan = JSON.parse(generatedText);

    return travelPlan;
  } catch (error) {
    console.error("Travel plan generation error:", error);

    throw new Error(
      error.message || "Something went wrong while generating your trip.",
      { cause: error },
    );
  }
};
