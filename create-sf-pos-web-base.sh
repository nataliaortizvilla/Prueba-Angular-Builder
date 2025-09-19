#!/usr/bin/env bash
echo Base project help
name=$1
port=$2
destFolder=${3}/${name}

echo "Folder: ${destFolder}"

# Assign the filename
angular="angular.json"
package="package.json"
karma="karma.conf.js"
envprod="environment.prod.ts"
env="environment.ts"
docker="docker-build.sh"
sonar="sonar-project.properties"
projectname="sf-pos-web-base"
projectnameEnviroment="sfPosWebBase"


mkdir -p $destFolder
cp -r * $destFolder

cp .eslintrc.json $destFolder
cp .prettierrc $destFolder
cp .editorconfig $destFolder
rm -f ${destFolder}/README.md
rm -f ${destFolder}/create-sf-pos-web-base.sh
cd $destFolder

sed -i "s/$projectname/$name/" $angular
sed -i "s/$projectname/$name/" $package
sed -i "s/4201/$port/" $package
sed -i "s/$projectname/$name/" $karma
sed -i "s/$projectname/$name/" $docker
sed -i "s/$projectname/$name/" $sonar

cd src/environments/
sed -i "s/$projectnameEnviroment/$name/" $envprod
sed -i "s/4201/$port/" $env









