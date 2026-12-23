
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/generate" && request.method === "POST") {
      const headers = {
        "Content-Type": "application/json"
      };

      try {
        const body = await request.json();

        const rating = Number(body.rating);
        const product = String(body.product || "").slice(0, 200);
        const experience = String(body.experience || "").slice(0, 200);
        const details = String(body.details || "").slice(0, 500);

        if (![1,2,3,4,5].includes(rating)) {
          return new Response(
            JSON.stringify({error:"Invalid rating"}),
            {status:400,headers}
          );
        }

        if (!product && !experience && !details) {
          return new Response(
            JSON.stringify({error:"Please provide feedback"}),
            {status:400,headers}
          );
        }

        const prompt = `
Write a short, natural first-person Google review
for Durga Electronics.

Use ONLY the customer's actual feedback.
Never invent facts or experiences.
Keep the tone consistent with the rating.
Write 1 to 3 sentences.

Rating: ${rating}/5
Product: ${product}
Experience: ${experience}
Details: ${details}

Return only the review text.
`;

        const result = await env.AI.run(
          "@cf/meta/llama-3.2-3b-instruct",
          {
            messages: [
              {
                role:"system",
                content:"Write honest reviews using only customer-provided facts."
              },
              {
                role:"user",
                content:prompt
              }
            ],
            max_tokens:160,
            temperature:0.4
          }
        );

        const review = (result.response || "").trim();

        return new Response(
          JSON.stringify({review}),
          {headers}
        );

      } catch (error) {
        return new Response(
          JSON.stringify({error:"Review generation failed. Please try again."}),
          {status:500,headers}
        );
      }
    }

    return env.ASSETS.fetch(request);
  }
};
