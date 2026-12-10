import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
const encoded=await readFile(new URL('../data/list210-images.json.gz.b64',import.meta.url),'utf8');
const assets=JSON.parse(gunzipSync(Buffer.from(encoded,'base64')).toString('utf8'));
if(Object.keys(assets).length!==55)throw Error('Unexpected Lista210 image count');
for(const [path,base64]of Object.entries(assets)){
 if(!/^images\/f210-\d{4}-[a-f0-9]{10}\.jpg$/.test(path))throw Error('Invalid Lista210 image path');
 const bytes=Buffer.from(base64,'base64'),hash=createHash('sha256').update(bytes).digest('hex');
 if(!path.endsWith('-'+hash.slice(0,10)+'.jpg'))throw Error('Lista210 image hash mismatch');
 const target=new URL('../public/'+path,import.meta.url);await mkdir(new URL('.',target),{recursive:true});await writeFile(target,bytes);
}
console.log('Lista210:55 supplier photographs prepared and verified.');
