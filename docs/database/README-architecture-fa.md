# طرح بانک اطلاعاتی همیار سنگ — نسخه ۱ (پیشنویس برای بررسی)

- **تاریخ طراحی:** ۱۴۰۵/۰۹/۰۸
- **پشته فنی:** Supabase / PostgreSQL، Supabase Auth، Supabase Storage و پنل مدیریت اختصاصی
  **وضعیت:** پیشنویس معماری. هیچ تغییری در پروژه اصلی یا سرویس Supabase اجرا نشده است.

## ۱. تصمیم‌های اصلی

- **منبع معتبر داده:** PostgreSQL؛ اطلاعات فنی از HTML استخراج نمی‌شود.
- **محتوای توصیفی:** مقاله‌ها در `knowledge_articles` جدا از داده فنی ذخیره می‌شوند، ولی با `family_id` یا `stone_id` مرتبط‌اند.
- **سه سطح:** خانواده (`stone_families`) ← نام تجاری/سنگ مشخص (`stones`) ← گونه قابل قیمت‌گذاری (`stone_variants`).
- **قیمت:** برای گونه ثبت می‌شود، نه برای کل خانواده؛ هر قیمت یک رکورد تاریخ‌دار در `stone_price_entries` دارد. قیمت آزمایشی ساخته نمی‌شود.
- **امنیت:** تنها داده‌های تأیید و منتشرشده عمومی‌اند؛ اطلاعات مشتری، پیش‌نویس‌ها و اطلاعات مدیریتی خصوصی‌اند.
- **سئو:** هنگام انتشار، محتوای مقاله در سمت سرور یا در فرایند ساخت به HTML قابل‌خزش تبدیل می‌شود. در سایت استاتیک، انتشار/تغییر مقاله باید یک بازسازی امن سایت را فعال کند.
- **کیفیت داده:** اندازه‌گیری‌ها، معیارهای درجه‌بندی، تناسب کاربرد و سازگاری اقلیمی باید وضعیت تأیید، تاریخ و منبع داشته باشند.
- **نکته:** ساختار فعلی React/Vite حذف نمی‌شود؛ تصمیم برای بازسازی صفحات عمومی جداگانه اتخاذ می‌شود.

## ۲. نقشه روابط (خلاصه)

```mermaid
erDiagram
    stone_families ||--o{ stones : contains
    stone_families ||--o{ knowledge_articles : explains
    stones ||--o{ stone_variants : has
    stones ||--o{ stone_quarries : originates
    quarries ||--o{ stone_quarries : provides
    stones ||--o{ stone_measurements : tested
    stone_variants ||--o{ stone_price_entries : priced
    stones ||--o{ stone_application_assessments : assessed
    application_categories ||--o{ stone_application_assessments : used_for
    stones ||--o{ stone_climate_assessments : assessed
    climate_zones ||--o{ stone_climate_assessments : assessed_in
    stone_families ||--o{ grading_guidelines : graded_by
    knowledge_articles ||--o{ article_source_links : cites
    data_sources ||--o{ article_source_links : referenced_by
    media_assets ||--o{ media_placements : appears_in
    project_requests ||--o{ recommendations : receives
    project_requests ||--o| request_contacts : has_private_contact
    recommendations ||--o{ recommendation_items : contains
    stones ||--o{ recommendation_items : suggested
    admin_users ||--o{ audit_events : acts
```

## ۳. فرهنگ داده: جدول‌ها و ستون‌های مهم

فایل `001_initial_schema.sql` شامل **همه ستون‌ها، نوع دقیق PostgreSQL، کلیدهای اصلی/خارجی، محدودیت‌ها و ایندکس‌ها** است. فهرست زیر نقش و ستون‌های اصلی هر جدول را توضیح می‌دهد.

