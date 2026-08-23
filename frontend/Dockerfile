FROM node:18-alpine

WORKDIR /app

# Copy package config and install dependencies
COPY package*.json ./
RUN npm install

# Copy frontend source code
COPY . .

# Expose Vite dev server port
EXPOSE 5173

# Start dev server mapped to all network interfaces
CMD ["npm", "run", "dev", "--", "--host"]
