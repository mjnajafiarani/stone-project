اصلاح اسلایدر ویترین قیمت سنگ‌ها

فایل داخل بسته:
src/components/StonePrices.jsx

تغییرات:
- محاسبه موقعیت اسکرول RTL به شکل سازگار با مرورگرهای مختلف
- حرکت مرحله‌ای بر اساس تعداد کارت‌های قابل مشاهده
- نمایش نشانگرهای صفحه متناسب با موبایل، تبلت و دسکتاپ
- اصلاح تشخیص صفحه فعال هنگام سوایپ دستی
- جلوگیری از پرش اشتباه بین ابتدا و انتهای اسلایدر
- حفظ فلش‌ها فقط در دسکتاپ و حفظ سوایپ لمسی در موبایل

روش نصب:
1) فایل ZIP را دانلود کنید.
2) در PowerShell و مسیر ریشه پروژه hamyar-sang اجرا کنید:

Expand-Archive `
  -LiteralPath "$env:USERPROFILE\Downloads\hamyar-sang-carousel-navigation-hotfix.zip" `
  -DestinationPath . `
  -Force

3) سپس اجرا کنید:

npm.cmd run build

نکته:
این بسته فقط StonePrices.jsx را تغییر می‌دهد.
تا پایان تست، commit یا push نکنید.
