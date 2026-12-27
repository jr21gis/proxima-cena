// Lê o diário público do Letterboxd (RSS: só os registros mais recentes)
export default async req => {
  const nome = new URL(req.url).searchParams.get('user') || '';
  if(!/^\w+$/.test(nome)) return Response.json([],{status:400});
  const r = await fetch(`https://letterboxd.com/${nome}/rss/`);
  if(!r.ok) return Response.json([],{status:r.status});
  const filmes = (await r.text()).split('<item>').slice(1).map(i=>({
    id:+i.match(/<tmdb:movieId>(\d+)/)?.[1],
    nota:+(i.match(/<letterboxd:memberRating>([\d.]+)/)?.[1]||3)
  })).filter(f=>f.id);
  return Response.json(filmes);
};
export const config = { path: '/api/lb' };
