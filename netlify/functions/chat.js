exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { prompt, system } = JSON.parse(event.body || "{}");
    const apiKey = process.env.OPENROUTER_API_KEY;
    const endpoint = "https://openrouter." + "ai/api/v1/chat/completions";

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
        "HTTP-Referer": "https://tvoyvektor.by",
        "X-Title": "TvoyVektorBY"
      },
      body: JSON.stringify({
        model: "meta-llama/llama-3.3-70b-instruct:free",
        messages: [
          {
            role: "system",
            content: system || "Ты — дружелюбный, живой ИИ-профориентолог «ТвойВектор.BY» в Республике Беларусь. Отвечай на русском языке естественно и по делу (4-5 предложений), рекомендуя реальные специальности, вузы и колледжи Беларуси."
          },
          { role: "user", content: prompt }
        ]
      })
    });

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content || "Не удалось получить ответ от нейросети.";

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reply })
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Ошибка соединения с ИИ" })
    };
  }
};
