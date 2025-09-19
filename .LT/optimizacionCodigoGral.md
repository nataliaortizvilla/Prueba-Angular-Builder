# Resumen

* Habilitar la reglas del linter para el Html (strictTemplates) y ts (eslint y prettier)
* Limpiar los proyectos de los errores
* Adicionalmente activar trigger husky, para no permitir commit de archivos con errores o warnings



## Strict templates (HTML)

Activar Regla strictTemplates

* Forma 1  ➡️  Ajustar o agregar la propiedad en tsconfig.json > angularCompilerOptions

```json
"strictTemplates": true,
```
* Forma 2 ➡️ Script en terminal

```sh
sed -i 's/"angularCompilerOptions": {/"angularCompilerOptions": {\n      "strictTemplates": true,/g' tsconfig.json
```

Intentar levantar el proyecto y que suba sin errores, si hay errores corregirlos

### Contar errores strict templates

1. Instalar dependencias

```bash
npm i
```

2. Ejecutar comando para intentar levantar el proyecto y guardar los errores en el archivo temporal.

```bash
npm run start-dev 2>&1 | tee cont.log #ejecutar el comando y guardar los errores en el archivo
```

3. Contar errores y borrar archivo
```bash
clear 
grep -c "Error:" cont.log #contar coincidencias
rm cont.log #borrar archivo temporal

#pasos anteriores combinados
clear && grep -c "Error:" cont.log && rm cont.log
```

## Eslint && Prettier (.TS)

Verificar las extensiones en VSCode

* Verificar los errores pasando el linter
```sh
  ng lint
  npm run lint
```

#### Autofix eslint 
* Corregir errores con autofix
```sh
  ng lint --fix
```
* Validar errores resueltos con el autofix y hacer commit, (validar que los ajustes que realice el autofix, no afecte el comportamiento actual del proyecto)
* Corregir manualmente errores y warnings que no se puedieron resolver con autofix


## Husky (GIT)

Para instalar e inicializar husky se ejecuta el sigte comando

```sh
npx husky-init && npm install # Comando instacion e iniciación
```
Despues de inicializado Husky se genera el archivo `pre-commit.sh` en este archivo se agrega lo sigte

```sh
ng lint
npm run build-superflex
```