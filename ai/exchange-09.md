---
id: 9
date: 2026-12-06
tool: Claude Code (Claude desktop app)
model: claude-opus-5-5
stage: review
---
## Prompt summary
The student attached the task and the new Submission Guide and asked whether everything was correct. The conversation was summarized by the tool between the prompt and the reply.

## Exact prompt
````text
@"C:\Users\amina\Downloads\Lesson 14 - Software Engineering - TSIS 01 (1).pdf" @"C:\Users\amina\Downloads\TSIS #01 Submission Guide 1.pdf"
посмотри все ли правиоьно
````

## Complete response
The assistant's text messages of this turn, in order. Tool calls and their output are not included.

````text
Нет, в таком виде сдавать нельзя. Файл задания (1) совпадает со старым байт в байт, а Submission Guide меняет сам способ сдачи. По нему нужен **публичный GitHub-репозиторий + Microsoft Forms**, а не набор файлов. Проверяется только коммит, SHA которого указан в форме. Сайт и содержание отчёта годятся, но всё нужно переложить в новую структуру. До дедлайна около 12 часов.

**Что расходится с гайдом**

1. **Репозитория нет.** Проект лежит только в локальном git. Нужен публичный `tsis01-<StudentID>` из шаблона курса, весь push истории и тег `v1.0`.
2. **Структура папок.**
   - `src/` по гайду — это файлы сайта в том виде, в каком они загружены в htdocs. У нас там исходники, а готовый сайт лежит в `dist/`.
   - Документы называются иначе. Нужно `docs/01_requirements.md`…`08_checkpoints.md`, у нас `01-requirements.md` и т.п. Файлов `06_deployment`, `07_reflection` и `08_checkpoints` нет вообще.
   - Нет `LICENSES.md`, `submission.json`, `docs/requirements.csv`, `docs/tests.csv`, `docs/diagrams/*.mmd` и `docs/evidence/` (первоначальный промпт, первый результат, скриншоты).
3. **AI-обмены.** Нужны отдельные `ai/exchange-01.md`… с фиксированной шапкой и разделами (Output used, Problems found, Changes made, Verification sources). Обмена про **refactoring** нет.
4. **`submission/02_Source.txt`** — это текст со ссылками на репозиторий и платформу, а не zip. **`04_Demo.txt`** должен быть строго в формате `URL / Commit: v1.0 / Test credentials / Known limitations`.
5. **Сайт не пройдёт автопроверку:**
   - нет `data-testid="lang-kk|ru|en"` на переключателе языков;
   - нет блоков `data-section` (intro, education, subjects, activities, projects, plans, contact, privacy).

   Это легко добавить: правка генератора, тест и повторная загрузка на хостинг.
6. **Вайрфреймы.** В дизайне есть раздел про них, но гайд требует отдельные desktop и mobile в редактируемом исходнике.

**Что уже соответствует**
- Требований больше минимума: FR 10 (нужно 8), NFR 7 (нужно 6), US 8 (нужно 6), AC 13.
- 15 автотестов (нужно ≥12).
- Таблица ревью укладывается в правило ≥3 accepted, 1 corrected, 1 rejected.
- Сайт работает по HTTPS, есть viewport и title, 404, три языка, `<html lang>` переключается.
- 12 осмысленных коммитов, паролей нет.

**Что могу сделать только с вашими данными**
- группа ровно одна из вариантов `Tue, 13 - 16` / `Tue, 16 - 19` / `Thu, 14 - 17`, а также полное имя и Student ID для `submission.json`;
- создать публичный репозиторий на GitHub (`gh` не установлен, вход ваш) — либо вы создаёте его из шаблона курса и даёте мне URL;
- ручной тест хотя бы с одним другим человеком, ваши чекпоинты, ваша рефлексия 400–600 слов, реальный промпт на рефакторинг и ваши оценки обменов.

Гайд прямо говорит: если чего-то не было, так и написать. Выдумывать эти пункты я не буду.

Если перестраиваю, план такой:
1. Маркеры на сайте и тест для них.
2. Новая структура репозитория и документов, CSV-файлы, отдельные AI-обмены.
3. Пересборка PDF и презентации в `submission/`.

Пункты, которые зависят от вас, останутся явно помеченными.
````

## Output used
List of differences from the guide.

## Problems found
The draft package used an older layout; check markers, repository and several files were missing.

## Changes made
This restructuring (commit b8921a0 and later).

## Verification sources
Guide checklist; 16 of 16 tests after the change.
