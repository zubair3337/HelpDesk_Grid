# Use official lightweight Node.js Alpine image
FROM node:18-alpine

# Set working directory inside the container
WORKDIR /app

# Copy dependency manifests first for layer caching
COPY package.json ./

# Install project dependencies
RUN npm install

# Copy application source files
COPY . .

# Expose port 3000 for the React web portal
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
