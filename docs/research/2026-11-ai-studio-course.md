# Курс «Google AI Studio: от новичка до профи» — источники и решения

Проверено по официальным страницам 30 ноября 2026 года. Адреса `ai.google.dev/gemini-api/docs/*`
теперь перенаправляют на `aistudio.google.com/docs/*`; ниже — конечные адреса.

## Что изменилось к ноябрю 2026 и вошло в курс

- **Interactions API** — рекомендуемый интерфейс для новых проектов (с июня 2026):
  `POST https://generativelanguage.googleapis.com/v1beta/interactions`, поля `model`, `input`,
  `system_instruction`, `generation_config`, `tools`, `response_format`, `store`,
  `previous_interaction_id`; `generateContent` назван legacy, но поддерживается.
  `system_instruction`, `tools` и `generation_config` передаются в каждом ходе. Batch API и явное
  кэширование в Interactions пока недоступны. Источники: interactions-overview,
  interactions-breaking-changes-may-2026.
- **Модели** (models, latest-model, changelog): `gemini-4-hydrogen` (с неё Google советует
  начинать), `gemini-4-carbon`, `gemini-4-neon`, `gemini-4-argon`; `gemini-3.8-flash` (GA 2 сентября
  2026, есть бесплатный уровень), `gemini-3.5-flash-lite`; изображения `gemini-nano-banana-2.1`
  (Nano Banana Pro — `gemini-3-pro-image`), речь `gemini-3.8-flash-tts`, живой голос
  `gemini-3.8-live`, эмбеддинги `gemini-embedding-2`. С 1 декабря 2026 `gemini-2.5-pro`
  переадресуется на `gemini-3.8-flash`.
- **Мышление** (thinking, whats-new-gemini-3.6): `generation_config.thinking_level`
  (`minimal`/`low`/`medium`/`high`, у части Gemini 4 ещё `xhigh`); у `gemini-3.8-flash` по умолчанию
  `medium`, `minimal` нет. `temperature`, `top_p`, `top_k` для моделей с июля 2026 устарели и
  игнорируются, в следующих поколениях вернут HTTP 400.
- **Структурированный вывод**: `response_format: {"type": "text", "mime_type": "application/json",
  "schema": {...}}`; JSON синтаксически верен, значения проверяет приложение; `minLength`,
  `maxLength` и ряд других слов принимаются, но не соблюдаются.
- **Функции**: `tools: [{"type": "function", "name", "description", "parameters"}]`;
  `generation_config.tool_choice`: `auto`, `any`, `none`, `validated`; шаги `function_call`
  (`id`, `name`, `arguments`) и `function_result` (`call_id`, `name`, `result`); 10–20 активных
  инструментов максимум.
- **Grounding**: `{"type": "google_search"}`, цитаты — аннотации `url_citation`; Gemini 3 и новее:
  5 000 поисковых запросов в месяц бесплатно, далее 14 $ за 1 000, 1 500 в день; на бесплатном
  уровне API недоступно. URL context: `{"type": "url_context"}`, до 20 URL по 34 МБ, только публичные.
- **Файлы**: Files API — до 2 ГБ на файл, 20 ГБ на проект, 48 часов; Files API нужен, когда запрос
  больше 100 МБ (PDF — 50 МБ); PDF до 1 000 страниц, страница у Gemini 3 и 4 ≈ 280/560/1 120
  токенов (low/medium/high, по умолчанию medium); аудио 32 токена в секунду.
- **Цены** (pricing, на 30.11.2026, за 1 млн токенов): `gemini-3.8-flash` 0,75 $ вход / 3,75 $ выход
  (с 1 января 2027 — 1,50 / 7,50), `gemini-3.5-flash-lite` 0,30 / 2,50; мысли оплачиваются как
  выход; Batch API −50 %.
- **Лимиты** (rate-limits, billing): RPM, TPM, RPD на проект, а не на ключ; RPD обнуляется в полночь
  по тихоокеанскому времени; уровни Free, Tier 1 (платёжный аккаунт, потолок 250 $/мес.), Tier 2
  (100 $ и 3 дня, 2 000 $), Tier 3 (1 000 $ и 30 дней); превышение — 429 RESOURCE_EXHAUSTED.
- **Ключи** (api-key): создаются на `aistudio.google.com/apikey`, каждый привязан к проекту Google
  Cloud; SDK читает `GEMINI_API_KEY` или `GOOGLE_API_KEY` (при обоих побеждает `GOOGLE_API_KEY`);
  с 28 мая 2026 новые ключи — auth keys, неограниченные стандартные ключи отклоняются; не хранить
  в Git и в коде клиента; при утечке — новый ключ, выкатить, отключить старый.
- **Безопасность** (safety-settings, terms): категории harassment, hate_speech, sexually_explicit,
  dangerous_content, jailbreak; пороги Off / Block few / Block some / Block most; по умолчанию Off
  с Gemini 2.5; заблокированный запрос в Interactions — HTTP 400. Бесплатный уровень: данные
  используются для улучшения продуктов, их могут читать люди — не отправлять персональные данные;
  платный — не используются. API — с 18 лет. Казахстан, Узбекистан и Кыргызстан в списке регионов.
- **Интерфейс AI Studio** (ai-studio-quickstart, aistudio-build-mode, aistudio-deploying, billing):
  Playground открывается по умолчанию; System Instructions, модель, параметры, фильтры и
  инструменты (structured output, function calling, code execution, grounding) — в панели Run
  settings; Get code; сохранение и отправка промптов. Build: веб-приложения (React + Node.js) и
  Android (Kotlin, Jetpack Compose), Antigravity Agent, режим аннотаций, App Gallery, импорт из
  GitHub, Secrets (`GEMINI_API_KEY` только на сервере), Publish → Cloud Run (`*.ai.studio`),
  Starter Tier — 2 приложения без платёжного аккаунта, синхронизация с GitHub. Dashboard: API keys,
  Projects, Usage, Billing, Spend (Monthly spend cap), Logs and datasets. 13 ноября 2026 в AI Studio
  встроены кредиты Google Cloud для подписчиков Google AI Pro и Ultra; 9 ноября — Google Maps Platform.

## Решения

- Курс отдельный от Proto AI и Engineering: страницы `/ai-studio` и `/ai-studio/$lessonId`, карточка
  в каталоге и пункт в меню. 5 модулей по 3 урока, уровни новичок → базовый → продвинутый → профи,
  последний урок — итоговый проект. Сквозной кейс тот же: агент учителя математики (43 → 26 минут,
  28 из 43 минут — поиск ошибки и причины, 12 учителей в пилоте, 20 вызовов на комплект из 10 работ,
  подписка школы 25 000 ₸).
- Практика без ключа и без сети: промпты проверяются правилами в браузере (`checkText`), код —
  в Pyodide. Ключ API курс не просит и не хранит; AI Studio — по желанию (18+).
- Факты с датой: модели и цены меняются каждые 1–2 месяца, поэтому уроки называют дату проверки и
  учат сверяться со страницами Models, Pricing и Changelog.
- Тексты курса грузятся в браузере по одному языку (`src/lib/studio-load.ts`), сервер знает только
  каркас из `src/content/ai-studio.ts` для проверки отметок прогресса.
