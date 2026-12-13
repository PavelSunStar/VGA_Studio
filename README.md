# VGA Studio — V3.26.0

**Графическая и звуковая мастерская для создания ресурсов 2D-игр на ESP32 и других микроконтроллерах.**

[Запустить VGA Studio в браузере](https://pavelsunstar.github.io/VGA_Studio/) · [Руководство на русском](docs/USER_GUIDE_RU.md) · [English reference](README.en.md) · [История версий](CHANGELOG.md)

VGA Studio объединяет конвертер изображений, редакторы спрайтов, палитр, анимаций, карт, сцен, звука и игровых правил. Результат можно экспортировать в C/C++, бинарные пакеты и другие форматы для подключения к своему проекту. Основная целевая платформа — ESP32-S3 с библиотекой [VGA_esp32](https://github.com/PavelSunStar/VGA_esp32).

Программа работает в браузере без установки. Редактирование происходит локально; исходные изображения, музыка и ROM не отправляются на сервер. VGA Studio не заменяет драйвер VGA, среду Arduino или полноценный игровой движок.

## Быстрый старт

1. Откройте [программу](https://pavelsunstar.github.io/VGA_Studio/VGA_Studio.html).
2. Выберите **RU** в верхней панели. Для работы без интернета скачайте [VGA_Studio.html](https://raw.githubusercontent.com/PavelSunStar/VGA_Studio/main/VGA_Studio.html) и откройте сохранённый файл в современном браузере (рекомендуется Chromium).
3. Откройте изображение или создайте пустой холст. Выберите размеры, RGB332, RGB565 или Indexed8.
4. Нарежьте спрайты, при необходимости отредактируйте пиксели, создайте анимацию и карту.
5. Сохраните редактируемый проект (**Ctrl+S**, `.vgaproject`). Автокопия в браузере не заменяет файл.
6. Для одного ресурса используйте **Экспорт**; для игры — **Build Studio → Анализ → Export ZIP** или **Arduino IDE ZIP**.

Подробнее с примерами: [Руководство пользователя](docs/USER_GUIDE_RU.md).

## Что уже умеет программа

| Раздел | Возможности |
|---|---|
| Конвертер | RGB332, RGB565, Indexed8, изменение размеров, кадрирование, прозрачность, дизеринг, экспорт .h/.bin/PNG |
| Asset Manager | Каталог ресурсов, поиск, папки, метки, оценки памяти |
| Pixel / Layer Studio | Рисование, выделение, симметрия, до 16 слоёв на кадр |
| Palette / Animation Pro | Палитры RGB565, циклы цвета, кадры, таймлайн, события, Onion Skin |
| Tile Map / Animated Tiles | Многослойные карты, коллизии, Auto Tile, живые тайлы, ограниченный обмен с Tiled |
| Scene Studio | Декорации, параллакс, анимация и пути движения |
| Rig / FX / Logic Studio | Кости, IK, состояния, частицы, правила событий и действий |
| Game Preview | Проверка сцены, движения, столкновений и событий в браузере |
| SFX / MIDI Studio | Синтез и импорт звуков, Piano Roll, MIDI и C/C++ экспорт |
| NES Studio / NES Capture | Импорт CHR/PPU, захват экрана, OAM, метаспрайтов и прокручиваемых карт из разрешённых ROM |
| NES Music / APU Channels | NSF/NSFe (NTSC 2A03), запись пяти каналов, микшер, WAV и PCM |
| Chiptune Tracker | Пятиголосный трекер, паттерны, инструменты, MIDI/WAV/PCM; собственный формат партитуры |
| Build Studio | Бюджеты памяти, оптимизация, VGAP 1, пакет ресурсов и исходники runtime для C/C++ |

## Готовые оригинальные демо

Демо открываются в изолированном рабочем пространстве и не перезаписывают основной проект или его автокопию.

| Графика и игра | Звук и NES |
|---|---|
| [Игра](https://pavelsunstar.github.io/VGA_Studio/VGA_Studio.html?demo=game) | [SFX](https://pavelsunstar.github.io/VGA_Studio/VGA_Studio.html?demo=audio) |
| [Боевая сцена](https://pavelsunstar.github.io/VGA_Studio/VGA_Studio.html?demo=combat) | [MIDI](https://pavelsunstar.github.io/VGA_Studio/VGA_Studio.html?demo=midi) |
| [Эффекты](https://pavelsunstar.github.io/VGA_Studio/VGA_Studio.html?demo=fx) | [NES Studio](https://pavelsunstar.github.io/VGA_Studio/VGA_Studio.html?demo=nes) |
| [Игровая логика](https://pavelsunstar.github.io/VGA_Studio/VGA_Studio.html?demo=logic) | [NES Capture / MetaSprite](https://pavelsunstar.github.io/VGA_Studio/VGA_Studio.html?demo=capture) |
| [Живые тайлы](https://pavelsunstar.github.io/VGA_Studio/VGA_Studio.html?demo=animated) | [Scroll Map Capture](https://pavelsunstar.github.io/VGA_Studio/VGA_Studio.html?demo=scroll) |
| [Scene Studio](https://pavelsunstar.github.io/VGA_Studio/VGA_Studio.html?demo=scene) | [NES Music](https://pavelsunstar.github.io/VGA_Studio/VGA_Studio.html?demo=nsf) · [APU](https://pavelsunstar.github.io/VGA_Studio/VGA_Studio.html?demo=apu) · [Tracker](https://pavelsunstar.github.io/VGA_Studio/VGA_Studio.html?demo=tracker) |

## Сохранение и форматы

- `.vgaproject` — основной редактируемый проект: графика, карты, анимации, палитры, правила, импортированные MIDI и SFX.
- `.vgaapu` — отдельная запись микшера APU с исходными PCM, пятью каналами и настройками.
- `.vgatracker` — отдельная партитура Chiptune Tracker. Сохраняйте её отдельно, до закрытия редактора.
- `.h`, `.bin`, ZIP — данные для прошивки и пакеты с runtime; это не замена исходному проекту.
- PNG, WAV, MIDI, Tiled ZIP — обмен с другими инструментами, не полная копия проекта.

## Подготовка ресурсов для ESP32

Для первого проекта рекомендуем 320×240 и 8-битный формат. Один несжатый экран RGB332 занимает 75 КиБ; RGB565 — 150 КиБ; Indexed8 — 75 КиБ плюс палитра (обычно 512 байт). Это только пиксели, без других ресурсов, буферов и системной памяти.

В Build Studio задайте реальные бюджеты Flash, RAM и PSRAM, проверьте предупреждения и экспортируйте комплект. Используйте README и заголовки из сгенерированного архива с соответствующим runtime. Проверяйте загрузку, VGA-развёртку, DMA, производительность и звук на конкретной плате.

## Состояние проекта

V3.26.0 — функционально насыщенный выпуск, подходящий для фиксации набора возможностей. На момент ревизии главной ветки 13.12.2026 прошли [26 тестовых скриптов](https://github.com/PavelSunStar/VGA_Studio/actions/runs/49118601951) (включая Chromium и проверки C/C++); [GitHub Pages](https://github.com/PavelSunStar/VGA_Studio/actions/runs/49118600586) опубликован успешно. Тесты на физической ESP32-S3 и VS1053B остаются отдельной задачей.

Рекомендуемый дальнейший режим — исправление ошибок, совместимость и документация вместо новых крупных редакторов. Это не заявление о промышленной сертификации. [Итоги ревизии, ограничения и чек-лист](docs/RELEASE_REVIEW_RU.md).

## Репозиторий

- [VGA_Studio.html](VGA_Studio.html) — самостоятельное приложение.
- [index.html](index.html) — вход на GitHub Pages.
- [locales/](locales/) и [tools/](tools/) — словарь RU/EN и инструменты разработки.
- [tests/](tests/README.md), [.github/workflows/](.github/workflows/) — регрессионные проверки и публикация.
- [CHANGELOG.md](CHANGELOG.md) — история релизов.
- [README.en.md](README.en.md) — развёрнутый справочник, прежде находившийся в README.

Лицензия VGA Studio — [MIT](LICENSE), встроенный JSNES — Apache-2.0 ([уведомления](third_party/jsnes/README.md)). Используйте оригинальные или разрешённые для обработки материалы.

Автор: [PavelSunStar](https://github.com/PavelSunStar). Ошибки и предложения: [Issues](https://github.com/PavelSunStar/VGA_Studio/issues).
