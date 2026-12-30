// imedu.uz landing: www.imedu.uz -> imedu.uz (301), everything else is a static file.
export default {
  fetch(req, env) {
    const u = new URL(req.url);
    if (u.hostname === 'www.imedu.uz') { u.hostname = 'imedu.uz'; return Response.redirect(u.toString(), 301); }
    return env.ASSETS.fetch(req);
  },
};
