#!/usr/bin/env bash
set -x
docker build -t super-flex/sf-pos-web-base:1.2 .

#docker build -t harbordt.codesa.com.co/superflex/sf-pos-web-base:latest .

#docker build -t harbordt.codesa.com.co/superflex/sf-pos-web-base:superflex-latest  --build-arg PROY=superflex .

#Run imagen docker
#docker run -p 8080:80 --name sf-pos-web-base super-flex/sf-pos-web-base:latest
