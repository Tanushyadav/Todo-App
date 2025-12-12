let todos = []; 
export default function handler(req, res) {
  if (req.method === "GET") {
    // Return all todos
    return res.status(200).json(todos);
  }

  if (req.method === "POST") {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Todo text is required" });
    }

    const newTodo = {
      id: Date.now(), // unique id
      text,
    };

    todos.push(newTodo);

    return res.status(201).json(newTodo);
  }

  if (req.method === "DELETE") {
    const { id } = req.body;

    todos = todos.filter((todo) => todo.id !== id);

    return res.status(200).json({ message: "Todo deleted" });
  }

  // Any other method
  res.status(405).json({ message: "Method not allowed" });
}
