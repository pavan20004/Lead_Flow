# Multi-stage Dockerfile for Lead Management Platform
FROM eclipse-temurin:21-jdk-alpine AS build
WORKDIR /app

# Copy Maven Wrapper & Pom
COPY .mvn/ .mvn/
COPY mvnw mvnw.cmd pom.xml ./
RUN chmod +x mvnw

# Copy Source Code and Build JAR
COPY src ./src
RUN ./mvnw package -DskipTests -B

# Runtime Stage
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

# Copy built JAR artifact
COPY --from=build /app/target/Lead_Platform-0.0.1-SNAPSHOT.jar app.jar

# Expose HTTP Port
EXPOSE 8080

# Environment variables
ENV PORT=8080
ENV SPRING_PROFILES_ACTIVE=prod

# Run Spring Boot Application
ENTRYPOINT ["java", "-jar", "app.jar"]
