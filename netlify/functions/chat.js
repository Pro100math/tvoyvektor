exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { prompt, system, history } = JSON.parse(event.body || "{}");
    const apiKey = process.env.OPENROUTER_API_KEY;

    if (!apiKey) {
      return {
        statusCode: 200,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reply: "Ошибка настройки: не найден ключ OPENROUTER_API_KEY в Netlify." })
      };
    }

    const endpoint = "https://openrouter." + "ai/api/v1/chat/completions";
    const systemText = system || `Ты — эксперт-профориентолог «ТвойВектор.BY» в Республике Беларусь.
Строгие правила:
1. Пиши ТОЛЬКО на грамотном русском языке без иностранных слов и опечаток. Используй только реальные термины РБ: ЦЭ (централизованный экзамен), ЦТ (централизованное тестирование), ССО, ПТО, ОКРБ 011-2022.
2. Не путай аббревиатуры вузов Беларуси:
   - ГГУ им. Франциска Скорины — это Гомель (не Гродно!).
   - ГрГУ им. Янки Купалы — это Гродно.
   - В Гомеле 5 государственных вузов: ГГУ им. Ф. Скорины, ГГТУ им. П.О. Сухого, БелГУТ, ГомГМУ, БТЭУ ПК (плюс филиал УГЗ МЧС).
   - В Минске: БГУ, БГУИР, БНТУ, БГМУ, БГЭУ, БГПУ им. М. Танка, БГТУ, МГЛУ и др.
3. Отвечай живо, дружелюбно и конкретно (4–6 предложений), опираясь на контекст предыдущих сообщений диалога.`;

    const messagesPayload = [{ role: "system", content: systemText }];
    if (Array.isArray(history) && history.length > 0) {
      messagesPayload.push(...history.slice(-6));
    }
    messagesPayload.push({ role: "user", content: prompt });

    const freeModels = [
      "google/gemma-3-27b-it:free",
      "meta-llama/llama-3.3-70b-instruct:free",
      "openrouter/free"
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
            messages: messagesPayload,
            temperature: 0.4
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
