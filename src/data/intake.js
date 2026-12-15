export const services = {
  choice: "انتخاب سنگ",
  price: "بررسی پیش‌فاکتور",
  visit: "بازرسی پیش از بارگیری",
};
export const payments = ["نقدی", "اقساطی", "مقایسه هر دو", "هنوز مشخص نیست"];
export const digits = (value) =>
  value.replace(/[۰-۹٠-٩]/g, (c) => String(c.charCodeAt(0) % 16));
export const mobile = (value) => digits(value).replace(/[\s-]/g, "");
export function validRequest(data) {
  const bounded = (v, min, max) =>
    typeof v === "string" && v.trim().length >= min && v.length <= max;
  return (
    data?.consent === true &&
    typeof data.service === "string" &&
    Object.hasOwn(services, data.service) &&
    payments.includes(data.payment) &&
    bounded(data.city, 2, 80) &&
    bounded(data.notes, 0, 1200) &&
    bounded(data.phone, 11, 20) &&
    /^09\d{9}$/.test(mobile(data.phone)) &&
    bounded(data.area, 0, 10) &&
    (!data.area ||
      (/^\d{1,7}(\.\d{1,2})?$/.test(digits(data.area)) &&
        Number(digits(data.area)) > 0))
  );
}
