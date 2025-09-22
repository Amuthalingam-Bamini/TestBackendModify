#!/bin/bash

# Parameters
REGISTRY=$1
REPOSITORY=$2
IMAGE_TAG=$3
AWS_REGION=$4
HOST_PORT=$5
ENVIRONMENT=$6

# Ensure Docker is installed
if ! command -v docker &> /dev/null; then
    echo "Docker not found. Installing..."
    if [ -f /etc/debian_version ]; then
        sudo apt-get update && sudo apt-get install -y docker.io
    elif [ -f /etc/redhat-release ]; then
        sudo yum install -y docker
    fi
    sudo systemctl start docker
    sudo systemctl enable docker
fi

# Log in to the container registry
docker login $REGISTRY -u AWS -p $(aws ecr get-login-password --region $AWS_REGION)

# Pull the image
docker pull $REGISTRY/$REPOSITORY:$IMAGE_TAG

# Define container name based on environment
CONTAINER_NAME="pos-${ENVIRONMENT}"

# Stop and remove the existing container if it exists
docker stop $CONTAINER_NAME || true
docker rm $CONTAINER_NAME || true

# Run the new container with the specified host port
docker run -d --name $CONTAINER_NAME -p $HOST_PORT:3000 $REGISTRY/$REPOSITORY:$IMAGE_TAG