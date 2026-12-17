export function onRequest(){ return Response.json({ready:false},{headers:{'Cache-Control':'no-store'}}); }
