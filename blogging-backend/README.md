# Blogging Platform

## Overview
This is a blogging platform built with TypeScript and Express. It allows users to create, read, update, and delete blog posts. The application is structured using MVC architecture and includes middleware for authentication.

## Project Structure
```
blogging-platform
├── src
│   ├── controllers
│   │   └── postController.ts
│   ├── models
│   │   └── postModel.ts
│   ├── routes
│   │   └── postRoutes.ts
│   ├── middlewares
│   │   └── authMiddleware.ts
│   ├── utils
│   │   └── db.ts
│   ├── types
│   │   └── index.ts
│   └── app.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Setup Instructions

1. **Create Project Directory**: 
   Create a new directory named `blogging-platform`.

2. **Initialize npm**: 
   Navigate to the project directory and run:
   ```
   npm init -y
   ```

3. **Install Dependencies**: 
   Install necessary packages by running:
   ```
   npm install express
   npm install typescript @types/node @types/express ts-node
   ```

4. **Create Folder Structure**: 
   Inside the `blogging-platform` directory, create the following folder structure:
   ```
   src
   ├── controllers
   ├── models
   ├── routes
   ├── middlewares
   ├── utils
   ├── types
   └── app.ts
   ```

5. **Create TypeScript Configuration**: 
   Create a `tsconfig.json` file with the following content:
   {
     "compilerOptions": {
       "target": "ES6",
       "module": "commonjs",
       "strict": true,
       "esModuleInterop": true,
       "skipLibCheck": true,
       "forceConsistentCasingInFileNames": true,
       "outDir": "./dist"
     },
     "include": ["src/**/*"],
     "exclude": ["node_modules"]
   }

6. **Create README.md**: 
   Create a `README.md` file to document the project.

7. **Implement Functionality**: 
   Write the necessary code in each file as per the descriptions provided above.

8. **Run the Application**: 
   Use the command:
   ```
   npx ts-node src/app.ts
   ```

9. **Test the Endpoints**: 
   Use tools like Postman to test the API endpoints defined in `postRoutes.ts`.

## Usage
After setting up the project and running the application, you can access the API endpoints to manage blog posts. Ensure to implement authentication for protected routes as specified in the middleware.