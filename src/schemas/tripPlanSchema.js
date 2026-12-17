export const tripPlanSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    trip: {
      type: "object",
      additionalProperties: false,
      properties: {
        destination: { type: "string" },
        destination_image_query: { type: "string" },
        travellers: { type: "integer" },
        duration_days: { type: "integer" },
        duration_nights: { type: "integer" },
        travel_month: { type: "string" },
        suggested_start_date: { type: "string" },
        suggested_end_date: { type: "string" },
        departure_airport: { type: "string" },
        destination_time_zone: { type: "string" },
        currency: { type: "string" },
        total_budget: { type: "number" },
        estimated_total_cost: { type: "number" },
      },
      required: [
        "destination",
        "destination_image_query",
        "travellers",
        "duration_days",
        "duration_nights",
        "travel_month",
        "suggested_start_date",
        "suggested_end_date",
        "departure_airport",
        "destination_time_zone",
        "currency",
        "total_budget",
        "estimated_total_cost",
      ],
    },

    famous_spots: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          name: { type: "string" },
          city: { type: "string" },
          address: { type: "string" },
          description: { type: "string" },
          category: { type: "string" },
          latitude: { type: "number" },
          longitude: { type: "number" },
          best_time: { type: "string" },
          visit_duration: { type: "string" },
        },
        required: [
          "name",
          "city",
          "address",
          "description",
          "category",
          "latitude",
          "longitude",
          "best_time",
          "visit_duration",
        ],
      },
    },

    route: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          city: { type: "string" },
          nights: { type: "integer" },
        },
        required: ["city", "nights"],
      },
    },

    flights: {
      type: "object",
      additionalProperties: false,
      properties: {
        outbound: {
          type: "object",
          additionalProperties: false,
          properties: {
            from: { type: "string" },
            to: { type: "string" },
            airport_codes: {
              type: "array",
              items: { type: "string" },
            },
            type: { type: "string" },
          },
          required: ["from", "to", "airport_codes", "type"],
        },
        return: {
          type: "object",
          additionalProperties: false,
          properties: {
            from: { type: "string" },
            to: { type: "string" },
            airport_codes: {
              type: "array",
              items: { type: "string" },
            },
            type: { type: "string" },
          },
          required: ["from", "to", "airport_codes", "type"],
        },
        estimated_cost_for_two: { type: "number" },
      },
      required: ["outbound", "return", "estimated_cost_for_two"],
    },

    hotels: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          city: { type: "string" },
          nights: { type: "integer" },
          preferred_areas: {
            type: "array",
            items: { type: "string" },
          },
          hotel_type: { type: "string" },
          estimated_cost: { type: "number" },
        },
        required: [
          "city",
          "nights",
          "preferred_areas",
          "hotel_type",
          "estimated_cost",
        ],
      },
    },

    itinerary: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          day: { type: "integer" },
          date: { type: "string" },
          city: { type: "string" },
          activities: {
            type: "array",
            items: {
              type: "object",
              additionalProperties: false,
              properties: {
                time: { type: "string" },
                title: { type: "string" },
                description: { type: "string" },
                location: { type: "string" },
                category: { type: "string" },
                duration: { type: "string" },
                estimated_cost: { type: "number" },
              },
              required: [
                "time",
                "title",
                "description",
                "location",
                "category",
                "duration",
                "estimated_cost",
              ],
            },
          },
        },
        required: ["day", "date", "city", "activities"],
      },
    },

    transport: {
      type: "object",
      additionalProperties: false,
      properties: {
        intercity: {
          type: "array",
          items: {
            type: "object",
            additionalProperties: false,
            properties: {
              from: { type: "string" },
              to: { type: "string" },
              mode: { type: "string" },
              estimated_cost: { type: "number" },
            },
            required: ["from", "to", "mode", "estimated_cost"],
          },
        },
        local_transport: {
          type: "object",
          additionalProperties: false,
          properties: {
            mode: {
              type: "array",
              items: { type: "string" },
            },
            estimated_cost: { type: "number" },
          },
          required: ["mode", "estimated_cost"],
        },
      },
      required: ["intercity", "local_transport"],
    },

    budget_breakdown: {
      type: "object",
      additionalProperties: false,
      properties: {
        flights: { type: "number" },
        hotels: { type: "number" },
        food: { type: "number" },
        intercity_transport: { type: "number" },
        local_transport: { type: "number" },
        sightseeing: { type: "number" },
        visa_and_fees: { type: "number" },
        insurance_and_miscellaneous: { type: "number" },
        shopping_and_emergency: { type: "number" },
        total: { type: "number" },
        remaining_budget: { type: "number" },
      },
      required: [
        "flights",
        "hotels",
        "food",
        "intercity_transport",
        "local_transport",
        "sightseeing",
        "visa_and_fees",
        "insurance_and_miscellaneous",
        "shopping_and_emergency",
        "total",
        "remaining_budget",
      ],
    },

    preferences: {
      type: "object",
      additionalProperties: false,
      properties: {
        hotel_type: { type: "string" },
        travel_style: { type: "string" },
        interests: { type: "string" },
        special_requirements: { type: "string" },
        budget_limit: { type: "number" },
        budget_for_two: { type: "boolean" },
      },
      required: [
        "hotel_type",
        "travel_style",
        "interests",
        "special_requirements",
        "budget_limit",
        "budget_for_two",
      ],
    },

    booking_status: {
      type: "object",
      additionalProperties: false,
      properties: {
        flights: { type: "string" },
        hotels: { type: "string" },
        visa: { type: "string" },
        transport: { type: "string" },
        activities: { type: "string" },
      },
      required: ["flights", "hotels", "visa", "transport", "activities"],
    },

    travel_tips: {
      type: "array",
      items: { type: "string" },
    },

    assumptions: {
      type: "array",
      items: { type: "string" },
    },
  },

  required: [
    "trip",
    "route",
    "famous_spots",
    "flights",
    "hotels",
    "itinerary",
    "transport",
    "budget_breakdown",
    "preferences",
    "booking_status",
    "travel_tips",
    "assumptions",
  ],
};
