# Pixlr Desktop App

Pixlr.com Desktop app light weight uses your gpu max power and support Arabic language
(A lightweight, hardware-accelerated Windows desktop client for **Pixlr** built with Rust and Tauri v2 (based on [Pake](<[https://github.com](https://github.com/tw93/pake)>)).)

<div dir="rtl">

## نظرة عامة (بالعربية)

تطبيق سطح مكتب خفيف وسريع لنظام ويندوز مخصص لمنصة **Pixlr**، مبني بلغة Rust وإطار عمل Tauri v2.

### أبرز المميزات

- **أقصى أداء لكرت الشاشة (GPU):** يضبط تفضيلات الرسوميات في ويندوز تلقائياً (`GpuPreference=2`) لتشغيل التطبيق على كرت الشاشة المنفصل (NVIDIA / AMD) بأعلى أداء وبدون تقطيع.
- **دعم فتح ملفات `.pxz` مباشرة:** النقر المزدوج على أي ملف مشروع بصيغة `.pxz` في متصفح الملفات يفتح التطبيق ويحمّل المشروع مباشرة داخل المحرر.
- **مجلد تنزيلات مخصص:** يحفظ جميع الصور والمشاريع المُصدّرة تلقائياً داخل مجلد `%USERPROFILE%\Downloads\Pixlr`.
- **دعم كامل للغة العربية:** ترجمة شاملة لواجهة `Pixlr Express` و `Pixlr Editor` و `Photo Collage Maker` يمكنك تفعيلها بنقرة واحدة من قائمة الحساب أو من **الإعدادات ← اللغة (Settings → Language)** مع الحفاظ على دقة اتجاه أدوات الرسم ومنزلقات التعديل.
- **واجهة نظيفة بدون تشتيت:** إزالة الإعلانات والعروض الترويجية والأدوات غير الضرورية، مع تفعيل **وضع الأداء العالي** و**الحفظ التقليدي** و**إخفاء موجه الذكاء الاصطناعي** افتراضياً.
- **قائمة كليك يمين أصلية لويندوز 11:** قائمة سياق مخصصة بأيقونات `Segoe Fluent Icons` (**رجوع**، **تقدم**، **تحديث**، و**مسح بيانات التطبيق**).

</div>

---

## Key Features

- **Maximum GPU Performance:** Automatically configures Windows DirectX GPU preferences (`GpuPreference=2`) and exports `NvOptimusEnablement` / `AmdPowerXpressRequestHighPerformance` symbols so Pixlr runs on your dedicated NVIDIA/AMD GPU instead of lagging on integrated graphics.
- **Native `.pxz` File Association:** Double-clicking any `.pxz` project file in Windows Explorer launches the app (or focuses your open window) and loads the project directly into Pixlr.
- **Dedicated Export Folder:** Automatically saves all exported images and projects to `%USERPROFILE%\Downloads\Pixlr`.
- **Full Arabic (`العربية`) Localization:** Built-in Arabic translation across `Pixlr Express`, `Pixlr Editor`, and `Photo Collage Maker` accessible directly from the profile dropdown or **Settings → Language**, while preserving accurate LTR canvas and slider controls.
- **Distraction-Free Workspace:** Strips out promotional banners, pricing upsells, social feeds, and unused AI generator clutter, while pre-enabling **Performance Mode**, **Legacy Save**, and **Hide AI Prompt**.
- **Native Windows 11 Context Menu:** Custom right-click menu with native `Segoe Fluent Icons` (**Back**, **Forward**, **Refresh**, and **Clear app**).
- **Smooth Tool Switching:** Instant page transitions between **Pixlr Express**, **Pixlr Editor**, and **Photo Collage Maker** with matching tool icon overlays.

## Installation / التثبيت

1. Go to the [**Releases**](<[https://github.com](https://github.com/Alfarook-2002/Pixlr-Desktop-app/releases/tag/v1)>) page.
2. Download and run `Pixlr_1.0.0_x64-setup.exe`.
3. Launch **Pixlr** from your Start Menu or double-click any `.pxz` file.

## Building from Source

### Prerequisites

- [Node.js](https://nodejs.org) (v18+)
- [Rust](https://rust-lang.org) (latest stable)
- Microsoft Visual Studio C++ Build Tools & WebView2 Runtime

### Build Steps

```bash
git clone https://github.com
cd Pixlr-Desktop-app
npm install
npm run tauri build
```

The compiled installer will be generated at:
`src-tauri/target/release/bundle/nsis/Pixlr_1.0.0_x64-setup.exe`

## License

This project is licensed under the **GPL-3.0 License** — see the [LICENSE](LICENSE) file for details.
