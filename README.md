# RUKN Wallet × NeoCash Integration Gateway

بوابة تكامل وسيطة بين محفظة الركن ومزود NeoCash. المشروع مهيأ للبناء والاختبار، لكنه **ليس اتصالاً مالياً مباشراً مفعلاً**.

## الحالة
- Backend: Node.js + TypeScript + Express.
- واجهة عربية RTL للاختبار.
- عمليات NeoCash المالية مغلقة افتراضياً (Fail Closed).
- النطاق `gw.neocash.ps` ظهر في إعدادات أمان الشبكة بالتطبيق فقط؛ لا يثبت أنه API Base URL.
- لا توجد في الملفات المفحوصة مسارات مالية أو بيانات مصادقة مؤكدة.

## التشغيل
يتطلب Node.js 20+:
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```
افتح `frontend/index.html`. الخادم يعمل افتراضياً على `http://localhost:3000`.

في PowerShell:
```powershell
Copy-Item .env.example .env
npm run dev
```

## متطلبات تفعيل NeoCash
اطلب من المزود وثيقة API رسمية وبيانات Sandbox تشمل Base URLs، المصادقة، التحقق من المستفيد، الرصيد، التحويل، الاستعلام عن العملية، الاسترداد، Webhooks، الرسوم والحدود. لا تخمّن أي Endpoint أو Header أو Token.

## الضوابط المالية
- لا نجاح دون تأكيد نهائي موثوق من المزود.
- احجز رصيد العميل ثم ثبّت الخصم عند النجاح أو حرر الحجز عند الفشل المؤكد.
- حالات timeout/unknown تستلزم الاستعلام قبل إعادة المحاولة.
- امنع التكرار باستخدام آلية idempotency التي يوثقها المزود.
- لا تحفظ الأسرار في Git أو الواجهة.

راجع `README_AR.md` وملفات `docs/` و`SECURITY.md`.
