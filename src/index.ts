/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run `npm run dev` in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run `npm run deploy` to publish your worker
 *
 * Bind resources to your worker in `wrangler.jsonc`. After adding bindings, a type definition for the
 * `Env` object can be regenerated with `npm run cf-typegen`.
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */
import { todoRouter } from './routes/todo';
import { bookMarksRouter } from './routes/book_marks';

export default {
  async fetch(request, env, ctx): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname;
    console.log("path=", path);
    const method = request.method;
    console.log("method=", method);		
    
    let response = null;
    try{
      if (path === "/test") {
        const currentTime = new Date().toISOString();
        return new Response(
          JSON.stringify({msg: currentTime}), {
          headers: {'Content-Type': 'application/json' },
          status: 200
        });
      }
      
      if (path.startsWith("/api/todos/")) {
        response = await todoRouter(request, env, Response);
        return response;
      }

      if (path.startsWith("/api/book_marks/")) {
        response = await bookMarksRouter(request, env, Response);
        return response;
      }

      //MPA
      if (path === "/") {
        return new Response("Hello World");
        //return new Response(htm, {
        //	headers: {"Content-Type": "text/html"}
        //});
      }
      return new Response('404 Not found', {
        status: 404,
      });

    }catch(e){
      console.log(e)
      return new Response('Internal Server Error', {
        status: 500,
      });
    }		
  },
} satisfies ExportedHandler<Env>;
