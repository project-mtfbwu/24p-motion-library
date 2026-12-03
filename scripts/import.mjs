#!/usr/bin/env node
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const catalog = JSON.parse(readFileSync(join(root,'registry/registry.json'),'utf8'));
const byId = new Map(catalog.map(x=>[x.id,x]));
const args=process.argv.slice(2);
if(args.includes('--list')){for(const x of catalog)console.log(x.id+' — '+x.name);process.exit(0)}
let target, motion=false, dry=false;const selected=[];
function fail(s){console.error(s);process.exit(1)}
for(let i=0;i<args.length;i++){
 const a=args[i];
 if(a==='--target'){target=args[++i];if(!target||target.startsWith('--'))fail('--target needs a directory')}
 else if(a==='--motion')motion=true;
 else if(a==='--dry-run')dry=true;
 else if(a.startsWith('-'))fail('Unknown option: '+a);
 else selected.push(a);
}
if(!target||!selected.length)fail('Usage: node scripts/import.mjs --target ../website [--motion] [--dry-run] moving-border ...');
target=resolve(target);
if(target===root)fail('Choose a target project other than the registry itself.');
if(!existsSync(target))fail('Target directory must already exist: '+target);
const included=new Set();
function add(id){if(included.has(id))return;const m=byId.get(id);if(!m)fail('Unknown animation: '+id);included.add(id);for(const dep of m.depends)add(dep)}
selected.forEach(add);
const plan=new Map();
const put=(dest,source)=>plan.set(dest,readFileSync(join(root,source)));
const dir='src/animations/';
for(const id of included){put(dir+id+'.js','registry/animations/'+id+'.js');put(dir+'examples/'+id+'.html','registry/examples/'+id+'.html')}
for(const name of ['common.js','use-animation.ts',...(motion?['motion-adapter.js']:[])])put(dir+name,'registry/animations/'+name);
if(included.has('guidance-engine'))for(const name of ['oas_guidance_clip.mp4','oas_pointout_clip.mp4'])put('public/media/'+name,'public/media/'+name);
let commit='unknown';try{commit=execFileSync('git',['-C',root,'rev-parse','HEAD'],{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim()}catch{}
const record={source:'https://github.com/project-mtfbwu/24p-motion-library',commit,selected:[...new Set(selected)],included:[...included],optionalMotionAdapter:motion};
// Each selection gets its own deterministic record, so later imports are additive.
const recordName='import-'+[...included].sort().join('_')+(motion?'-motion':'')+'.json';
plan.set(dir+'imports/'+recordName,Buffer.from(JSON.stringify(record,null,2)+'\n'));
const conflicts=[];
for(const [path,bytes] of plan){const dest=resolve(target,path);if(existsSync(dest)&&!readFileSync(dest).equals(bytes))conflicts.push(path)}
if(conflicts.length)fail('Existing files differ; nothing written. Review/merge manually:\n'+conflicts.join('\n'));
for(const [path,bytes] of plan){const dest=resolve(target,path);if(existsSync(dest)){console.log('unchanged '+path);continue}console.log((dry?'would add ':'added ')+path);if(!dry){mkdirSync(dirname(dest),{recursive:true});writeFileSync(dest,bytes,{flag:'wx'})}}
console.log(dry?'Dry run complete.':'Import complete. Mount selected modules explicitly in your website.');
if(motion)console.log('In target project: npm install motion');
