// A chave fica só no servidor (variável TMDB_KEY na Netlify)
export default async req => {
  const u = new URL(req.url), p = u.searchParams.get('p') || '';
  if(!/^(search\/multi|discover\/movie|(movie|tv)\/\d+(\/(recommendations|similar))?)$/.test(p)) return new Response('',{status:400});
  if(!process.env.TMDB_KEY) return Response.json({semChave:true},{status:500});
  u.searchParams.delete('p');
  u.searchParams.set('api_key',process.env.TMDB_KEY);
  u.searchParams.set('language','pt-BR');
  const r = await fetch(`https://api.themoviedb.org/3/${p}?${u.searchParams}`);
  return new Response(await r.text(),{status:r.status,headers:{'content-type':'application/json'}});
};
export const config = { path: '/api/tmdb' };
