# Product CRUD API

A simple Express.js API for creating, viewing, updating, and deleting products. Products are kept in memory, so the list starts empty whenever the server restarts.

## Run the API

Install dependencies and start the server:

```bash
npm install
npm start
```

The API listens at `http://localhost:3000`.

## Endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/products` | Create a product |
| `GET` | `/products` | Get all products |
| `GET` | `/products/:id` | Get one product by ID |
| `PUT` | `/products/:id` | Replace a product's details |
| `DELETE` | `/products/:id` | Delete a product |

A product needs a non-empty `name` and a numeric `price` of zero or more. `description` is optional.

Example request body for creating or updating a product:

```json
{
  "name": "Notebook",
  "price": 3.5,
  "description": "Ruled pages"
}
```

The API assigns each product an `id`. Invalid product data returns `400`, and a product ID that does not exist returns `404`.
