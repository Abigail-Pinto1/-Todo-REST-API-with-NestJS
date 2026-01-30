# 1.Use official Node.js image
FROM node:18-alpine

# 2.Create app directory inside container
WORKDIR /app

# 3. Copy package files
COPY package*.json ./

# 4. Install dependencies
RUN npm install

# 5. Copy all source code
COPY . .

# 6.Build the NestJS app
RUN npm run build

# 7.Expose my app port
EXPOSE 3002

# 8. Start the app
CMD ["node", "dist/main.js"]
