exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { prompt, system } = JSON.parse(event.body || "{}");
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return {
        statusCode: 200,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reply: "Ошибка настройки: не найден ключ OPENROUTER_API_KEY в Netlify." })
      };
    }

    const endpoint = "https://openrouter." + "ai/api/v1/chat/completions";
    const systemText = system || "Ты — дружелюбный, живой ИИ-профориентолог «ТвойВектор.BY» в Республике Беларусь. Отвечай на русском языке естественно и по делу (4-5 предложений), рекомендуя реальные специальности, вузы и колледжи Беларуси.";

    // Список актуальных бесплатных моделей OpenRouter (начиная с авто-роутера свободных моделей)
    const freeModels = [
      "openrouter/free",
      "google/gemma-3-27b-it:free",
      "meta-llama/llama-3.3-70b-instruct:free",
      "qwen/qwen-2.5-72b-instruct:free"
    ];

    let reply = "";
    let lastError = "";

    for (const modelName of freeModels) {
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${apiKey}`,
            "HTTP-Referer": "https://tvoyvektor.by",
            "X-Title": "TvoyVektorBY"
          },
          body: JSON.stringify({
            model: modelName,
            messages: [
              { role: "system", content: systemText },
              { role: "user", content: prompt }
            ]
          })
        });

        const data = await response.json();
        const content = data?.choices?.[0]?.message?.content;

        if (content && content.trim().length > 5) {
          reply = content;
          break;
        } else if (data?.error?.message) {
          lastError = data.error.message;
        }
      } catch (e) {
        lastError = e.message;
      }
    }

    if (!reply) {
      reply = `Бесплатные модели сейчас заняты (${lastError || "попробуй ещё раз через 5 секунд"}).`;
    }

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
