export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    
    // 关键点：只修改域名，保留 pathname 和 search (即 API Key)
    url.hostname = "generativelanguage.googleapis.com";

    const newRequest = new Request(url.toString(), {
      method: request.method,
      headers: request.headers,
      body: request.body,
      redirect: 'follow'
    });

    return await fetch(newRequest);
  },
};
