import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';

const app = express();
const port = Number(process.env.PORT || 3000);
const allowedOrigin = process.env.RUKN_FRONTEND_ORIGIN || 'http://localhost:5500';

app.use(helmet());
app.use(cors({ origin: allowedOrigin }));
app.use(express.json({ limit: '32kb' }));

const requiredContractKeys = [
  'NEOCASH_SANDBOX_BASE_URL',
  'NEOCASH_AUTH_MODE',
  'NEOCASH_VERIFY_BENEFICIARY_PATH',
  'NEOCASH_BALANCE_PATH',
  'NEOCASH_TRANSFER_PATH',
  'NEOCASH_TRANSACTION_INQUIRY_PATH',
  'NEOCASH_REFUND_PATH'
] as const;

const contractConfigured = () => requiredContractKeys.every((key) => Boolean(process.env[key]));

function notReady(_req: express.Request, res: express.Response) {
  return res.status(503).json({
    ok: false,
    code: 'NEOCASH_PROVIDER_CONTRACT_MISSING',
    message: 'لم يتم إعداد عقد NeoCash الرسمي وبيانات Sandbox. لم يتم إرسال أي طلب مالي.',
    financialRequestSent: false
  });
}

app.get('/health', (_req, res) => res.json({ ok: true, service: 'RUKN-NeoCash-Gateway' }));

app.get('/api/neocash/status', (_req, res) => res.json({
  provider: 'NeoCash',
  environment: process.env.NEOCASH_ENVIRONMENT || 'sandbox',
  connected: false,
  contractConfigured: contractConfigured(),
  observedHost: process.env.NEOCASH_OBSERVED_HOST || 'gw.neocash.ps',
  message: 'النطاق المكتشف ليس بحد ذاته دليلاً على مسارات API المالية.'
}));

app.post('/api/neocash/verify-beneficiary', (req, res) => {
  if (!req.body?.walletOrPhone) return res.status(400).json({ error: 'أدخل رقم المستفيد' });
  return notReady(req, res);
});
app.get('/api/neocash/balance', notReady);
app.post('/api/neocash/transfers', (req, res) => {
  const { beneficiary, amount, currency, confirmation } = req.body || {};
  if (!beneficiary || !Number.isFinite(Number(amount)) || Number(amount) <= 0 || !currency)
    return res.status(400).json({ error: 'بيانات التحويل غير مكتملة أو غير صحيحة' });
  if (confirmation !== true) return res.status(400).json({ error: 'يلزم تأكيد المستخدم الصريح' });
  return notReady(req, res);
});
app.get('/api/neocash/transactions/:id', notReady);
app.post('/api/neocash/refunds', notReady);

app.listen(port, () => console.log(`RUKN NeoCash gateway listening on ${port}; financial calls are fail-closed.`));
