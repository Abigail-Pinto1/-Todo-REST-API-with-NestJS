1. TITLE
Todo REST API with NestJS, MONGODB, SWAGGER AND DOCKERIZED FROJECT

2. DESCRIPTION
I built a REST Todo API with NestJS and TypeScript. I used MongoDB for database storage, swagger to for my UI Endpoints and saved in docker container.

3. FEATURES
- Create, read, update, and delete todo (CRUD)
- Uses MongoDB with Mongoose for data persistence.
- Proper error handling with HTTP status codes
- Validation to ensure correct input data
- Todos are stored as documents in a MongoDB collection.
- Swagger for UI endpoints
- Docker for easy access

4. Technologies Used
- Node.js
- NestJS
- TypeScript
- npm
- swagger
- docker

5. API Endpoints
Swagger UI - http://localhost:3002/api 

-Create a Todo
Method: POST
URL: /todo
example json body:
{
  "title": "My first todo"
}

-Get All Todos
Method: GET
URL: /todo

-Get One Todo
Method: GET
URL: /todo/:id

-Get One Todo
Method: GET
URL: /todo/:id
example json body:
{
   "completed": true
}

-Delete a Todo
Method: DELETE
URL: /todo/:id

6. Installations

* GITHUB
1. Clone the repository (in bash)
git clone https://github.com/Abigail-Pinto1/todo-api.git

2. Navigate into the project folder
cd todo-rest-api

3. Install dependencies
npm install

4. Run the Application
npm run start:dev


*DOCKER
1. Run this commands in the terminal after cloning the app 
docker build -t todo-rest-api .
docker run -p 3002:3002 todo-rest-api

