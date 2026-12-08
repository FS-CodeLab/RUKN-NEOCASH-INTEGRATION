# حالة التكامل

## مؤكد من المواد التي تم فحصها
- Android package: `com.blockbuilders.neocashco`.
- ظهر النطاق `gw.neocash.ps` في network security config.
- ظهرت موارد Firebase في التطبيق.

## غير مثبت
- أن النطاق هو API Base URL.
- أي Endpoint مالي أو HTTP method.
- آلية المصادقة أو Token endpoint.
- صلاحية مفاتيح Firebase للوصول إلى بيانات مالية.
- Webhook أو توقيعه.
- بيانات Sandbox أو صلاحية التحويل.

## النتيجة
هذا المستودع بوابة تطوير آمنة مع إيقاف مالي افتراضي، وليس تكاملاً مالياً متصلاً. يلزم عقد API رسمي وبيانات Sandbox مصرح بها.