| گروه                   | جدول                            | کلیدها و ستون‌های مهم با نوع                                                                                                                                                                                                    |
| ---------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| کاربران                | `admin_users`                   | `user_id uuid PK → auth.users(id)`؛ `display_name text`؛ `role text`؛ `is_active boolean`                                                                                                                                       |
| خانواده‌ها             | `stone_families`                | `id uuid PK`؛ `slug text UNIQUE`؛ `name_fa text`؛ `summary text`؛ `status text`                                                                                                                                                 |
| معادن                  | `quarries`                      | `id uuid PK`؛ `name_fa text`؛ `province text`؛ `county text`؛ مختصات `numeric` اختیاری                                                                                                                                          |
| سنگ مشخص               | `stones`                        | `id uuid PK`؛ `family_id uuid FK`؛ `slug text UNIQUE`؛ `commercial_name_fa text`؛ مشخصات ظاهری `text`                                                                                                                           |
| ارتباط معادن           | `stone_quarries`                | `stone_id uuid FK` + `quarry_id uuid FK`؛ کلید ترکیبی                                                                                                                                                                           |
| سورت و فرآوری          | `stone_variants`                | `id uuid PK`؛ `stone_id uuid FK`؛ `quality_tier text`؛ `quality_grade smallint`؛ `cut_type text`؛ `finish_type text`؛ `thickness_mm numeric`؛ `resin_type text`؛ `mesh_backing boolean`                                         |
| منابع                  | `data_sources`                  | `id uuid PK`؛ `source_kind text`؛ `title text`؛ `source_url text`؛ `observed_at timestamptz`                                                                                                                                    |
| داده آزمایشگاهی        | `stone_measurements`            | `id uuid PK`؛ `stone_id uuid FK`؛ `variant_id uuid FK nullable`؛ `water_absorption_pct numeric`؛ `compressive_strength_mpa numeric`؛ `source_id uuid FK`؛ `verification_status text`                                            |
| کاربردهای سلسله‌مراتبی | `application_categories`        | `id uuid PK`؛ `parent_id uuid FK nullable`؛ `code text UNIQUE`؛ `label_fa text`                                                                                                                                                 |
| انواع پروژه            | `project_types`                 | `code text PK`؛ `label_fa text`؛ `is_active boolean`                                                                                                                                                                            |
| اقلیم                  | `climate_zones`                 | `code text PK`؛ `label_fa text`                                                                                                                                                                                                 |
| تناسب کاربرد           | `stone_application_assessments` | `stone_id uuid FK`؛ `application_id uuid FK`؛ `suitability text`؛ `review_status text`؛ منبع و نظر کارشناس                                                                                                                      |
| تناسب اقلیم            | `stone_climate_assessments`     | `stone_id uuid FK`؛ `climate_code text FK`؛ `suitability text`؛ `review_status text`                                                                                                                                            |
| معیار درجه‌بندی        | `grading_guidelines`            | `family_id uuid FK`؛ `quality_tier text`؛ `quality_grade smallint`؛ `version integer`؛ `criteria_markdown text`؛ `status text`                                                                                                  |
| قیمت‌ها و تاریخچه      | `stone_price_entries`           | `variant_id uuid FK`؛ `min_toman bigint`؛ `max_toman bigint`؛ `basis text`؛ `observed_on date`؛ `valid_until date`؛ `status text`                                                                                               |
| مقالات دانشنامه        | `knowledge_articles`            | `family_id uuid FK` **یا** `stone_id uuid FK`؛ `slug text UNIQUE`؛ `title_fa text`؛ `body_markdown text`؛ `seo_title text`؛ `status text`؛ `published_at timestamptz`                                                           |
| ارجاعات مقاله          | `article_source_links`          | `article_id uuid FK` + `source_id uuid FK`؛ `section_anchor text`                                                                                                                                                               |
| تصاویر                 | `media_assets`                  | `id uuid PK`؛ `storage_path text UNIQUE`؛ `alt_text_fa text`؛ `caption_fa text`؛ `usage_rights text`                                                                                                                            |
| جایگاه تصویر           | `media_placements`              | `media_id uuid FK`؛ دقیقاً یکی از `family_id/stone_id/variant_id/article_id uuid FK`؛ `position integer`                                                                                                                        |
| قواعد کارشناسی         | `expert_rules`                  | `rule_code text` + `version integer`؛ `conditions jsonb`؛ `outcome jsonb`؛ `status text`؛ `reviewed_by uuid FK`                                                                                                                 |
| درخواست مشتری          | `project_requests`              | `province text`؛ `city text`؛ `climate_code text FK`؛ `project_type_code text FK`؛ `application_section_id uuid FK`؛ `application_detail_id uuid FK`؛ `budget_min_toman bigint`؛ `budget_max_toman bigint`؛ `budget_basis text` |
| اطلاعات تماس خصوصی     | `request_contacts`              | `request_id uuid PK/FK`؛ `contact_name text`؛ `phone_e164 text`؛ `consent_recorded_at timestamptz`                                                                                                                              |
| نتایج کارشناسی         | `recommendations`               | `project_request_id uuid FK`؛ `status text`؛ `expert_summary text`؛ `engine_version text`                                                                                                                                       |
| گزینه‌های پیشنهادی     | `recommendation_items`          | `recommendation_id uuid FK`؛ `stone_id uuid FK`؛ `variant_id uuid FK nullable`؛ `rank integer`؛ `score numeric nullable`؛ `reasons text[]`؛ `warnings text[]`                                                                   |
| ردپای تغییر            | `audit_events`                  | `actor_id uuid FK`؛ `entity_table text`؛ `entity_id uuid`؛ `operation text`؛ `changed_fields jsonb`؛ `recorded_at timestamptz`                                                                                                  |

