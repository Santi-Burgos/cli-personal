#!/usr/bin/env node

import fs from 'fs';
import path from 'path';

const featureName = process.argv[2];

if(!featureName){
  console.error('Te falta el nombre boludon!');
  process.exit(1)
}

const baseDir = process.cwd();
const featureDir = path.join(baseDir, featureName);

try {
    fs.mkdirSync(featureDir); 
    console.log(`Directorio '${featureName}/' creado.`);
} catch (err) {
    console.error(`Error al crear el directorio: ${err.message}`);
    process.exit(1);
}

const filesToCreate = [
  `${featureName}.service.js`,
  `${featureName}.controller.js`,
  `${featureName}.models.js`,
  `${featureName}.routes.js`,
]

filesToCreate.forEach(fileName =>{
  console.log(fileName);
  const filePath = path.join(featureDir, fileName);

  let content = 'a';
  if(fileName.includes('routes')){
    content = `import { Router } from express; \n\n const ${fileName}router = Router()`
  }
  fs.writeFileSync(filePath, content);
})