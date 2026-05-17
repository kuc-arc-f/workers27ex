
export async function bookMarksRouter(
  request: any, env: any, Response:any  
): Promise<Response>
{
  
    const url = new URL(request.url);
    const path = url.pathname;
//console.log("url=", url);
//console.log("path=", path);

    if (path === '/api/book_marks/list' && request.method === 'POST') {
      const sql =  'SELECT * FROM BookMark ORDER BY createdAt DESC LIMIT 20'
      const todos = await env.DB.prepare(sql).all();
      //console.log(todos);
      return new Response(
        JSON.stringify({data: JSON.stringify(todos.results)}), {
        headers: {'Content-Type': 'application/json' },
        status: 200
      });
    }
    if (path === '/api/book_marks/search' && request.method === 'POST') {
      const body = await request.json();
      console.log(body);
      const query = body.query;

      const sql =  `SELECT * FROM BookMark WHERE title LIKE '%${query}%' ORDER BY createdAt DESC LIMIT 20`
      const todos = await env.DB.prepare(sql).all();
      //console.log(todos);
      return new Response(
        JSON.stringify({data: JSON.stringify(todos.results)}), {
        headers: {'Content-Type': 'application/json' },
        status: 200
      });
    }    

    if (path === '/api/book_marks/create' && request.method === 'POST') {
      const body = await request.json();
      console.log(body);
      const title = body.title;
      const url = body.url;
      const userId = "";
      const now = new Date().toISOString();
      const result = await env.DB.prepare(
        `INSERT INTO BookMark (title, url, bmCategoryId, userId, createdAt, updatedAt) 
         VALUES (?, ?, 0, ?, ?, ?)`
      )
        .bind(title, url, userId , now, now)
        .run();
      return new Response(
        JSON.stringify({title: body.title}), {
        headers: {'Content-Type': 'application/json' },
        status: 200
      });
    }

    // TODOの更新
    if (path === '/api/book_marks/update' && request.method === 'POST') {
      const { title, url, id } = await request.json();
      const now = new Date().toISOString();
      await env.DB.prepare(
        `UPDATE BookMark 
         SET title = ?, url = ? 
         WHERE id = ?`
      )
        .bind(title, url, id)
        .run();
      return new Response(
        JSON.stringify({}), {
        headers: {'Content-Type': 'application/json' },
        status: 200
      });

    }

    // TODOの削除
    if (path === '/api/book_marks/delete' && request.method === 'POST') {
      const body = await request.json();
      console.log(body);
      const id = body.id;

      await env.DB.prepare('DELETE FROM BookMark WHERE id = ?')
        .bind(id)
        .run();
      return new Response(
        JSON.stringify({}), {
        headers: {'Content-Type': 'application/json' },
        status: 200
      });
    }
    return new Response(
      JSON.stringify({}), {
      headers: {'Content-Type': 'application/json' },
      status: 500
    });

} 