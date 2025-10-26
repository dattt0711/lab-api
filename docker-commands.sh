# Build the Docker image
docker build -t logwork-app .

# Run the container
docker run -p 3000:3000 logwork-app