## ۴. نمونه تفکیک اطلاعات تراورتن

- `stone_families`: خانواده «تراورتن»؛ معرفی کوتاه برای کارت صفحه اصلی.
- `knowledge_articles`: مقاله «تراورتن چیست؟» با معرفی، معادن، فرآوری، انواع پرداخت و نکات کارشناسی، به خانواده تراورتن مرتبط می‌شود.
- `stones`: تراورتن عباس‌آباد، حاجی‌آباد و غیره، **پس از تأیید نام‌های ثبت‌شده**.
- `stone_variants`: شکل برش، ضخامت و درجه کیفی **در صورت مشخص و تأییدشده بودن**.
- `stone_measurements`: نتایج آزمایش واقعی به همراه منبع، تاریخ و وضعیت بررسی. مقدار نامعلوم باید `NULL` باشد.
- `stone_price_entries`: بازه قیمت مشخص، تاریخ ثبت، مبنا و شرایط پرداخت؛ بدون داده واقعی قیمت ثبت نمی‌شود.
- `stone_application_assessments` و `stone_climate_assessments`: نظر تأییدشده درباره مناسب بودن استفاده برای یک کاربرد یا اقلیم.
- `article_source_links`: اتصال مقاله به اطلاعات کارشناس و اسناد علمی مرتبط.

## ۵. هماهنگی با فرم فعلی راهنمای انتخاب

فرم اصلاح‌شده دارای `application` (بخش کلی) و `applicationDetail` (زیرگزینه) است. قبل از ذخیره در بانک:

| ورودی فرم                                    | ستون دیتابیس                           | روش تبدیل                                          |
| -------------------------------------------- | -------------------------------------- | -------------------------------------------------- |
| استان و شهر                                  | `province`, `city`                     | متن پس از اعتبارسنجی                               |
| اقلیم                                        | `climate_code`                         | تبدیل برچسب فارسی به کد ثابت؛ نه ذخیره چند شکل متن |
| نوع پروژه                                    | `project_type_code`                    | تبدیل عنوان نمایشی به کد ثابت                      |
| نمای خارجی / داخلی / محوطه‌سازی              | `application_section_id`               | شناسه ریشه در `application_categories`             |
| کف / دیوار / پله (و سایر گزینه‌های تأییدشده) | `application_detail_id`                | شناسه فرزند همان ریشه؛ ممکن است موقتاً خالی باشد   |
| مبنای بودجه                                  | `budget_basis`                         | `per_square_meter` یا `whole_project`              |
| حداقل / حداکثر بودجه                         | `budget_min_toman`, `budget_max_toman` | عدد صحیح تومان (`bigint`)                          |

**ضروری:** یک سرویس سروری باید بررسی کند که زیرگزینه واقعاً فرزند گزینه اصلی است. این اعتبارسنجی در نسخه اولیه SQL هنوز به‌صورت trigger اضافه نشده و پیش از اتصال عملیاتی فرم لازم است.

## ۶. پنل مدیریت و گردش تأیید

**نقش‌ها:** `owner` (مدیر)، `stone_expert` (کارشناس سنگ)، `content_editor` (مسئول محتوا).

**مقاله:** پیش‌نویس → بازبینی → انتشار. مقاله منتشرشده در وب‌سایت قابل نمایش و ایندکس است.

**داده فنی و قواعد:** ثبت اولیه → منبع‌دهی → تأیید کارشناس → استفاده در موتور پیشنهاد. داده نامطمئن یا بدون منبع نباید مبنای تصمیم قطعی قرار گیرد.

**قیمت:** ثبت بازه به‌همراه تاریخ و منبع → تأیید → انتشار. ثبت جدید به‌جای بازنویسی قیمت تاریخی.

**عکس:** بارگذاری با نام مناسب، متن جایگزین (alt)، اعتبار منبع و مجوز استفاده؛ تصویر روی Supabase Storage ذخیره می‌شود، مسیر و اطلاعات توصیفی در بانک است.

**ثبت تغییر:** برای قیمت، داده فنی، قواعد و مقالات، باید رویدادهای تغییر به‌صورت **سمت سرور/توسط triggerهای محافظت‌شده** در `audit_events` ثبت شوند. جدول فعلاً فقط تعریف شده است.

