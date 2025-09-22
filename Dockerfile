# Use Node.js 20 Alpine for smaller image
FROM node:20-alpine

# Set a working directory
WORKDIR /app

# Copy the all of the application files
COPY . .

# Install dependencies
RUN npm ci --legacy-peer-deps

# Generate Prisma client
RUN npx prisma generate

# Use ARGs for build-time variables (POS System specific)
ARG DATABASE_URL
ARG JWT_SECRET
ARG NODE_ENV
ARG RESET_PASSWORD_SECRET
ARG EMAIL_USER
ARG EMAIL_PASS
ARG CORS_ORIGIN

# Set environment variables for runtime using ARG values
ENV DATABASE_URL=$DATABASE_URL \
    JWT_SECRET=$JWT_SECRET \
    NODE_ENV=$NODE_ENV \
    RESET_PASSWORD_SECRET=$RESET_PASSWORD_SECRET \
    EMAIL_USER=$EMAIL_USER \
    EMAIL_PASS=$EMAIL_PASS \
    CORS_ORIGIN=$CORS_ORIGIN

# Expose the application port
EXPOSE 3000

# # Use a non-root user for better security
# RUN groupadd -r appgroup && useradd -r -g appgroup appuser
# USER appuser

# Set the default command
CMD ["npm", "run", "start"]