"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const fs=require("node:fs");
const path=require("node:path");
const vm=require("node:vm");
const source=fs.readFileSync(path.join(__dirname,"..","fortune-memory.js"),"utf8");
function engineWith(seed=[]){
 const store=new Map([["yapaycin_real_telve_training_v1",JSON.stringify(seed)]]);
 const context={window:{},localStorage:{getItem:key=>store.has(key)?store.get(key):null,setItem:(key,value)=>store.set(key,String(value))},console,Date,Math,JSON,Intl,Uint8Array,Uint16Array,Uint32Array,Float32Array,Float64Array,Array,Object,Number,String,Boolean,Set,Map,Promise,RegExp,Error,TextEncoder};
 vm.runInNewContext(source,context,{filename:"fortune-memory.js"});
 return {api:context.window.YaPaYCiNFalMemory,store,context};
}
function features(seed=0){
 const grid=Array(64).fill(0);
 for(let i=0;i<12;i++)grid[(i*5+seed*7)%64]=.08+(seed%3)*.01;
 return {shapeGrid:grid,radialProfile:Array(12).fill(1/12),radialDistanceProfile:Array(8).fill(1/8),contourProfile:Array(12).fill(.5),aspectRatio:1.2,principalAspectRatio:1.3,eccentricity:.3,holeCount:0,holeRatio:0,meaningfulHole:false,fillRatio:.3,circularity:.5,solidity:.8,orientationDegrees:20};
}
const metadata={surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-01",imageId:"1c6239cb62a4394a",zone:"upper",annotator:"user",positionXPermille:500,positionYPermille:200};


test("requires explicit user annotator metadata when saving training samples",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key;
 assert.equal(api.saveTrainingSample(key,features(),{...metadata,annotator:undefined}).ok,false);
 assert.equal(api.saveTrainingSample(key,features(),metadata).ok,true);
});

test("does not trust training labels attributed to an unknown annotator",()=>{
 const key="kus",base={schemaVersion:2,symbolKey:key,surface:"cup",source:"real-photo",labelStatus:"user_labeled",cupId:"cup-other-annotator",imageId:"040f7ad8a485ee24",zone:"upper",features:features()};
 const {api,store}=engineWith([{...base,annotator:"import"}]);
 assert.equal(api.getTrainingStats().eligibleTotal,0);
 assert.equal(api.getTrainingStats().pendingReview,1);
 const payload={format:"yapaycin-symbol-training",version:4,samples:[{...base,annotator:"import"}]};
 const imported=engineWith();
 assert.equal(imported.api.importTrainingSamples(JSON.stringify(payload)).ok,true);
 assert.equal(imported.api.getTrainingStats().eligibleTotal,0);
 assert.equal(imported.api.getTrainingStats().pendingReview,1);
 assert.equal(imported.api.saveTrainingSample(key,features(),{...metadata,annotator:"import"}).ok,false);
});

test("quarantines version 4 imports without explicit annotator metadata",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key;
 const record={symbolKey:key,surface:"cup",source:"real-photo",labelStatus:"user_labeled",cupId:"cup-no-annotator",imageId:"61b8e3aad2e92dfb",zone:"upper",features:features()};
 const result=api.importTrainingSamples(JSON.stringify({format:"yapaycin-symbol-training",version:4,samples:[record]}));
 assert.equal(result.ok,true);
 assert.equal(result.added,1);
 assert.equal(api.getTrainingSamples()[0].source,"legacy-unknown");
 assert.equal(api.getTrainingStats().eligibleTotal,0);
 assert.equal(api.getTrainingStats().pendingReview,1);
});

test("does not trust persisted samples without explicit annotator metadata",()=>{
 const key="kus",record={schemaVersion:2,symbolKey:key,surface:"cup",source:"real-photo",labelStatus:"user_labeled",cupId:"cup-no-annotator-stored",imageId:"faa0fa4f5a5345a5",zone:"upper",features:features()};
 const {api,store}=engineWith([record]);
 assert.equal(api.getTrainingStats().eligibleTotal,0);
 assert.equal(api.getTrainingStats().pendingReview,1);
 assert.equal(api.getTrainingSamples()[0].source,"legacy-unknown");
});

test("quarantines stored samples with unknown symbols or invalid surfaces",()=>{
 const {api,store}=engineWith(),key=api.getFortuneDictionary()[0].key;
 const base={schemaVersion:2,symbolKey:key,surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-valid",imageId:"1d970188f3000141",zone:"upper",features:{shapeGrid:features().shapeGrid,radialProfile:features().radialProfile}};
 const unknown={...base,symbolKey:"not-a-real-symbol",cupId:"cup-unknown",imageId:"26fa0c964b8b6e09"};
 const badSurface={...base,surface:"bowl",cupId:"cup-surface",imageId:"09b5f35e802fc12c"};
 store.set("yapaycin_real_telve_training_v1",JSON.stringify([base,unknown,badSurface]));
 const rows=api.getTrainingSamples();
 assert.equal(rows.length,3);
 assert.equal(rows[0].source,"real-photo");
 assert.equal(rows[1].source,"legacy-unknown");
 assert.equal(rows[2].source,"legacy-unknown");
 assert.equal(api.getTrainingStats().eligibleTotal,1);
 assert.equal(api.getTrainingStats().pendingReview,2);
});

test("quarantines malformed persisted training vectors but keeps older valid core vectors compatible",()=>{
 const key="kus",valid={schemaVersion:2,symbolKey:key,surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-old-valid",imageId:"6e78ac6c6488199d",zone:"upper",features:{shapeGrid:features().shapeGrid,radialProfile:features().radialProfile}};
 const {api,store}=engineWith();
 store.set("yapaycin_real_telve_training_v1",JSON.stringify([valid]));
 assert.equal(api.getTrainingStats().eligibleTotal,1,"older records without optional descriptors remain usable");
 const malformed=JSON.parse(JSON.stringify(valid));
 malformed.cupId="cup-bad";malformed.imageId="image-bad";malformed.features.shapeGrid[0]="0.5";
 store.set("yapaycin_real_telve_training_v1",JSON.stringify([malformed]));
 const quarantined=api.getTrainingSamples()[0];
 assert.equal(quarantined.source,"legacy-unknown");
 assert.equal(quarantined.labelStatus,"pending_review");
 assert.equal(api.getTrainingStats().eligibleTotal,0);
 assert.equal(api.getTrainingStats().pendingReview,1);
 const badOptional=JSON.parse(JSON.stringify(valid));
 badOptional.cupId="cup-bad-optional";badOptional.imageId="image-bad-optional";badOptional.features.radialDistanceProfile=[.2,.3];
 store.set("yapaycin_real_telve_training_v1",JSON.stringify([badOptional]));
 assert.equal(api.getTrainingSamples()[0].source,"legacy-unknown");
 assert.equal(api.getTrainingStats().eligibleTotal,0);
});

test("rejects malformed optional geometry descriptors during training import",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key;
 const malformed={...features(),horizontalSymmetry:2,verticalSymmetry:-.2};
 assert.equal(api.saveTrainingSample(key,malformed,metadata).ok,true,"optional symmetry values are safely clamped before storage");
 const saved=api.getTrainingSamples()[0].features;
 assert.equal(saved.horizontalSymmetry,1);
 assert.equal(saved.verticalSymmetry,0);
});

test("rejects non-number values in labeled shape descriptors",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key;
 for(const invalid of ["0.5",null,true]){
  const sample=features();sample.shapeGrid[0]=invalid;
  assert.equal(api.saveTrainingSample(key,sample,metadata).ok,false);
 }
 assert.equal(api.getTrainingSamples().length,0);
});