## ۷. حداقل قواعد امنیتی قبل از اتصال پنل

1. همه جدول‌های `public` در SQL اولیه **RLS فعال و بدون policy** دارند (دسترسی مستقیم API به‌صورت پیش‌فرض مسدود است). برای قابل‌استفاده شدن پنل، migration جداگانه‌ای برای سیاست‌های آزموده‌شده لازم است.
2. خواندن عمومی صرفاً برای رکوردهای **منتشرشده و امن برای انتشار** مجاز شود. اطلاعات تماس، درخواست‌ها، کارکنان، منابع محرمانه و پیش‌نویس‌ها عمومی نیستند.
3. مجوزهای مدیر باید در سرور و RLS بررسی شوند؛ نقش مدیریتی را هرگز از `user_metadata` قابل‌ویرایش توسط کاربر استنتاج نکنیم.
4. **Supabase secret/service-role key هرگز داخل React، فایل HTML، کد مرورگر یا مخزن عمومی قرار نگیرد.**
5. ثبت فرم بدون ورود مشتری فقط از طریق endpoint کنترل‌شده با اعتبارسنجی، محدودسازی درخواست و حفاظت ضداسپم انجام شود.
6. تصاویر قابل نمایش عمومی و فایل‌های خصوصی را در bucketهای جدا نگه داریم؛ نوشتن در Storage نیازمند سیاست امنیتی است.
7. برای رندر Markdown به HTML، خروجی باید sanitize شود تا محتوای واردشده از پنل به XSS منجر نشود.

## ۸. سئو و جریان انتشار

```text
کارشناس → پنل مدیریت → API امن → PostgreSQL
                                  ├── اطلاعات فنی → راهنمای انتخاب سنگ
                                  ├── بازه قیمت تأییدشده → صفحات قیمت
                                  └── مقاله منتشرشده → ساخت HTML سمت سرور/Build
                                                            ↓
                                                      Vercel / Google
```

اگر صفحه عمومی را استاتیک نگه داریم، به‌روزرسانی مقاله یا اطلاعات نمایش‌داده‌شده پس از تأیید باید Build جدید ایجاد کند. قیمت‌های بسیار پرتغییر را می‌توان از یک endpoint عمومیِ فقط‌خواندنیِ محدودشده به داده‌های تأییدشده دریافت کرد؛ اما محتوای اصلی سئویی باید در HTML اولیه حاضر باشد.

## ۹. مراحل بعدی پیشنهادی

1. **بررسی و تأیید این مدل** با توجه به نیازهای کارشناس و فرم موجود.
2. ایجاد پروژه Supabase **آزمایشی**، بدون اتصال به سایت اصلی.
3. اجرای migration در محیط تست و تکمیل seed برای پنج خانواده، اقلیم‌ها، نوع پروژه و دسته‌بندی‌های قطعی (بدون قیمت یا مشخصات تخمینی).
4. ایجاد policyهای RLS، تست مجوزهای مدیر/کارشناس/محتوا و تست عدم دسترسی عمومی به داده‌های خصوصی.
5. راه‌اندازی اسکلت پنل مدیریت (ورود + مدیریت خانواده سنگ + مقاله‌ها)، بعد مدیریت گونه‌ها و قیمت.
6. درج مقاله تراورتن از متن کارشناس به‌صورت پیش‌نویس و ثبت منابع؛ تأیید، سپس تولید صفحه عمومی در مسیر مستقل.
7. در فاز بعد: درخواست‌های کارشناسی، موتور قوانین و دستیار مبتنی بر داده‌های تأییدشده.

## ۱۰. موارد عمداً باز برای تأیید

- معنی دقیق رتبه‌های «سوپر، ممتاز، ضعیف» و درجات ۱ تا ۳، بر اساس معیار قابل اندازه‌گیری و قابل بازبینی.
- دسته‌بندی جزئیات نمای خارجی و محوطه‌سازی؛ فهرست قطعی زیرگزینه‌ها باید توسط کارشناس تأیید شود.
- واحد و روش محاسبه قیمت هر گونه (مترمربع، قطعه، محموله)، شرایط پرداخت و زمان اعتبار.
- نحوه احراز هویت و تأیید نقش‌های اعضای پنل، و اینکه چه کسی مجاز به انتشار قیمت‌ها و مقاله‌هاست.
- دوره اعتبار داده‌های قیمت و معیار «قابل توصیه بودن» یک سنگ در اقلیم و کاربرد مشخص.

**حفاظت از پروژه:** این پوشه فقط خروجی طراحی است؛ فایل‌های فعلی `index.html`، `src/` و `package.json` را تغییر ندهید.
