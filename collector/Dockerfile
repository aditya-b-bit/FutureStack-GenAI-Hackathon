# Use Node 18 base image
FROM node:18

WORKDIR /app

# Copy package.json and install dependencies first
COPY package*.json ./
RUN npm install

# Copy the app source code
COPY . .

# Copy alert.proto into /app (with your code)
# Already covered if you copy everything: COPY . .

CMD ["node", "index.js"]