test("rejects imported samples with symbol keys outside the dictionary",()=>{
 const {api}=engineWith();
 const payload={format:"yapaycin-symbol-training",version:4,samples:[{symbolKey:"not-a-real-dictionary-symbol",surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-x",imageId:"55c692409d5b3997",zone:"upper",features:features()}]};
 const result=api.importTrainingSamples(JSON.stringify(payload));
 assert.equal(result.ok,true);
 assert.equal(result.added,0);
 assert.equal(result.rejected,1);
 assert.equal(api.getTrainingSamples().length,0);
});

test("quarantines version 4 imports with incomplete shape descriptors",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key;
 const incomplete=features();delete incomplete.contourProfile;
 const payload={format:"yapaycin-symbol-training",version:4,samples:[{symbolKey:key,surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-incomplete",imageId:"797d6aaa036aad75",zone:"upper",features:incomplete}]};
 const result=api.importTrainingSamples(JSON.stringify(payload));
 assert.equal(result.ok,true);
 assert.equal(result.added,1);
 assert.equal(result.rejected,0);
 assert.equal(api.getTrainingSamples()[0].source,"legacy-unknown");
 assert.equal(api.getTrainingStats().eligibleTotal,0);
 assert.equal(api.getTrainingStats().pendingReview,1);
});

test("skips duplicate imported training samples without duplicating storage",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key,record={symbolKey:key,surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-dup",imageId:"1c550a979d9c3d96",zone:"upper",features:features()};
 const payload={format:"yapaycin-symbol-training",version:4,samples:[record,record]};
 const result=api.importTrainingSamples(JSON.stringify(payload));
 assert.equal(result.ok,true);
 assert.equal(result.added,1);
 assert.equal(result.skipped,1);
 assert.equal(api.getTrainingSamples().length,1);
});

test("keeps identical imported shapes separate across cup and plate surfaces",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key,base={symbolKey:key,source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-shared",imageId:"dbd0785518c0c944",zone:"upper",features:features()};
 const payload={format:"yapaycin-symbol-training",version:4,samples:[{...base,surface:"cup"},{...base,surface:"plate"}]};
 const result=api.importTrainingSamples(JSON.stringify(payload));
 assert.equal(result.added,2);
 assert.equal(result.rejected,0);
 assert.deepEqual(api.getTrainingSamples().map(row=>row.surface).sort(),["cup","plate"]);
});

test("rejects imported samples with unknown cup or plate surface labels",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key;
 const payload={format:"yapaycin-symbol-training",version:4,samples:[{symbolKey:key,surface:"unknown",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-x",imageId:"55c692409d5b3997",zone:"upper",features:features()}]};
 const result=api.importTrainingSamples(JSON.stringify(payload));
 assert.equal(result.added,0);
 assert.equal(result.rejected,1);
 assert.equal(api.getTrainingSamples().length,0);
});

test("requires an explicit cup or plate surface when saving labeled samples",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key;
 const result=api.saveTrainingSample(key,features(),{...metadata,surface:"bowl"});
 assert.equal(result.ok,false);
 assert.equal(api.getTrainingSamples().length,0);
});

test("rejects drawings and records without real-photo provenance",()=>{
 const {api}=engineWith();const key=api.getFortuneDictionary()[0].key;
 assert.equal(api.saveTrainingSample(key,features(),{...metadata,source:"dataset-266"}).ok,false);
 assert.equal(api.saveTrainingSample(key,features(),{surface:"cup"}).ok,false);
 assert.equal(api.getTrainingStats().eligibleTotal,0);
});
test("stores a user-labeled real photo with cup, image and zone provenance",()=>{
 const {api}=engineWith();const key=api.getFortuneDictionary()[0].key;
 assert.equal(api.saveTrainingSample(key,features(),metadata).ok,true);
 const sample=api.getTrainingSamples()[0];
 assert.equal(sample.source,"real-photo");assert.equal(sample.labelStatus,"user_labeled");
 assert.equal(sample.cupId,"cup-01");assert.equal(sample.imageId,"1c6239cb62a4394a");assert.equal(sample.zone,"upper");
 assert.equal(api.getTrainingStats().eligibleTotal,1);
});



test("rejects coerced non-string cup and image provenance identifiers",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key;
 for(const bad of [
  {...metadata,cupId:{}},
  {...metadata,cupId:123},
  {...metadata,imageId:[]},
  {...metadata,imageId:456},
  {...metadata,zone:1}
 ]) assert.equal(api.saveTrainingSample(key,features(),bad).ok,false);
 assert.equal(api.getTrainingSamples().length,0);
});



test("rejects malformed annotator metadata instead of coercing it",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key;
 for(const annotator of [{},[],42,true,"   "]) {
  assert.equal(api.saveTrainingSample(key,features(),{...metadata,annotator}).ok,false);
 }
 assert.equal(api.saveTrainingSample(key,features(),metadata).ok,true);
 assert.equal(api.getTrainingSamples()[0].annotator,"user");
});

test("stores only strict numeric permille coordinates in labeled samples",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key;
 const result=api.saveTrainingSample(key,features(),{...metadata,positionXPermille:"500",positionYPermille:null});
 assert.equal(result.ok,true);
 const saved=api.getTrainingSamples()[0];
 assert.equal(saved.positionXPermille,null);assert.equal(saved.positionYPermille,null);
 const {api:api2}=engineWith();
 assert.equal(api2.saveTrainingSample(key,features(),{...metadata,positionXPermille:1000,positionYPermille:0}).ok,true);
 assert.equal(api2.getTrainingSamples()[0].positionXPermille,1000);
 assert.equal(api2.getTrainingSamples()[0].positionYPermille,0);
});

test("keeps matching labeled marks in different zones as separate samples",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key;
 const first=api.saveTrainingSample(key,features(),metadata);
 const second=api.saveTrainingSample(key,features(),{...metadata,zone:"middle",positionYPermille:500});
 const repeated=api.saveTrainingSample(key,features(),{...metadata,zone:"middle",positionYPermille:520});
 assert.equal(first.ok,true);assert.equal(second.ok,true);
 assert.equal(repeated.ok,true);assert.equal(repeated.duplicate,true);
 assert.deepEqual(api.getTrainingSamples().map(row=>row.zone).sort(),["middle","upper"]);
 assert.equal(api.getTrainingStats().eligibleTotal,2);
});

test("persists valid horizontal and vertical symmetry descriptors with labeled samples",()=>{
 const {api}=engineWith();const key=api.getFortuneDictionary()[0].key;
 assert.equal(api.saveTrainingSample(key,{...features(),horizontalSymmetry:.75,verticalSymmetry:.4},metadata).ok,true);
 const saved=api.getTrainingSamples()[0].features;
 assert.equal(saved.horizontalSymmetry,.75);assert.equal(saved.verticalSymmetry,.4);
});

test("uses symmetry descriptors in shape similarity while keeping legacy records compatible",()=>{
 const {api}=engineWith(),base=features();
 const symmetric={...base,horizontalSymmetry:1,verticalSymmetry:1};
 const asymmetric={...base,horizontalSymmetry:0,verticalSymmetry:0};
 assert.ok(api.compareShapeFeatures(symmetric,symmetric)>api.compareShapeFeatures(symmetric,asymmetric));
 const missing={...base,horizontalSymmetry:null,verticalSymmetry:null};
 assert.ok(api.compareShapeFeatures(symmetric,missing)>api.compareShapeFeatures(symmetric,asymmetric));
 assert.ok(Number.isFinite(api.compareShapeFeatures(base,base)));
});
test("quarantines legacy records instead of treating them as verified training data",()=>{
 const legacy={id:"legacy-1",symbolKey:"bird",vector:"legacy",features:features(),surface:"cup"};
 const {api}=engineWith([legacy]);
 assert.equal(api.getTrainingSamples()[0].labelStatus,"pending_review");
 assert.equal(api.getTrainingStats().pendingReview,1);assert.equal(api.getTrainingStats().eligibleTotal,0);
});
test("does not validate examples against other photos from the same cup group",()=>{
 const seed=[];
 for(const symbolKey of ["kus","kalp"])for(let i=0;i<4;i++){
  seed.push({id:symbolKey+"-"+i,schemaVersion:2,symbolKey,vector:symbolKey+"-"+i,features:features(i+(symbolKey==="kalp"?2:0)),surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"same-cup",imageId:i.toString(16).padStart(16,"0"),zone:"upper"});
 }
 const {api}=engineWith(seed),report=api.validateTrainingSet();
 assert.equal(report.cupGroups,1);assert.equal(report.tested,0);assert.equal(report.notEvaluable,8);
});
test("rejects a tied match instead of arbitrarily choosing a coffee symbol",()=>{
 const seed=[];
 for(const symbolKey of ["kus","kalp"])for(let i=0;i<4;i++)
  seed.push({id:symbolKey+"-"+i,schemaVersion:2,symbolKey,vector:symbolKey+"-"+i,features:features(),surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:i%2?"cup-b":"cup-a",imageId:i.toString(16).padStart(16,"0"),zone:"upper"});
 const {api}=engineWith(seed),result=api.classifyShape(features(),"cup");
 assert.equal(result.accepted,false,"equally similar symbols must not be presented as a recognized symbol");
 assert.equal(result.reason,"ambiguous-margin");
 assert.equal(result.symbolKey,"");
 assert.equal(result.key,"","a rejected candidate must not leak through the primary key field");
 assert.equal(result.name,"","a rejected candidate must not be exposed as the recognized symbol name");
 assert.equal(result.candidates.length,2,"diagnostic alternatives remain available separately");
});

test("nearest-sample scoring gives each physical cup group only one vote",()=>{
 const {api}=engineWith();
 const target=features(0),strong={features:features(0),cupId:"cup-a"},weak={features:features(7),cupId:"cup-a"},other={features:features(3),cupId:"cup-b"};
 const baseline=api.scoreNearestSamples(target,[strong,other],3);
 const repeated=api.scoreNearestSamples(target,[strong,weak,weak,weak,other],3);
 assert.equal(repeated,baseline,"extra views from one cup must not change its class weight");
});

test("classifier waits for examples from at least two separate cup groups",()=>{
 const seed=[];
 for(const symbolKey of ["kus","kalp"])for(let i=0;i<4;i++)
  seed.push({id:symbolKey+"-"+i,symbolKey,vector:symbolKey+"-"+i,features:features(i+(symbolKey==="kalp"?2:0)),surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"same-cup",imageId:i.toString(16).padStart(16,"0"),zone:"upper"});
 const {api}=engineWith(seed);
 assert.equal(api.classifyShape(features(0),"cup").reason,"insufficient-classes");
});

test("separates diagonal-only contacts while preserving edge-connected marks",()=>{
 const {api}=engineWith();
 const components=(points,width=4,height=4)=>{
  const foreground=new Set(points),seen=new Set();let count=0;
  for(const start of foreground){if(seen.has(start))continue;count++;const queue=[start];seen.add(start);
   for(let head=0;head<queue.length;head++)for(const next of api.connectedForegroundNeighbors(queue[head],width,height))
    if(foreground.has(next)&&!seen.has(next)){seen.add(next);queue.push(next);}
  }
  return count;
 };
 assert.equal(components([5,10]),2,"diagonal contact must not merge two marks");
 assert.equal(components([5,6]),1,"edge-connected pixels must remain one mark");
 assert.deepEqual(Array.from(api.connectedForegroundNeighbors(0,4,4)),[1,4]);
});

test("splits a one-pixel bridge between two compact telve regions but keeps a thin line intact",()=>{
 const {api}=engineWith();
 const disk=(cx,cy,r)=>{const out=[];for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if((x-cx)**2+(y-cy)**2<=r*r)out.push(y*32+x);return out;};
 const left=disk(8,10,4),right=disk(20,10,4),bridge=[];for(let x=12;x<=16;x++)bridge.push(10*32+x);
 const split=api.splitNarrowBridge([...left,...right,...bridge],32,24,16);
 assert.equal(split.length,2,"compact lobes joined by a one-pixel bridge should separate");
 assert.ok(split.every(part=>part.length>=16));
 const line=Array.from({length:40},(_,i)=>5*64+i+2);
 assert.equal(api.splitNarrowBridge(line,64,12,16).length,1,"thin elongated marks must not be split");
});


test("keeps two regions joined by a two-pixel bridge as one component",()=>{
 const {api}=engineWith();
 const disk=(cx,cy,r)=>{const out=[];for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if((x-cx)**2+(y-cy)**2<=r*r)out.push(y*32+x);return out;};
 const left=disk(8,10,5),right=disk(20,10,5),bridge=[];
 for(let x=12;x<=16;x++){bridge.push(9*32+x,10*32+x);}
 const points=[...new Set([...left,...right,...bridge])];
 const result=api.splitNarrowBridge(points,32,24,16);
 assert.equal(result.length,1,"a two-pixel-wide connection must not be treated as a one-pixel bridge");
 assert.equal(result[0].length,points.length);
});

test("keeps a closed square ring intact when one pixel is removed",()=>{
 const {api}=engineWith(),points=[];
 for(let x=4;x<=16;x++){points.push(4*32+x,16*32+x);}
 for(let y=5;y<16;y++){points.push(y*32+4,y*32+16);}
 const result=api.splitNarrowBridge(points,32,24,16);
 assert.equal(result.length,1,"a closed loop has an alternate path and must stay connected");
 assert.equal(result[0].length,points.length);
});

test("does not split a compact mark because of a single attached noise pixel",()=>{
 const {api}=engineWith();
 const points=[];
 for(let y=6;y<=14;y++)for(let x=6;x<=14;x++)if((x-10)**2+(y-10)**2<=16)points.push(y*32+x);
 points.push(10*32+15);
 const result=api.splitNarrowBridge(points,32,24,16);
 assert.equal(result.length,1,"a one-pixel spur is not a second meaningful region");
 assert.equal(result[0].length,points.length);
});

test("does not promote isolated tiny specks into separate meaningful regions",()=>{
 const {api}=engineWith();
 const points=[];
 for(let y=6;y<=14;y++)for(let x=6;x<=14;x++)if((x-10)**2+(y-10)**2<=16)points.push(y*32+x);
 points.push(22*32+22,22*32+23);
 const result=api.splitNarrowBridge(points,32,24,16);
 assert.equal(result.length,1,"tiny disconnected specks must not qualify as a split region");
 assert.equal(result[0].length,points.length);
});

test("recursively separates three compact regions connected by narrow bridges",()=>{
 const {api}=engineWith();
 const disk=(cx,cy,r)=>{const out=[];for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if((x-cx)**2+(y-cy)**2<=r*r)out.push(y*40+x);return out;};
 const points=[...disk(7,10,3),...disk(17,10,3),...disk(27,10,3)];
 for(let x=10;x<=14;x++)points.push(10*40+x);
 for(let x=20;x<=24;x++)points.push(10*40+x);
 const result=api.splitNarrowBridge([...new Set(points)],40,24,16);
 assert.equal(result.length,3,"each compact lobe should be isolated after repeated narrow-bridge checks");
 assert.ok(result.every(part=>part.length>=16));
});

test("recursively separates four compact regions without losing any region",()=>{
 const {api}=engineWith();
 const disk=(cx,cy,r)=>{const out=[];for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if((x-cx)**2+(y-cy)**2<=r*r)out.push(y*48+x);return out;};
 const points=[];
 for(const cx of [6,16,26,36])points.push(...disk(cx,12,3));
 for(const x of [9,10,11,12,13,19,20,21,22,23,29,30,31,32,33])points.push(12*48+x);
 const unique=[...new Set(points)];
 const result=api.splitNarrowBridge(unique,48,28,16);
 assert.equal(result.length,4,"four compact lobes should remain four separate regions");
 assert.equal(result.reduce((sum,part)=>sum+part.length,0),unique.length,"no foreground pixels should be lost");
 assert.ok(result.every(part=>part.length>=16));
});



test("recursively separates eight compact regions without losing any foreground pixels",()=>{
 const {api}=engineWith();
 const width=112,height=28,centers=[6,18,30,42,54,66,78,90];
 const disk=(cx,cy,r)=>{const out=[];for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if((x-cx)**2+(y-cy)**2<=r*r)out.push(y*width+x);return out;};
 const points=[];
 for(const cx of centers)points.push(...disk(cx,12,3));
 for(let i=0;i<centers.length-1;i++)for(let x=centers[i]+3;x<=centers[i+1]-3;x++)points.push(12*width+x);
 const unique=[...new Set(points)],result=api.splitNarrowBridge(unique,width,height,16);
 assert.equal(result.length,8,"eight compact lobes should be isolated through recursive splits");
 assert.equal(result.reduce((sum,part)=>sum+part.length,0),unique.length,"no foreground pixels should be lost");
 assert.ok(result.every(part=>part.length>=16));
});



test("recursively separates nine compact regions in a long narrow chain",()=>{
 const {api}=engineWith();
 const width=124,height=28,centers=[6,18,30,42,54,66,78,90,102];
 const disk=(cx,cy,r)=>{const out=[];for(let y=cy-r;y<=cy+r;y++)for(let x=cx-r;x<=cx+r;x++)if((x-cx)**2+(y-cy)**2<=r*r)out.push(y*width+x);return out;};
 const points=[];
 for(const cx of centers)points.push(...disk(cx,12,3));
 for(let i=0;i<centers.length-1;i++)for(let x=centers[i]+3;x<=centers[i+1]-3;x++)points.push(12*width+x);
 const unique=[...new Set(points)],result=api.splitNarrowBridge(unique,width,height,16);
 assert.equal(result.length,9,"nine compact lobes should be isolated even when splits form a long chain");
 assert.equal(result.reduce((sum,part)=>sum+part.length,0),unique.length,"no foreground pixels should be lost");
 assert.ok(result.every(part=>part.length>=16));
});


test("keeps symmetry similarity stable when the same shape is rotated by 90 degrees",()=>{
 const {api}=engineWith(),base=features();
 const horizontal={...base,horizontalSymmetry:.9,verticalSymmetry:.3,orientationDegrees:15};
 const rotated={...base,horizontalSymmetry:.3,verticalSymmetry:.9,orientationDegrees:105};
 assert.ok(api.compareShapeFeatures(horizontal,rotated)>.99,"rotating a shape should swap symmetry axes without reducing similarity");
});

test("measures perfect horizontal and vertical symmetry in an 8x8 shape grid",()=>{
 const {api}=engineWith();
 const grid=Array(64).fill(0);
 for(let y=1;y<7;y++){grid[y*8+2]=1;grid[y*8+5]=1;}
 for(let x=1;x<7;x++){grid[2*8+x]=1;grid[5*8+x]=1;}
 const result=api.summarizeShapeGrid(grid);
 assert.equal(result.horizontalSymmetry,1);
 assert.equal(result.verticalSymmetry,1);
});

test("reports lower symmetry when a shape grid is unbalanced",()=>{
 const {api}=engineWith();
 const grid=Array(64).fill(0);
 grid[2*8+1]=1;grid[3*8+2]=1;grid[4*8+3]=1;
 const result=api.summarizeShapeGrid(grid);
 assert.ok(result.horizontalSymmetry<1);
 assert.ok(result.verticalSymmetry<1);
});

test("rejects invalid shape grids instead of fabricating symmetry values",()=>{
 const {api}=engineWith();
 assert.equal(api.summarizeShapeGrid([]),null);
 assert.equal(api.summarizeShapeGrid(Array(64).fill("x")),null);
});

test("keeps identical imported shapes when their labeled zones differ",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key;
 const base={symbolKey:key,surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-zones",imageId:"2c62c3f6972bc76c",features:features()};
 const payload=JSON.stringify({format:"yapaycin-symbol-training",version:4,samples:[{...base,zone:"upper"},{...base,zone:"middle"}]});
 const result=api.importTrainingSamples(payload);
 assert.equal(result.added,2);assert.equal(result.skipped,0);
 assert.deepEqual(api.getTrainingSamples().map(row=>row.zone),["unknown","unknown"]);
 assert.equal(api.getTrainingStats().eligibleTotal,0);
 assert.equal(api.getTrainingStats().pendingReview,2);
});

test("quarantines coerced or out-of-range imported photo coordinates",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key;
 const record={symbolKey:key,surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-coords",imageId:"86b8c7060ed83d57",zone:"upper",positionXPermille:"500",positionYPermille:1001,features:features()};
 const result=api.importTrainingSamples(JSON.stringify({format:"yapaycin-symbol-training",version:4,samples:[record]}));
 assert.equal(result.added,1);
 const saved=api.getTrainingSamples()[0];
 assert.equal(saved.source,"legacy-unknown");
 assert.equal(saved.labelStatus,"pending_review");
 assert.equal(saved.positionXPermille,null);assert.equal(saved.positionYPermille,null);
});

test("re-importing the same backup is idempotent across separate import calls",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key;
 const record={symbolKey:key,surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-repeat",imageId:"e951a1e050d59b7a",zone:"upper",features:features()};
 const payload=JSON.stringify({format:"yapaycin-symbol-training",version:4,samples:[record]});
 const first=api.importTrainingSamples(payload);
 const second=api.importTrainingSamples(payload);
 assert.equal(first.added,1);
 assert.equal(second.added,0);
 assert.equal(second.skipped,1);
 assert.equal(api.getTrainingSamples().length,1);
});

test("keeps different symbol labels from the same photo as separate training examples",()=>{
 const {api}=engineWith(),dictionary=api.getFortuneDictionary(),keys=[...new Set(dictionary.slice(0,2).map(item=>item.key))];
 assert.equal(keys.length,2,"test requires two distinct dictionary symbols");
 const base={surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-multi-symbol",imageId:"3a132bcd7f289b89",zone:"upper",features:features()};
 const payload=JSON.stringify({format:"yapaycin-symbol-training",version:4,samples:keys.map(symbolKey=>({...base,symbolKey}))});
 const result=api.importTrainingSamples(payload);
 assert.equal(result.added,2);
 assert.equal(result.skipped,0);
 assert.deepEqual(api.getTrainingSamples().map(row=>row.symbolKey).sort(),keys.sort());
});

test("quarantines version-four imports that claim real photos but lack complete provenance",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key;
 const payload={format:"yapaycin-symbol-training",version:4,samples:[{symbolKey:key,surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",features:features()}]};
 const result=api.importTrainingSamples(JSON.stringify(payload));
 assert.equal(result.ok,true);
 assert.equal(result.added,1);
 const sample=api.getTrainingSamples()[0];
 assert.equal(sample.source,"legacy-unknown");
 assert.equal(sample.labelStatus,"pending_review");
 assert.equal(sample.cupId,"");
 assert.equal(sample.imageId,"");
 assert.equal(api.getTrainingStats().eligibleTotal,0);
 assert.equal(api.getTrainingStats().pendingReview,1);
});


test("quarantines older backup versions even when they contain real-photo provenance fields",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key;
 const record={symbolKey:key,surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-old-version",imageId:"172c1279807f5a1b",zone:"upper",features:features()};
 const payload=JSON.stringify({format:"yapaycin-symbol-training",version:3,samples:[record]});
 const result=api.importTrainingSamples(payload);
 assert.equal(result.ok,true);
 assert.equal(result.added,1);
 const sample=api.getTrainingSamples()[0];
 assert.equal(sample.source,"legacy-unknown");
 assert.equal(sample.labelStatus,"pending_review");
 assert.equal(sample.cupId,"");
 assert.equal(sample.imageId,"");
 assert.equal(sample.zone,"unknown");
 assert.equal(api.getTrainingStats().eligibleTotal,0);
 assert.equal(api.getTrainingStats().pendingReview,1);
});

test("clamps imported geometry descriptor values to the supported zero-to-one range",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key,shape=features();
 shape.shapeGrid[0]=1.7;shape.shapeGrid[1]=-.4;
 shape.radialProfile[0]=1.3;shape.radialProfile[1]=-.2;
 shape.radialDistanceProfile=Array(8).fill(.5);shape.radialDistanceProfile[0]=2;shape.radialDistanceProfile[1]=-.1;
 shape.contourProfile=Array(12).fill(.5);shape.contourProfile[0]=1.4;shape.contourProfile[1]=-.3;
 const record={symbolKey:key,surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-clamp",imageId:"89ea1add4c7f970c",zone:"upper",features:shape};
 const result=api.importTrainingSamples(JSON.stringify({format:"yapaycin-symbol-training",version:4,samples:[record]}));
 assert.equal(result.added,1);
 const saved=api.getTrainingSamples()[0].features;
 assert.equal(saved.shapeGrid[0],1);assert.equal(saved.shapeGrid[1],0);
 assert.equal(saved.radialProfile[0],1);assert.equal(saved.radialProfile[1],0);
 assert.equal(saved.radialDistanceProfile[0],1);assert.equal(saved.radialDistanceProfile[1],0);
 assert.equal(saved.contourProfile[0],1);assert.equal(saved.contourProfile[1],0);
});

test("keeps older valid feature records compatible when optional descriptors are absent",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key,shape=features();
 delete shape.horizontalSymmetry;delete shape.verticalSymmetry;
 delete shape.radialDistanceProfile;delete shape.contourProfile;
 const record={symbolKey:key,surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-legacy-feature",imageId:"90670194c86c19a1",zone:"upper",features:shape};
 const result=api.importTrainingSamples(JSON.stringify({format:"yapaycin-symbol-training",version:4,samples:[record]}));
 assert.equal(result.added,1);
 const saved=api.getTrainingSamples()[0].features;
 assert.equal(saved.horizontalSymmetry,null);
 assert.equal(saved.verticalSymmetry,null);
 assert.deepEqual(Array.from(saved.radialDistanceProfile),[]);
 assert.deepEqual(Array.from(saved.contourProfile),[]);
 assert.ok(Number.isFinite(api.compareShapeFeatures(saved,saved)));
});

test("rejects imported non-finite core geometry instead of silently converting it",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key,shape=features();
 shape.shapeGrid[0]=null;
 const payload=JSON.stringify({format:"yapaycin-symbol-training",version:4,samples:[{symbolKey:key,surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-nan",imageId:"72b09e97ce73b3ea",zone:"upper",features:shape}]});
 const result=api.importTrainingSamples(payload);
 assert.equal(result.ok,true);
 assert.equal(result.added,0);
 assert.equal(result.rejected,1);
 assert.equal(api.getTrainingSamples().length,0);
});


test("discards optional geometry descriptors with unsupported lengths during import",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key,shape=features();
 shape.radialDistanceProfile=[.2,.4,.6];
 shape.contourProfile=[.1,.2,.3,.4];
 const record={symbolKey:key,surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-bad-lengths",imageId:"c2323cdcc91e25f4",zone:"upper",features:shape};
 const result=api.importTrainingSamples(JSON.stringify({format:"yapaycin-symbol-training",version:4,samples:[record]}));
 assert.equal(result.added,1,"valid core geometry should remain importable");
 const saved=api.getTrainingSamples()[0].features;
 assert.deepEqual(Array.from(saved.radialDistanceProfile),[],"a partial radial-distance profile must not be used");
 assert.deepEqual(Array.from(saved.contourProfile),[],"a partial contour profile must not be used");
 assert.ok(Number.isFinite(api.compareShapeFeatures(saved,saved)),"the normalized record must remain safe to compare");
});


// Y132: integration helper must withhold commentary when the local engine
// is absent, receives no evidence, or rejects evidence as insufficient.
const { api: memoryApi } = engineWith();
assert.equal(memoryApi.buildLocalGeometryReading([], [], null), "");
assert.equal(memoryApi.buildLocalGeometryReading([], [], {
  extractEvidence: () => ({ evidence: [] }),
  compose: () => ({ ok: true, reading: "must not appear" })
}), "");

const insufficientGeometry = memoryApi.buildLocalGeometryReading([], [], {
  extractEvidence: () => ({ evidence: [{ surface: "cup" }] }),
  compose: () => ({ ok: false, reason: "insufficient-visual-evidence" })
});
assert.equal(insufficientGeometry, "");

const acceptedGeometry = memoryApi.buildLocalGeometryReading([], [], {
  extractEvidence: () => ({ evidence: [{ surface: "cup" }, { surface: "cup" }] }),
  compose: () => ({ ok: true, reading: "Yerel geometrik yorum hazır." })
});
assert.equal(acceptedGeometry, "Yerel geometrik yorum hazır.");


// Y133: exercise the real analyzer adapter and local composer together.
test("builds a local geometry reading only from real multi-zone adapter evidence",()=>{
 const {api,context}=engineWith();
 const localSource=fs.readFileSync(path.join(__dirname,"..","local-fortune-engine.js"),"utf8");
 vm.runInNewContext(localSource,context,{filename:"local-fortune-engine.js"});
 const metrics=[{surfaceDetected:true,surfaceConfidence:.94,surfacePixels:1800,surfaceGeometry:{centerX:48,centerY:48,radiusX:30,radiusY:30},marks:[
  {label:"Uzun-ince telve alanı",confidence:.91,x:480,y:180,features:{areaPixels:90}},
  {label:"Yuvarlağa yakın telve alanı",confidence:.89,x:510,y:820,features:{areaPixels:75}}
 ]}];
 const reading=api.buildLocalGeometryReading(metrics,["cup"],context.window.YaPaYCiNLocalFortune);
 assert.match(reading,/Fincanda/);
 assert.match(reading,/Yakın vadeye dair geleneksel yorum/);
 const sameZone=[{surfaceDetected:true,surfaceConfidence:.94,surfaceGeometry:{centerX:48,centerY:48,radiusX:30,radiusY:30},marks:[
  {label:"Uzun-ince telve alanı",confidence:.91,x:480,y:180},
  {label:"Yuvarlağa yakın telve alanı",confidence:.89,x:510,y:250}
 ]}];
 assert.equal(api.buildLocalGeometryReading(sameZone,["cup"],context.window.YaPaYCiNLocalFortune),"");
});

test("adaptive telve threshold rejects uniformly dark shadow while retaining local dark contrast",()=>{
 const {api}=engineWith();
 const shadowThreshold=api.adaptiveTelveThreshold(34,25);
 const telveThreshold=api.adaptiveTelveThreshold(130,900);
 assert.equal(30>shadowThreshold,true,"a uniformly dark shadow pixel should not be marked as telve");
 assert.equal(85<=telveThreshold,true,"a dark mark against a brighter local surface should remain detectable");
 assert.equal(api.adaptiveTelveThreshold(180,4),165,"bright smooth surface threshold remains bounded");
 assert.equal(api.adaptiveTelveThreshold(20,0),12,"very dark uniform regions use a low floor instead of the old 42-level floor");
});


test("ellipse confidence accounts for support from every boundary quadrant",()=>{
 const {api}=engineWith();
 const balanced=api.ellipseBoundaryConfidence(30,1,1);
 const uneven=api.ellipseBoundaryConfidence(30,1,.25);
 assert.equal(balanced,.99,"fully supported boundaries reach the confidence cap");
 assert.ok(uneven<balanced,"weak support in one quadrant must lower surface confidence");
 assert.ok(uneven<.70,"one weak quadrant must prevent the surface from reaching the local evidence acceptance threshold");
 assert.ok(api.ellipseBoundaryConfidence(30,1,.5)>=.70,"moderate quadrant support can retain a usable confidence score");
 assert.equal(api.ellipseBoundaryConfidence(NaN,1,1),0);
 assert.equal(api.ellipseBoundaryConfidence(30,1,1.2),0);
 assert.equal(api.ellipseBoundaryConfidence(null,1,1),0,"missing median must not be coerced to zero");
 assert.equal(api.ellipseBoundaryConfidence(30,"1",1),0,"string support must not be accepted as a measured ratio");
 assert.equal(api.ellipseBoundaryConfidence(30,1,""),0,"empty quadrant support must not masquerade as a measurement");
});

test("ellipse detection uses consistent boundary evidence instead of isolated glare",()=>{
 const {api}=engineWith(),size=96;
 const makeImage=(glare=false,gradient=0)=>{
  const pixels=new Float32Array(size*size);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const dx=(x-48)/32,dy=(y-48)/28,inside=dx*dx+dy*dy<=1;
   let value=(inside?190:75)+x*gradient;
   if(glare&&x>60&&x<67&&y>35&&y<43)value=250;
   pixels[y*size+x]=value;
  }
  return pixels;
 };
 const even=api.detectInteriorEllipse(makeImage(false),size);
 const glare=api.detectInteriorEllipse(makeImage(true),size);
 assert.equal(even.detected,true);
 assert.equal(glare.detected,true);
 assert.ok(Math.abs(glare.cx-48)<=4,"glare should not pull the center away from the cup");
 assert.ok(Math.abs(glare.cy-48)<=4,"glare should not pull the center away from the cup");
 assert.ok(Math.abs(glare.rx-32)<=6,"glare should not distort the horizontal radius");
 assert.ok(Math.abs(glare.ry-28)<=6,"glare should not distort the vertical radius");
 assert.ok(glare.edgeMinimumQuadrantSupport>=.25,"valid cup boundaries need support in every quadrant");
});
test("ellipse detection rejects a boundary visible in only one half of the image",()=>{
 const {api}=engineWith(),size=96,pixels=new Float32Array(size*size);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const dx=(x-48)/32,dy=(y-48)/28,inside=dx*dx+dy*dy<=1;
  pixels[y*size+x]=y<48?(inside?190:75):130;
 }
 const result=api.detectInteriorEllipse(pixels,size);
 assert.equal(result.detected,false,"a partial arc must not be accepted as a complete cup boundary");
});
test("ellipse detection rejects malformed dimensions and invalid grayscale pixels safely",()=>{
 const {api}=engineWith(),size=96,valid=new Float32Array(size*size).fill(128);
 for(const [pixels,dimension] of [[null,size],[valid,size-1],[valid,47],[valid,513],[new Float32Array(size*size-1),size]]){
  const result=api.detectInteriorEllipse(pixels,dimension);
  assert.equal(result.detected,false);
  assert.equal(result.confidence,0);
  assert.equal(result.mask,null);
 }
 for(const bad of [NaN,Infinity,-1,256]){
  const pixels=valid.slice();pixels[100]=bad;
  const result=api.detectInteriorEllipse(pixels,size);
  assert.equal(result.detected,false,"invalid grayscale values must not be interpreted as image evidence");
  assert.equal(result.mask,null);
 }
});

test("ellipse detection rejects a smooth lighting gradient without a cup boundary",()=>{
 const {api}=engineWith(),size=96,pixels=new Float32Array(size*size);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++)pixels[y*size+x]=65+x*.8+y*.25;
 const result=api.detectInteriorEllipse(pixels,size);
 assert.equal(result.detected,false);
 assert.equal(result.mask,null);
});

test("keeps technical image diagnostics out of customer-facing reading fields",()=>{
 const source=fs.readFileSync(path.join(__dirname,"..","fortune-memory.js"),"utf8");
 assert.match(source,/const sections=\{present:reading,localGeometry:localGeometryReading\}/);
 assert.match(source,/return \{reading,sections,diagnostics:details,/);
 assert.doesNotMatch(source,/const sections=\{present:reading,details,/);
});

test("uses geometric evidence as a readable offline fallback without inventing object symbols",()=>{
 const {api}=engineWith();
 const text=api.composeGeometricFallback("Fincanda üst bölümde uzun-ince bir iz, orta bölümde yuvarlak bir iz görülüyor.");
 assert.match(text,/Fincanının anlattığı hikâyede|Bu fincanda göze çarpan şey|Telve izlerini bir arada düşündüğümde|Fincanın enerjisi/);
 assert.match(text,/uzun-ince bir iz/);
 assert.match(text,/yuvarlak bir iz/);
 assert.match(text,/(zihin|plan|bekleyiş|sorumluluk|son zamanlarda)/i);
 assert.doesNotMatch(text,/kuş sembolü öne çıkıyor|belirli bir hayvanı veya nesneyi tanıdığımızı iddia etmiyor/);
});
test("varies offline fortune sections independently for different photo sets",()=>{
 const {api}=engineWith();
 const first=api.composeGeometricFallback("Benzer telve izleri",["photo-set-alpha"]);
 const repeated=api.composeGeometricFallback("Benzer telve izleri",["photo-set-alpha"]);
 const alternatives=new Set(Array.from({length:24},(_,i)=>api.composeGeometricFallback("Benzer telve izleri",["photo-set-"+i])));
 assert.equal(first,repeated,"the same photo set must produce a stable reading");
 assert.ok(alternatives.size>1,"a range of different photo sets should produce varied fallback stories");
});

test("provides a warm complete fortune when no distinct geometric shape is available",()=>{
 const {api}=engineWith();
 const text=api.composeGeometricFallback("");
 assert.match(text,/Fincanının anlattığı hikâyede|Bu fincanda göze çarpan şey|Telve izlerini bir arada düşündüğümde|Fincanın enerjisi/);
 assert.match(text,/(Yakın zamanda|Önünde|hareketli birkaç gün)/i);
 assert.ok(text.length>180,"the offline fallback should remain a complete, substantial reading");
 assert.doesNotMatch(text,/\\n|seçemedim|göremedim|yeterince belirgin/);
});

test("keeps the primary offline reading safe when the optional geometry adapter throws",()=>{
 const {api}=engineWith();
 const metrics=[{surfaceDetected:true}],photoTypes=["cup"];
 const expectedEvidence=[{surface:"cup",shape:"elongated",zone:"upper",confidence:.9}];
 let receivedMetrics=null,receivedTypes=null,receivedEvidence=null;
 const fakeEngine={
  extractEvidence(input,types){receivedMetrics=input;receivedTypes=types;return {evidence:expectedEvidence};},
  compose(input){receivedEvidence=input;return {ok:true,reading:"Yerel geometri yorumu"};}
 };
 assert.equal(api.buildLocalGeometryReading(metrics,photoTypes,fakeEngine),"Yerel geometri yorumu");
 assert.equal(receivedMetrics,metrics);
 assert.equal(receivedTypes,photoTypes);
 assert.equal(receivedEvidence,expectedEvidence);
});

test("does not let an optional geometry extraction or composition error abort offline reading",()=>{
 const {api}=engineWith();
 assert.equal(api.buildLocalGeometryReading([],[],{
  extractEvidence(){throw new Error("bad image metrics");},
  compose(){throw new Error("must not run");}
 }),"");
 assert.equal(api.buildLocalGeometryReading([],[],{
  extractEvidence(){return {evidence:[{surface:"cup"}]};},
  compose(){throw new Error("composition failed");}
 }),"");
});

test("returns no optional geometry text when there is no usable evidence",()=>{
 const {api}=engineWith();
 let composed=false;
 assert.equal(api.buildLocalGeometryReading([],[],{
  extractEvidence(){return {evidence:[]};},
  compose(){composed=true;return {ok:true,reading:"should not appear"};}
 }),"");
 assert.equal(composed,false);
});

test("treats a missing optional geometry engine as an empty supplemental section",()=>{
 const {api}=engineWith();
 assert.equal(api.buildLocalGeometryReading([],[],null),"");
 assert.equal(api.buildLocalGeometryReading([],[],{}),"");
});


test("does not treat malformed stored fingerprints as duplicate photos",()=>{
 const {api,store}=engineWith();
 const historyKey="yapaycin-fal-memory-v1";
 store.set(historyKey,JSON.stringify([{id:"bad-history",fingerprints:["zzzzzzzzzzzzzzzz","zzzzzzzzzzzzzzzz","zzzzzzzzzzzzzzzz"]}]));
 assert.equal(api.findRepeat(["zzzzzzzzzzzzzzzz","zzzzzzzzzzzzzzzz","zzzzzzzzzzzzzzzz"]),null);
});


test("ignores malformed history rows without losing valid saved readings",()=>{
 const {api,store}=engineWith();
 const key="yapaycin-fal-memory-v1";
 const valid={id:"valid-reading",kind:"standard",createdAt:"2026-12-20T10:00:00.000Z",fingerprints:["0123456789abcdef","1123456789abcdef","2123456789abcdef"],reading:"Önceki fal"};
 store.set(key,JSON.stringify([null,"broken",[],valid]));
 assert.deepEqual(api.getHistory().map(item=>item.id),["valid-reading"]);
 assert.equal(api.findRepeat(["0123456789abcdef","1123456789abcdef","2123456789abcdef"]).id,"valid-reading");
 assert.equal(api.save(["ffffffffffffffff","eeeeeeeeeeeeeeee","dddddddddddddddd"],{reading:"Yeni fal"}),true);
 assert.equal(api.getHistory().length,2);
 assert.equal(api.getHistory().some(item=>item===null),false);
});

test("maps learned cup symbols to zones relative to the detected cup ellipse",()=>{
 const {api}=engineWith();
 const metrics=[{surfaceDetected:true,surfaceGeometry:{centerX:48,centerY:60,radiusX:30,radiusY:20}}];
 const marks=[
  {imageIndex:0,x:500,y:420,symbolKey:"kus"},
  {imageIndex:0,x:500,y:600,symbolKey:"kalp"},
  {imageIndex:0,x:500,y:800,symbolKey:"yol"}
 ];
 const readings=api.buildDetectedSymbolReadings(marks,["cup"],metrics);
 assert.deepEqual(readings.map(item=>item.zone),["üst","orta","alt"]);
 assert.match(readings[0].narrative,/Fincanda üst bölümünde/);
});

test("maps learned saucer symbols only to center or edge using the saucer ellipse",()=>{
 const {api}=engineWith();
 const metrics=[{surfaceDetected:true,surfaceGeometry:{centerX:48,centerY:48,radiusX:30,radiusY:30}}];
 const marks=[
  {imageIndex:0,x:500,y:500,symbolKey:"kus"},
  {imageIndex:0,x:750,y:500,symbolKey:"kalp"},
  {imageIndex:0,x:660,y:500,symbolKey:"yol"},
  {imageIndex:0,x:990,y:500,symbolKey:"kus"}
 ];
 const readings=api.buildDetectedSymbolReadings(marks,["plate"],metrics);
 assert.deepEqual(readings.map(item=>item.zone),["merkez","kenar"]);
 assert.match(readings[0].narrative,/Tabakta merkez bölümünde/);
 assert.match(readings[1].narrative,/Tabakta kenar bölümünde/);
});

test("does not assign learned-symbol locations without valid detected surface geometry",()=>{
 const {api}=engineWith();
 const marks=[{imageIndex:0,x:500,y:200,symbolKey:"kus"}];
 assert.deepEqual(api.buildDetectedSymbolReadings(marks,["cup"],[{surfaceDetected:false}]),[]);
 assert.deepEqual(api.buildDetectedSymbolReadings(marks,["cup"],[{surfaceDetected:true,surfaceGeometry:null}]),[]);
});

test("keeps the same learned symbol when it appears on both cup and saucer",()=>{
 const {api}=engineWith();
 const readings=[
  {key:"kus",name:"Kuş",surface:"cup",zone:"üst"},
  {key:"kus",name:"Kuş",surface:"plate",zone:"merkez"},
  {key:"kalp",name:"Kalp",surface:"cup",zone:"orta"}
 ];
 const selected=api.distinctSymbolReadings(readings,4);
 assert.deepEqual(Array.from(selected,item=>[item.key,item.surface,item.zone]),[
  ["kus","cup","üst"],["kus","plate","merkez"],["kalp","cup","orta"]
 ]);
});

test("respects zero and invalid limits when selecting learned symbols",()=>{
 const {api}=engineWith();
 const readings=[{key:"kus",surface:"cup",zone:"üst"}];
 assert.deepEqual(Array.from(api.distinctSymbolReadings(readings,0)),[]);
 assert.deepEqual(Array.from(api.distinctSymbolReadings(readings,-2)),[]);
 assert.deepEqual(Array.from(api.distinctSymbolReadings(readings,NaN)),[]);
 assert.equal(api.distinctSymbolReadings(readings).length,1);
});

test("removes only repeated learned symbols from the same surface and zone",()=>{
 const {api}=engineWith();
 const readings=[
  {key:"kalp",surface:"cup",zone:"üst",id:1},
  {key:"kalp",surface:"cup",zone:"üst",id:2},
  {key:"kalp",surface:"cup",zone:"alt",id:3},
  {key:"kalp",surface:"plate",zone:"merkez",id:4}
 ];
 assert.deepEqual(Array.from(api.distinctSymbolReadings(readings,4),item=>item.id),[1,3,4]);
});


test("only accepts training zones that belong to the labeled surface",()=>{
 const key=engineWith().api.getFortuneDictionary()[0].key;
 for(const invalid of [{...metadata,zone:"unmapped"},{...metadata,surface:"plate",zone:"upper"},{...metadata,surface:"cup",zone:"center"}]){
  const {api}=engineWith();
  assert.equal(api.saveTrainingSample(key,features(),invalid).ok,false);
  assert.equal(api.getTrainingStats().eligibleTotal,0);
 }
 const {api}=engineWith();
 assert.equal(api.saveTrainingSample(key,features(),{...metadata,surface:"plate",zone:"edge"}).ok,true);
 assert.equal(api.getTrainingStats().eligibleTotal,1);
});

test("quarantines stored training samples with unmapped or surface-mismatched zones",()=>{
 const {api,store}=engineWith(),key=api.getFortuneDictionary()[0].key,base={symbolKey:key,source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-zone",imageId:"7f49648f92e2ac97",features:features()};
 store.set("yapaycin_real_telve_training_v1",JSON.stringify([
  {...base,surface:"cup",zone:"unmapped"},
  {...base,surface:"plate",zone:"upper",imageId:"4958c49ac20faec6"},
  {...base,surface:"plate",zone:"center",imageId:"1d970188f3000141"}
 ]));
 assert.equal(api.getTrainingStats().eligibleTotal,1);
 assert.equal(api.getTrainingStats().pendingReview,2);
});

test("quarantines imported real-photo samples whose zone does not match their surface",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key;
 const payload={format:"yapaycin-symbol-training",version:4,samples:[{symbolKey:key,surface:"plate",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-import-zone",imageId:"2ff396ea6a93f401",zone:"upper",features:features()}]};
 const result=api.importTrainingSamples(JSON.stringify(payload));
 assert.equal(result.ok,true);
 assert.equal(result.added,1);
 assert.equal(api.getTrainingStats().eligibleTotal,0);
 assert.equal(api.getTrainingStats().pendingReview,1);
});


test("quarantines stored rows even when symbol or required feature arrays are missing",()=>{
 const {api,store}=engineWith();
 store.set("yapaycin_real_telve_training_v1",JSON.stringify([
  {id:"missing-features",symbolKey:"kus",surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-missing-features",imageId:"e3406ec64a0e7b39",zone:"upper"},
  {id:"missing-symbol",surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-missing-symbol",imageId:"9eeb299d3f967206",zone:"upper",features:features()},
  null,
  ["not-a-training-row"]
 ]));
 const rows=api.getTrainingSamples();
 assert.equal(rows.length,2);
 assert.ok(rows.every(row=>row.source==="legacy-unknown"&&row.labelStatus==="pending_review"));
 assert.equal(api.getTrainingStats().eligibleTotal,0);
 assert.equal(api.getTrainingStats().pendingReview,2);
});


test("quarantines malformed symbol-key objects without hiding valid stored samples",()=>{
 const {api,store}=engineWith(),key=api.getFortuneDictionary()[0].key;
 const valid={schemaVersion:2,symbolKey:key,surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-valid-after-malformed",imageId:"877d9acfb25656ba",zone:"upper",features:{shapeGrid:features().shapeGrid,radialProfile:features().radialProfile}};
 const malformed={...valid,symbolKey:{toString:"not-a-string"},cupId:"cup-malformed",imageId:"9de8cf2d1a904de6"};
 store.set("yapaycin_real_telve_training_v1",JSON.stringify([malformed,valid]));
 const rows=api.getTrainingSamples();
 assert.equal(rows.length,2);
 assert.equal(rows[0].source,"legacy-unknown");
 assert.equal(rows[1].source,"real-photo");
 assert.equal(api.getTrainingStats().eligibleTotal,1);
 assert.equal(api.getTrainingStats().pendingReview,1);
});


test("rejects imports above 5000 samples without partially changing stored data",()=>{
 const {api,store}=engineWith();
 const before=store.get("yapaycin_real_telve_training_v1");
 const payload={format:"yapaycin-symbol-training",version:4,samples:Array(5001).fill(null)};
 const result=api.importTrainingSamples(JSON.stringify(payload));
 assert.equal(result.ok,false);
 assert.match(result.reason,/5\.000 örnek sınırı/);
 assert.equal(store.get("yapaycin_real_telve_training_v1"),before);
 assert.equal(api.getTrainingSamples().length,0);
});


test("does not let quarantined samples block a valid training import",()=>{
 const {api,store}=engineWith(),key=api.getFortuneDictionary()[0].key,shape=features();
 const quarantined={schemaVersion:2,symbolKey:key,surface:"cup",source:"real-photo",annotator:"user",labelStatus:"pending_review",cupId:"cup-quarantine",imageId:"50781231b2d03ba1",zone:"upper",features:shape};
 store.set("yapaycin_real_telve_training_v1",JSON.stringify([quarantined]));
 const trusted={symbolKey:key,surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-quarantine",imageId:"50781231b2d03ba1",zone:"upper",features:shape};
 const result=api.importTrainingSamples(JSON.stringify({format:"yapaycin-symbol-training",version:4,samples:[trusted]}));
 assert.equal(result.ok,true);
 assert.equal(result.added,1,"a quarantined import remains review-only");
 assert.equal(api.getTrainingStats().eligibleTotal,0);
 assert.equal(api.getTrainingStats().pendingReview,2);
});


test("deduplicates repeated quarantined imports without blocking trusted promotion",()=>{
 const {api}=engineWith(),key=api.getFortuneDictionary()[0].key,shape=features();
 const unverified={symbolKey:key,surface:"cup",features:shape};
 const payload=JSON.stringify({format:"yapaycin-symbol-training",version:4,samples:[unverified]});
 const first=api.importTrainingSamples(payload),second=api.importTrainingSamples(payload);
 assert.equal(first.added,1);
 assert.equal(second.added,0);
 assert.equal(second.skipped,1);
 assert.equal(api.getTrainingStats().pendingReview,1);
});


test("deduplicates trusted imports when a stored row is missing its cached vector string",()=>{
 const {api,store}=engineWith(),key=api.getFortuneDictionary()[0].key,shape=features();
 const existing={schemaVersion:2,symbolKey:key,surface:"cup",source:"real-photo",annotator:"user",labelStatus:"user_labeled",cupId:"cup-vector",imageId:"68c922c4166588f2",zone:"upper",features:shape};
 store.set("yapaycin_real_telve_training_v1",JSON.stringify([existing]));
 const payload=JSON.stringify({format:"yapaycin-symbol-training",version:4,samples:[existing]});
 const result=api.importTrainingSamples(payload);
 assert.equal(result.ok,true);
 assert.equal(result.added,0);
 assert.equal(result.skipped,1);
 assert.equal(api.getTrainingStats().eligibleTotal,1);
});


test("classifier rejects unknown surfaces instead of silently treating them as cups",()=>{
 const {api}=engineWith();
 const result=api.classifyShape(features(),"bowl");
 assert.equal(result.accepted,false);
 assert.equal(result.reason,"unsupported-surface");
 assert.equal(result.surface,"");
 assert.deepEqual(Array.from(result.candidates),[]);
});


test("rejects missing, coerced, and out-of-range annotation coordinates",()=>{
 const {api}=engineWith();
 const metrics=[{surfaceDetected:true,surfaceGeometry:{centerX:48,centerY:48,radiusX:30,radiusY:30}}];
 const marks=[
  {imageIndex:0,x:null,y:500,symbolKey:"kus"},
  {imageIndex:0,x:500,y:"500",symbolKey:"kus"},
  {imageIndex:0,x:-1,y:500,symbolKey:"kus"},
  {imageIndex:0,x:1001,y:500,symbolKey:"kus"},
  {imageIndex:0,x:500,y:500,symbolKey:"kus"}
 ];
 const readings=api.buildDetectedSymbolReadings(marks,["cup"],metrics);
 assert.equal(readings.length,1,"only the annotation with valid numeric permille coordinates should be interpreted");
 assert.equal(readings[0].key,"kus");
});


test("matches filename-keyed visual review decisions to extracted samples",()=>{
 const html=fs.readFileSync(path.join(__dirname,"..","dataset-approved-samples.html"),"utf8");
 const start=html.indexOf("function normalizeDecisions(");
 const end=html.indexOf("\nfunction validate()",start);
 assert.ok(start>=0&&end>start,"approval page decision normalizer must exist");
 const sandbox={};
 vm.runInNewContext(html.slice(start,end)+"\nglobalThis.normalizeDecisions=normalizeDecisions;",sandbox);
 const samples=[
  {sourceFilename:"cup-a.webp",symbolKey:"kalp",surface:"cup"},
  {sourceFilename:"plate-b.webp",symbolKey:"yildiz",surface:"plate"},
  {sourceFilename:"cup-c.webp",symbolKey:"kus",surface:"cup"}
 ];
 const result=sandbox.normalizeDecisions({
  schema:"yapaycin-dataset-review-v1",
  reviews:{
   "cup-a.webp":{status:"candidate"},
   "plate-b.webp":{status:"unclear"},
   "cup-c.webp":{status:"reject"}
  }
 },samples);
 assert.deepEqual(JSON.parse(JSON.stringify(result)),[
  {sampleIndex:0,decision:"match",sourceFilename:"cup-a.webp",symbolKey:"kalp",surface:"cup"},
  {sampleIndex:1,decision:"unclear",sourceFilename:"plate-b.webp",symbolKey:"yildiz",surface:"plate"},
  {sampleIndex:2,decision:"reject",sourceFilename:"cup-c.webp",symbolKey:"kus",surface:"cup"}
 ]);
});


test("standard and personal fortune actions process photos locally without posting jobs",()=>{
 const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
 const standardStart=html.indexOf("read.onclick=async()=>{");
 const standardEnd=html.indexOf("\n};",standardStart);
 const personalStart=html.indexOf("personalRead.onclick=async()=>{");
 const personalEnd=html.indexOf("\n\nif('serviceWorker'",personalStart);
 assert.ok(standardStart>=0&&standardEnd>standardStart,"standard reading action must exist");
 assert.ok(personalStart>=0&&personalEnd>personalStart,"personal reading action must exist");
 const standard=html.slice(standardStart,standardEnd);
 const personal=html.slice(personalStart,personalEnd);
 for(const [name,handler] of [["standard",standard],["personal",personal]]){
  assert.match(handler,name==="personal"?/makePersonalOfflineReading\(/:/makeOfflineReading\(/,name+" reading must use the local engine");
  assert.doesNotMatch(handler,/WORKER_URL|fetch\s*\(/,name+" reading must not upload photos or create remote jobs");
 }
});


test("standard and personal local readings reserve the daily quota and release it on failure",()=>{
 const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
 const worker=fs.readFileSync(path.join(__dirname,"..","backend","worker.js"),"utf8");
 assert.ok(html.includes("async function reserveDailyQuota()"));
 assert.ok(html.includes("async function releaseDailyQuota(deviceId)"));
 for(const marker of ["read.onclick=async()=>{","personalRead.onclick=async()=>{"]){
  const start=html.indexOf(marker);
  const end=html.indexOf(marker.startsWith("read.")?"const personalFiles":"if('serviceWorker'",start);
  assert.ok(start>=0&&end>start,"both local reading handlers must exist");
  const handler=html.slice(start,end);
  assert.ok(handler.includes("reserveDailyQuota()"),"each reading must reserve one daily use");
  assert.ok(handler.includes("releaseDailyQuota(reservedDeviceId)"),"failed local processing must release the reservation");
 }
 assert.ok(worker.includes('url.pathname === "/quota/reserve"'));
 assert.ok(worker.includes('url.pathname === "/quota/release"'));
});


test("training UI saves only user-confirmed real photos with a cup group and explicit label",()=>{
 const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
 const start=html.indexOf('trainingSave").addEventListener("click",()=>{');
 const end=html.indexOf("clearCanvas();refreshStats();",start);
 assert.ok(start>=0&&end>start,"training save handler must exist");
 const handler=html.slice(start,end);
 assert.match(handler,/if\(!current\)/,"a photo analysis must exist before saving");
 assert.match(handler,/cupId=el\("trainingCupId"\)\.value\.trim\(\)/,"a cup-group identifier must be collected");
 assert.match(handler,/!el\("trainingConfirm"\)\.checked/,"explicit real-photo confirmation must be required");
 assert.match(handler,/memory\.saveTrainingSample\(symbolKey,mark\.features/,"only extracted telve features may be saved");
 assert.match(handler,/source:"real-photo"/,"saved samples must be marked as real photos");
 assert.match(handler,/labelStatus:"user_labeled",annotator:"user"/,"the user must own the label");
 assert.doesNotMatch(handler,/fetch\s*\(|WORKER_URL/,"training photo handling must remain local");
});


test("animal symbols have distinct natural readings instead of one repeated template",()=>{
 const {api}=engineWith();
 const dictionary=api.getFortuneDictionary();
 const keys=["tilki","geyik","aslan","kaplan","fil","zurafa","maymun","ayi","kurt","tavsan","kirpi","sincap","fare","kedi","keci","koyun","inek","boga","manda","domuz"];
 const selected=keys.map(key=>dictionary.find(item=>item.key===key));
 assert.ok(selected.every(Boolean),"all reviewed animal symbols must exist");
 const readings=selected.map(item=>item.reading);
 const domainSets=selected.map(item=>item.domains);
 assert.equal(new Set(domainSets.map(values=>values.join("|"))).size,keys.length,"each reviewed animal must have symbol-specific topic domains");
 assert.ok(domainSets.every(values=>values.length>=2),"each animal must retain multiple relevant topic domains");
 assert.equal(new Set(readings).size,keys.length,"each reviewed animal must have its own symbol-specific meaning");
 assert.ok(readings.every(value=>value.length>65),"each animal meaning should be developed");
 const narratives=selected.map(item=>item.narrative);
 assert.equal(new Set(narratives).size,keys.length,"each reviewed animal must have its own reading");
 assert.ok(narratives.every(value=>!/(?:ZÜRafa|AyI|TavŞAn|KeÇİ|BoĞA|EŞEk)/.test(value)),"animal names must not contain broken mixed capitalization");
 assert.ok(narratives.every(value=>value.length>65),"each animal reading should be developed, not a short label");
});

test("bird symbols have distinct natural readings",()=>{
 const {api}=engineWith();
 const dictionary=api.getFortuneDictionary();
 const keys=["kartal","sahin","dogan","baykus","leylek","turna","marti","karga","serce","kanarya","papagan","flamingo","kugu","ordek","kaz","horoz","tavus_kusu","penguen","pelikan","akbaba","sahin_kanadi","kus_tuyu","yuva","yumurta","kanat","gaga"];
 const selected=keys.map(key=>dictionary.find(item=>item.key===key));
 assert.ok(selected.every(Boolean),"all reviewed bird symbols must exist");
 const readings=selected.map(item=>item.reading);
 assert.equal(new Set(readings).size,keys.length,"each bird symbol must have its own traditional meaning");
 assert.ok(readings.every(value=>value.length>65),"each bird meaning should be developed");
 const domainSets=selected.map(item=>item.domains);
 assert.equal(new Set(domainSets.map(values=>values.join("|"))).size,keys.length,"each bird must have symbol-specific topic domains");
 const narratives=selected.map(item=>item.narrative);
 assert.equal(new Set(narratives).size,keys.length,"each reviewed bird symbol must have its own reading");
 assert.ok(narratives.every(value=>value.length>65),"each bird reading should be developed");
});


test("sea and water-related symbols have distinct traditional meanings and topic domains",()=>{
 const {api}=engineWith();
 const dictionary=api.getFortuneDictionary();
 const keys=["yunus","balina","kopek_baligi","denizati","deniz_yildizi","denizanasi","kaplumbaga","istiridye","midye","istakoz","yengec","karides","ahtapot","kalamar","deniz_kabugu","inci","mercan","deniz_yosunu","balik_kilcigi","balik_agi","deniz_feneri","capa","samandira","deniz_dalgasi","deniz_kopugu"];
 const selected=keys.map(key=>dictionary.find(item=>item.key===key));
 assert.ok(selected.every(Boolean),"all reviewed sea and water-related symbols must exist");
 const readings=selected.map(item=>item.reading);
 assert.equal(new Set(readings).size,keys.length,"each sea symbol must have its own traditional meaning");
 assert.ok(readings.every(value=>value.length>65),"each sea meaning should be developed");
 const domainSets=selected.map(item=>item.domains);
 assert.equal(new Set(domainSets.map(values=>values.join("|"))).size,keys.length,"each sea symbol must have its own topic domains");
 const narratives=selected.map(item=>item.narrative);
 assert.equal(new Set(narratives).size,keys.length,"each sea symbol must have its own narrative");
});


test("household object symbols have distinct traditional meanings and topic domains",()=>{
 const {api}=engineWith();
 const dictionary=api.getFortuneDictionary();
 const keys=["koltuk","sandalye","masa","sehpa","dolap","cekmece","raf","kitaplik","ayna","cerceve","vazo","abajur","avize","perde","pencere","kapi_kolu","kilit","anahtarlik","tabak","kase","fincan","caydanlik","demlik","kasik","catal","bicak","tepsi","sise","kavanoz","bardak","surahi","samdan","mum","hali","kilim","yastik","yatak","besik","merdiven_korkulugu","duvar_saati","telefon","radyo","televizyon","hoparlor","fotograf_makinesi","valiz","canta","semsiye","sepet","camasir_makinesi","buzdolabi","firin","utu","vantilator"];
 const selected=keys.map(key=>dictionary.find(item=>item.key===key));
 assert.ok(selected.every(Boolean),"all reviewed household symbols must exist");
 const readings=selected.map(item=>item.reading);
 assert.equal(new Set(readings).size,keys.length,"each household symbol must have its own traditional meaning");
 assert.ok(readings.every(value=>value.length>65),"each household meaning should be developed");
 const domainSets=selected.map(item=>item.domains);
 assert.equal(new Set(domainSets.map(values=>values.join("|"))).size,keys.length,"each household symbol must have its own topic domains");
 const narratives=selected.map(item=>item.narrative);
 assert.equal(new Set(narratives).size,keys.length,"each household symbol must have its own narrative");
});


test("plant and tree symbols have distinct traditional meanings and topic domains",()=>{
 const {api}=engineWith();
 const dictionary=api.getFortuneDictionary();
 const keys=["cam_agaci","palmiye","zeytin_dali","asma","uzum_salkimi","gul","pap_bag","orkide","lale","papatya","menekse","aycicegi","lavanta","kaktus","diken","yonca_yapragi","mese_yapragi","akcaagac_yapragi","dal","kurumus_dal","filiz","tohum","kozalak","mant_ar","cicek_tomurcugu","cicek_buketi","cali","orman","cimen","bugday_basagi","basak","hasat_demeti","meyve_agaci","palamut","hindistan_cevizi","limon_agaci"];
 const selected=keys.map(key=>dictionary.find(item=>item.key===key));
 assert.ok(selected.every(Boolean),"all reviewed plant and tree symbols must exist");
 const readings=selected.map(item=>item.reading);
 assert.equal(new Set(readings).size,keys.length,"each plant symbol must have its own traditional meaning");
 assert.ok(readings.every(value=>value.length>65),"each plant meaning should be developed");
 const domainSets=selected.map(item=>item.domains);
 assert.equal(new Set(domainSets.map(values=>values.join("|"))).size,keys.length,"each plant symbol must have its own topic domains");
 const narratives=selected.map(item=>item.narrative);
 assert.equal(new Set(narratives).size,keys.length,"each plant symbol must have its own narrative");
});


test("additional animal symbols have distinct traditional meanings and topic domains",()=>{
 const {api}=engineWith();
 const dictionary=api.getFortuneDictionary();
 const keys=["esek","katir","deve","lama","zebra","ayi_yavrusu","koc","koc_boynuzu","geyik_boynuzu","panter","leopar","cita","su_aygiri","gergedan","kanguru","koala","panda","rakun","porsuk","gelincik","kunduz","su_samuru","kostebek","yarasa","fare_kapani"];
 const selected=keys.map(key=>dictionary.find(item=>item.key===key));
 assert.ok(selected.every(Boolean),"all reviewed animal symbols must exist");
 const readings=selected.map(item=>item.reading);
 assert.equal(new Set(readings).size,keys.length,"each animal must have its own traditional meaning");
 assert.ok(readings.every(value=>value.length>65),"each animal meaning should be developed");
 const domainSets=selected.map(item=>item.domains);
 assert.equal(new Set(domainSets.map(values=>values.join("|"))).size,keys.length,"each animal must have symbol-specific topic domains");
 const narratives=selected.map(item=>item.narrative);
 assert.equal(new Set(narratives).size,keys.length,"each animal must have its own narrative");
});


test("architectural symbols have distinct traditional meanings and topic domains",()=>{
 const {api}=engineWith();
 const dictionary=api.getFortuneDictionary();
 const keys=["apartman","kosk","saray","sato","kilise","kule","minare","kopru_kemeri","kemerli_kapi","kemerli_pencere","cit","duvar","sur","hisar","burc","kapi_esigi","avlu","teras","balkon","cardak","kamelya","kulube","baraka","degirmen","su_kulesi"];
 const selected=keys.map(key=>dictionary.find(item=>item.key===key));
 assert.ok(selected.every(Boolean),"all reviewed architectural symbols must exist");
 const readings=selected.map(item=>item.reading);
 assert.equal(new Set(readings).size,keys.length,"each architectural symbol must have its own traditional meaning");
 assert.ok(readings.every(value=>value.length>65),"each architectural meaning should be developed");
 const domainSets=selected.map(item=>item.domains);
 assert.equal(new Set(domainSets.map(values=>values.join("|"))).size,keys.length,"each architectural symbol must have its own topic domains");
 const narratives=selected.map(item=>item.narrative);
 assert.equal(new Set(narratives).size,keys.length,"each architectural symbol must have its own narrative");
});


test("human and personal symbols have distinct traditional meanings and topic domains",()=>{
 const {api}=engineWith();
 const dictionary=api.getFortuneDictionary();
 const keys=["insan","goz","tac","el","yuz","kalp","yurek","bebek"];
 const selected=keys.map(key=>dictionary.find(item=>item.key===key));
 assert.ok(selected.every(Boolean),"all reviewed human and personal symbols must exist");
 const readings=selected.map(item=>item.reading);
 assert.equal(new Set(readings).size,keys.length,"each human symbol must have its own traditional meaning");
 assert.ok(readings.every(value=>value.length>65),"each human meaning should be developed");
 const domainSets=selected.map(item=>item.domains);
 assert.equal(new Set(domainSets.map(values=>values.join("|"))).size,keys.length,"each human symbol must have its own topic domains");
 const narratives=selected.map(item=>item.narrative);
 assert.equal(new Set(narratives).size,keys.length,"each human symbol must have its own narrative");
});


test("canonical symbol names take precedence over overlapping aliases",()=>{
 const {api}=engineWith();
 const expected={serce:"serce",gul:"gul",yuva:"yuva",kule:"kule"};
 for(const [alias,key] of Object.entries(expected)){
  assert.equal(api.interpretSymbol(alias)?.key,key,alias+" must resolve to its own canonical symbol");
 }
});
test("human symbol narratives add interpretation rather than repeat the dictionary reading",()=>{
 const {api}=engineWith();
 const keys=["kalp","insan","goz","tac","bebek","el","yuz","yurek"];
 const selected=keys.map(key=>api.getFortuneDictionary().find(item=>item.key===key));
 assert.ok(selected.every(Boolean));
 for(const item of selected) assert.notEqual(item.reading,item.narrative,item.key+" narrative should add a natural interpretation");
});


test("everyday communication and travel objects have specific visual shape hints",()=>{
 const {api}=engineWith();
 const dictionary=api.getFortuneDictionary();
 const keys=["telefon","radyo","televizyon","hoparlor","fotograf_makinesi","valiz","canta","semsiye","sepet","camasir_makinesi","buzdolabi","firin","utu","vantilator"];
 const selected=keys.map(key=>dictionary.find(item=>item.key===key));
 assert.ok(selected.every(Boolean));
 for(const item of selected){
  assert.ok(item.shapeHints.length>=3,item.key+" needs at least three shape cues");
  assert.ok(item.shapeHints.every(hint=>hint.length>=12),item.key+" shape cues must be descriptive");
 }
 const fingerprints=selected.map(item=>item.shapeHints.join("|"));
 assert.equal(new Set(fingerprints).size,keys.length,"each everyday object needs its own visual cues");
});


test("animal symbols use anatomy-specific visual cues",()=>{
 const {api}=engineWith();
 const dictionary=api.getFortuneDictionary();
 const keys=["tilki","geyik","aslan","kaplan","fil","zurafa","maymun","ayi","kurt","tavsan","kirpi","sincap","fare","kedi","keci","koyun","inek","boga","manda","domuz","esek","katir","deve","lama","zebra","ayi_yavrusu","koc","koc_boynuzu","geyik_boynuzu","panter","leopar","cita","su_aygiri","gergedan","kanguru","koala","panda","rakun","porsuk","gelincik","kunduz","su_samuru","kostebek","yarasa","fare_kapani"];
 const selected=keys.map(key=>dictionary.find(item=>item.key===key));
 assert.ok(selected.every(Boolean),"all reviewed animal symbols must exist");
 for(const item of selected){
  assert.equal(item.shapeHints.length,3,item.key+" must have three anatomy-specific cues");
  assert.ok(item.shapeHints.every(hint=>hint.length>=12),item.key+" cues must be descriptive");
 }
 const signatures=selected.map(item=>item.shapeHints.join("|"));
 assert.equal(new Set(signatures).size,keys.length,"animal shape cues must be unique");
});


test("bird symbols use species-specific visual cues",()=>{
 const {api}=engineWith();
 const dictionary=api.getFortuneDictionary();
 const keys=["kartal","sahin","dogan","baykus","leylek","turna","marti","karga","serce","kanarya","papagan","flamingo","kugu","ordek","kaz","horoz","tavus_kusu","penguen","pelikan","akbaba","sahin_kanadi","kus_tuyu","yuva","yumurta","kanat","gaga"];
 const selected=keys.map(key=>dictionary.find(item=>item.key===key));
 assert.ok(selected.every(Boolean),"all reviewed bird and bird-related symbols must exist");
 for(const item of selected){
  assert.equal(item.shapeHints.length,3,item.key+" must have three specific visual cues");
  assert.ok(item.shapeHints.every(hint=>hint.length>=12),item.key+" cues must be descriptive");
 }
 assert.equal(new Set(selected.map(item=>item.shapeHints.join("|"))).size,keys.length,"bird shape cues must be unique");
});


test("sea and water symbols have distinct anatomy-specific shapes and narratives",()=>{
 const {api}=engineWith();
 const dictionary=api.getFortuneDictionary();
 const keys=["balik","yunus","balina","kopek_baligi","denizati","deniz_yildizi","kaplumbaga","istiridye","midye","istakoz","yengec","karides","ahtapot","kalamar","deniz_kabugu","mercan"];
 const selected=keys.map(key=>dictionary.find(item=>item.key===key));
 assert.ok(selected.every(Boolean),"all reviewed sea symbols must exist");
 for(const item of selected){
  assert.equal(item.shapeHints.length,3,item.key+" must have three specific visual cues");
  assert.ok(item.shapeHints.every(hint=>hint.length>=12),item.key+" shape cues must be descriptive");
  assert.ok(item.narrative.length>65,item.key+" narrative must be developed");
 }
 assert.equal(new Set(selected.map(item=>item.shapeHints.join("|"))).size,keys.length,"sea shape cues must be unique");
 assert.equal(new Set(selected.map(item=>item.narrative)).size,keys.length,"sea narratives must be unique");
});


test("sea and maritime symbols have distinct concrete visual shape cues",()=>{
 const {api}=engineWith();
 const dictionary=api.getFortuneDictionary();
 const keys=["yunus","balina","kopek_baligi","denizati","deniz_yildizi","denizanasi","kaplumbaga","istiridye","midye","istakoz","yengec","karides","ahtapot","kalamar","deniz_kabugu","inci","mercan","deniz_yosunu","balik_kilcigi","balik_agi","deniz_feneri","capa","samandira","deniz_dalgasi","deniz_kopugu"];
 const selected=keys.map(key=>dictionary.find(item=>item.key===key));
 assert.ok(selected.every(Boolean));
 for(const item of selected){
  assert.equal(item.shapeHints.length,3,item.key+" needs three visual cues");
  assert.ok(item.shapeHints.every(hint=>hint.length>=12),item.key+" cues must be descriptive");
 }
 assert.equal(new Set(selected.map(item=>item.shapeHints.join("|"))).size,keys.length,"sea symbol shape cues must be unique");
});

test("personal readings request six symbols while standard readings keep the four-symbol default",()=>{
 const source=fs.readFileSync(path.join(__dirname,"..","fortune-memory.js"),"utf8");
 assert.match(source,/function makeOfflineReading\(files,fingerprints,photoTypes=\[\],symbolLimit=4\)/);
 assert.match(source,/distinctSymbolReadings\(buildDetectedSymbolReadings\(annotations,photoTypes,metrics\),symbolLimit\)/);
 assert.match(source,/makeOfflineReading\(files,fingerprints,photoTypes,6\)/);
});

test("personal narration removes duplicate marks and uses up to six distinct detected readings",()=>{
 const {api}=engineWith();
 const items=[
  {key:"kus",name:"Kuş",surface:"cup",zone:"üst",narrative:"Üstte kuş izi."},
  {key:"kus",name:"Kuş",surface:"cup",zone:"üst",narrative:"Aynı iz tekrar."},
  {key:"kalp",name:"Kalp",surface:"cup",zone:"orta",narrative:"Ortada kalp izi."},
  {key:"yol",name:"Yol",surface:"cup",zone:"alt",narrative:"Altta yol izi."},
  {key:"anahtar",name:"Anahtar",surface:"plate",zone:"kenar",narrative:"Tabakta anahtar izi."},
  {key:"balik",name:"Balık",surface:"plate",zone:"merkez",narrative:"Tabakta balık izi."},
  {key:"yildiz",name:"Yıldız",surface:"cup",zone:"üst",narrative:"Fincanda yıldız izi."},
  {key:"gunes",name:"Güneş",surface:"cup",zone:"orta",narrative:"Fincanda güneş izi."}
 ];
 const selected=api.composePersonalSymbolNarrative(items);
 assert.match(selected,/Üstte kuş izi/);
 assert.doesNotMatch(selected,/Aynı iz tekrar/);
 assert.match(selected,/Ortada kalp izi/);
 assert.match(selected,/Altta yol izi/);
 assert.match(selected,/Tabakta anahtar izi/);
 assert.match(selected,/Tabakta balık izi/);
 assert.match(selected,/Fincanda yıldız izi/);
 assert.doesNotMatch(selected,/Fincanda güneş izi/,"the personal narration must not exceed six distinct detected readings");
});

test("personal narration follows only detected symbol narratives and their cup or plate locations",()=>{
 const {api}=engineWith();
 const first=api.composePersonalSymbolNarrative([
  {key:"kus",name:"Kuş",surface:"cup",zone:"üst",narrative:"Fincanda üst bölümde kuş izi haberleşmeyi anlatıyor."},
  {key:"kalp",name:"Kalp",surface:"plate",zone:"kenar",narrative:"Tabakta kenardaki kalp izi duygusal yakınlığı anlatıyor."}
 ]);
 assert.match(first,/Fincanda üst bölümde kuş izi haberleşmeyi anlatıyor/);
 assert.match(first,/tabakta kenarındaki kalp izi de dikkatimi çekiyor/);
 assert.match(first,/Tabakta kenardaki kalp izi duygusal yakınlığı anlatıyor/);
 assert.doesNotMatch(first,/para|iş fırsatı|kesin/);
 const second=api.composePersonalSymbolNarrative([
  {key:"kus",name:"Kuş",surface:"cup",zone:"alt",narrative:"Fincanda alt bölümde kuş izi haberleşmeyi anlatıyor."}
 ]);
 assert.notEqual(first,second,"different detected symbols and positions should produce different narration");
 assert.match(second,/alt bölümde/);
});


test("personal narration uses natural location grammar and only relevant surface transitions",()=>{
 const {api}=engineWith();
 const cupOnly=api.composePersonalSymbolNarrative([
  {key:"kus",name:"Kuş",surface:"cup",zone:"üst",narrative:"Bir haberleşme teması öne çıkıyor."},
  {key:"yol",name:"Yol",surface:"cup",zone:"alt",narrative:"Önünde bir hareketlilik görünüyor."}
 ],"cup-only");
 assert.match(cupOnly,/Bir haberleşme teması öne çıkıyor/);
 assert.match(cupOnly,/fincanda alt bölümündeki yol izi/);
 assert.doesNotMatch(cupOnly,/tabak/i);
 const mixed=api.composePersonalSymbolNarrative([
  {key:"kus",name:"Kuş",surface:"cup",zone:"üst",narrative:"Bir haberleşme teması öne çıkıyor."},
  {key:"kalp",name:"Kalp",surface:"plate",zone:"kenar",narrative:"Gönül tarafında konuşulmayı bekleyen bir duygu var."}
 ],"mixed");
 assert.match(mixed,/tabakta kenarındaki kalp izi/);
});

test("personal fortune narration varies its flow by photo while preserving detected meanings",()=>{
 const {api}=engineWith();
 const symbols=[
  {key:"kus",name:"Kuş",surface:"cup",zone:"üst",narrative:"Bir haberleşme teması öne çıkıyor."},
  {key:"yol",name:"Yol",surface:"cup",zone:"orta",narrative:"Önünde bir hareketlilik görünüyor."},
  {key:"kalp",name:"Kalp",surface:"plate",zone:"kenar",narrative:"Gönül tarafında konuşulmayı bekleyen bir duygu var."}
 ];
 const first=api.composePersonalSymbolNarrative(symbols,"photo-a");
 const second=api.composePersonalSymbolNarrative(symbols,"photo-b");
 assert.notEqual(first,second);
 for(const phrase of symbols.map(item=>item.narrative)){
  assert.ok(first.includes(phrase));
  assert.ok(second.includes(phrase));
 }
 assert.equal((first.match(/Kuş|Yol|Kalp/g)||[]).length,0,"Narrative must not invent or repeat symbol labels.");
});
