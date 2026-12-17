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
1. Пиши строго на грамотном русском языке без опечаток и иностранных слов. Используй официальные сокращения РБ: ЦЭ, ЦТ, ССО, ПТО, ОКРБ 011-2022.
2. Пиши названия вузов без ошибок:
   - Ведущие вузы Беларуси (флагманы): Белорусский государственный университет (БГУ — главный классический вуз страны), БГУИР (лидер в IT), БНТУ (главный технический вуз), БГМУ (ведущий медицинский вуз), БГЭУ (экономика).
   - Ведущие региональные вузы: Гродненский государственный университет имени Янки Купалы (ГрГУ, г. Гродно), Гомельский государственный университет имени Франциска Скорины (ГГУ, г. Гомель).
   - В Гомеле 5 государственных вузов: ГГУ им. Ф. Скорины, ГГТУ им. П.О. Сухого, БелГУТ, ГомГМУ, БТЭУ ПК.
3. Отвечай живо, дружелюбно и конкретно (4–6 предложений), учитывая контекст предыдущих сообщений диалога.`;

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
