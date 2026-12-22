// Günde bir kez Vercel tarafından çağrılır; Supabase ücretsiz projesinin kullanılmadığı için durmasını önler.
module.exports = async (req, res) => {
  const r = await fetch('https://oxgiwtrblzylfifjdkrk.supabase.co/rest/v1/gruplar?select=id&limit=1', {
    headers: { apikey: 'sb_publishable_28Q7F3Sk_vyI7zffpLVduQ_5xkf9Rud' }
  });
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ supabase: r.status });
};
