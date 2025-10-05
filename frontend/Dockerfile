# Use Nginx to serve static frontend
FROM nginx:alpine

# Copy all frontend files into Nginx's web root
COPY . /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
