#!/bin/bash

npm run build
echo "Building TS Build"

docker build -t cex-ws .
echo "Docker Image Build"

