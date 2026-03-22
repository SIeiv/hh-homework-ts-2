//import DomShot from "./DomShot" — без ошибок
// DomShot.capture(el) — возвращает Promise<string>
// DomShot.capture(el, { scale: "two" }) — ошибка компиляции
// DomShot.capture(el, { format: "bmp" }) — ошибка компиляции ("bmp" не входит в ImageFormat)
// DomShot.capture("not element") — ошибка компиляции
// DomShot.download(el, "screenshot") — возвращает Promise<void>
// DomShot.version — тип string
// Все поля DomShotOptions опциональные

import DomShot from "./DomShot.js";

console.log(DomShot.capture({} as HTMLElement));
//console.log(DomShot.capture({} as HTMLElement, {scale: "two"}));
//console.log(DomShot.capture({} as HTMLElement, {format: "bmp"}));
//console.log(DomShot.capture({}));
console.log(DomShot.download({} as HTMLElement, "screenshot"));
console.log(DomShot.version);
