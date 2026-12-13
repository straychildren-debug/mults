# Данияр и Элина

Текущий проект — **«Два капитана»**. Готов минутный аниматик с оригинальной звуковой дорожкой. Покадровые фазы есть в отдельных планах. Следующий этап — проба полноценной анимации первого спора за дуршлаг, кадры 0–45. Сначала сверить результат с автором.

[Скачать аниматик, 60 с](https://github.com/straychildren-debug/mults/raw/refs/heads/main/preview/Kapitany-v3.mp4) · [Хомячок, 6 с](https://github.com/straychildren-debug/mults/raw/refs/heads/main/preview/Nosik-v3.mp4) · [Художественная основа](dva-kapitana/Dva-kapitana-Art.pdf) · [Памятка для продолжения](AGENTS.md)

![Семья и Розовый Носик](dva-kapitana/Art/04-Family.png)

## Начало работы на другом компьютере

```sh
git clone https://github.com/straychildren-debug/mults.git
cd mults
python restore_media.py
cd dva-kapitana/Edit
npm install
npm run fill
cd ../..
python dva-kapitana/Edit/rebuild.py
```

Команда `python restore_media.py` собирает три файла из каталога `media-parts`, проверяет SHA-256 и сохраняет их в исходные папки. Нужен только Python. Если файл уже существует и отличается, скрипт остановится и сохранит вашу версию.

- `dva-kapitana/Dva-kapitana-Animatic.mp4` — контрольный аниматик 1280 × 720.
- `dva-kapitana/Dva-kapitana-Storyboard.pdf` — 17 страниц раскадровки. Планы 23 и 24 находятся на странице 6.
- `dva-kapitana/Reference/Dva_kapitana.mp4` — оригинальный 3D-фильм.

Для первой сборки нужны Node.js 20+ с npm, Python 3.10+ и FFmpeg с libx264 в PATH. На Windows вместо `python` можно использовать `py -3`, на Linux и macOS — `python3`. Для просмотра материалов достаточно открыть MP4 и PDF. Все медиа лежат в Git обычными файлами. Git LFS не требуется.

Сборка создаёт `dva-kapitana/Rebuild.mp4` и при повторном запуске заменяет его. Контрольная версия сохранена отдельно. Для сверки ожидаются 1280 × 720, 12 кадров/с, ровно 720 кадров и звук AAC продолжительностью 60 секунд.

## «Два капитана»

| Задача | Материалы |
| --- | --- |
| Посмотреть исходный сюжет и постановку | `dva-kapitana/Reference/Dva_kapitana.mp4` после восстановления |
| Проверить лица, костюмы, артикуляцию и декорации | [14 художественных листов](dva-kapitana/Art), [интерьеры](dva-kapitana/Locations), [описание](dva-kapitana/START.txt) |
| Найти план по времени | [Монтажная таблица](dva-kapitana/Edit/Timeline.csv), [фазы](dva-kapitana/Edit/Phases.csv) |
| Отредактировать план | [Рисунки](dva-kapitana/Edit/frames), [фазы движения](dva-kapitana/Edit/motion), [начало каждого плана](dva-kapitana/Edit/cuts.txt) |
| Проверить синхронизацию | [Оригинальная дорожка](dva-kapitana/Edit/Original.m4a) |

Отсчёт кадров начинается с нуля. Время 00:03+10 означает 3 секунды и 10 кадров. В `cuts.txt` каждая строка задаёт первый кадр, имя PNG без расширения, процент масштабирования, действие и звуковой ориентир. Конец плана равен началу следующего. Для планов 6, 35, 59, 60 порядок рисунков и паузы задаёт словарь `seq` в [rebuild.py](dva-kapitana/Edit/rebuild.py). При изменении длительности такого плана подгоните число фаз.

### Движение и раскадровка

Чтобы перерисовать траекторию дуршлага, подмигивание и очки, правьте [animate.js](dva-kapitana/Edit/v2/animate.js). Фоны и исходные рисунки лежат в `v2` и `prev`. Для повторного рендера фаз нужен Node.js 20+ с npm.

```sh
cd dva-kapitana/Edit
npm install
npm run motion
python rebuild.py
```

Команда `npm run motion` заменяет PNG в `motion`. Чтобы обновить только финал, используйте `npm run finale` вместо неё. Ручные изменения рисунков заранее сохраните в Git. Команда `npm run fill` рисует только отсутствующие PNG. При первом запуске она создаст кадры 705, 706 и 711 из кода финальной сцены и сохранит ручные правки в остальных кадрах. Для последующих сборок из готовых PNG достаточно Python и FFmpeg.

После первой сборки можно выпустить контрольные PDF и CSV после правок, выполните из корня проекта следующие команды.

```sh
python -m pip install reportlab pillow
python dva-kapitana/Edit/storyboard.py
```

Результат появится в `dva-kapitana/Proofs`. Используется системный DejaVu Sans или Arial. Если их нет, поместите DejaVuSans.ttf и DejaVuSans-Bold.ttf в `dva-kapitana/Edit/fonts`. При изменении порядка планов проверьте также названия разделов и две страницы с дополнительными фазами в скрипте.

## «Фотография»

[Фильм](photo/Heroes/Photo.mp4) · [Карты и образцы голосов](photo/Heroes) · [Описание восьми сцен](photo/Studio/README.txt)

Чтобы посмотреть локальную галерею, откройте `photo/Heroes/index.html`. Для сборки нужны Node.js 20+, npm и FFmpeg с libx264. Запустите из корня проекта.

```sh
cd photo/Studio
npm install
npm run render
```

Результат — `Photo-rebuilt.mp4`, 1440 × 1080, 12 кадров/с, 280 кадров. В папке `sound` есть готовый микс, голоса и музыка с эффектами. Для рендера обоих проектов не требуются облачные сервисы или скачивание голосовых моделей.
