import test from 'node:test';import assert from 'node:assert/strict';import {JSDOM} from 'jsdom';import {terrainMapUV,renderTerrainMap} from '../terrain-map.mjs';
const origin=[14.822584,50.290909],bounds={west:14,east:15,north:51,south:50};
test('map texture coordinates preserve geographic corners and north-up orientation',()=>{const nw=terrainMapUV([14,51],bounds),se=terrainMapUV([15,50],bounds);assert.deepEqual(nw,[0,1]);assert.deepEqual(se,[1,0]);const north=terrainMapUV([14.5,50.8],bounds),south=terrainMapUV([14.5,50.2],bounds);assert.ok(Math.abs(north[0]-.5)<1e-12);assert.ok(north[1]>south[1]);assert.throws(()=>terrainMapUV(origin,{...bounds,east:14}));});
function setup(mode='idle'){const dom=new JSDOM('<body></body>');let options,removed=0,copied=0;dom.window.HTMLCanvasElement.prototype.getContext=function(){return {drawImage(){copied++;},getImageData(){return {data:new Uint8ClampedArray([1,2,3,255])};}};};class MapMock{constructor(value){options=value;this.canvas=dom.window.document.createElement('canvas');this.canvas.width=this.canvas.height=1024;}on(event,fn){if(event===mode)queueMicrotask(()=>fn(mode==='error'?{error:Error('offline')}:{}));}getCanvas(){return this.canvas;}getBounds(){return {getWest:()=>14,getEast:()=>15,getNorth:()=>51,getSouth:()=>50};}remove(){removed++;}}return {dom,MapMock,get options(){return options;},get removed(){return removed;},get copied(){return copied;}};}
test('our licensed map style is rendered once and copied before freeing its offscreen map',async()=>{const env=setup(),style={version:8,sources:{},layers:[]};const result=await renderTerrainMap({origin,radius:40000,style,signal:new AbortController().signal,MapClass:env.MapMock,documentRef:env.dom.window.document,size:1024});assert.deepEqual(result.bounds,bounds);assert.equal(result.canvas.width,1024);assert.equal(env.options.preserveDrawingBuffer,true);assert.equal(env.options.pitch,0);assert.equal(env.options.bearing,0);assert.equal(env.options.pixelRatio,1);assert.notEqual(env.options.style,style);assert.equal(env.copied,1);assert.equal(env.removed,1);assert.equal(env.dom.window.document.body.children.length,0);env.dom.window.close();});
test('map render failure and timeouts clean up instead of pretending a map was loaded',async()=>{for(const mode of ['error','never']){const env=setup(mode);await assert.rejects(()=>renderTerrainMap({origin,radius:40000,style:{},signal:new AbortController().signal,MapClass:env.MapMock,documentRef:env.dom.window.document,timeoutMs:10}),mode==='error'?/offline/:/limit/);assert.equal(env.removed,1);assert.equal(env.dom.window.document.body.children.length,0);env.dom.window.close();}});
test('aborting a map render releases its GPU owner and offscreen container',async()=>{const env=setup('never'),controller=new AbortController();const promise=renderTerrainMap({origin,radius:40000,style:{},signal:controller.signal,MapClass:env.MapMock,documentRef:env.dom.window.document});controller.abort();await assert.rejects(promise,e=>e.name==='AbortError');assert.equal(env.removed,1);assert.equal(env.dom.window.document.body.children.length,0);env.dom.window.close();});

test('orthophoto detail is bounded to three nested extents and uses the verified Czech service',async()=>{
 const {renderLandscapeMaps,ORTHO_STYLE}=await import('../terrain-map.mjs'),env=setup();
 const levels=await renderLandscapeMaps({origin,radius:40000,signal:new AbortController().signal,MapClass:env.MapMock,documentRef:env.dom.window.document,size:1024},{render:renderTerrainMap});
 assert.deepEqual(levels.map(l=>l.radius),[40000,8000,1000]);assert.equal(env.removed,3);assert.equal(env.dom.window.document.body.children.length,0);
 assert.equal(ORTHO_STYLE.sources.ortho.tileSize,256);assert.ok(ORTHO_STYLE.sources.ortho.tiles[0].endsWith("ORTOFOTO_WM/MapServer/tile/{z}/{y}/{x}"));assert.match(ORTHO_STYLE.sources.ortho.attribution,/CC BY 4.0/);env.dom.window.close();
});

test('each arbitrary observer gets freshly centred orthophoto extents at every detail level',async()=>{
 const {renderLandscapeMaps}=await import('../terrain-map.mjs');
 const places=[[14.822584,50.290909],[14.7,50.4],[13.93,50.55]];
 const extents=[];for(const point of places){const env=setup();await renderLandscapeMaps({origin:point,radius:20000,signal:new AbortController().signal,MapClass:env.MapMock,documentRef:env.dom.window.document,size:1024},{render:renderTerrainMap});const b=env.options.bounds;assert.ok(b[0][0]<point[0]&&b[1][0]>point[0]);assert.ok(b[0][1]<point[1]&&b[1][1]>point[1]);extents.push(b);assert.equal(env.removed,3);env.dom.window.close();}
 assert.notDeepEqual(extents[0],extents[1]);assert.notDeepEqual(extents[1],extents[2]);
});

test('direct orthophoto export is square, centred on the pin and georeferenced independently of MapLibre',async()=>{
 const {orthophotoRequest,renderOrthophoto}=await import('../terrain-map.mjs'),point=[15.11439,49.66159],request=orthophotoRequest(point,1000,512),u=new URL(request.url),box=u.searchParams.get('bbox').split(',').map(Number);
 assert.equal(u.searchParams.get('bboxSR'),'3857');assert.equal(u.searchParams.get('size'),'512,512');assert.ok(Math.abs((box[2]-box[0])-(box[3]-box[1]))<1e-7);const uv=terrainMapUV(point,request.bounds);assert.ok(Math.abs(uv[0]-.5)<1e-10&&Math.abs(uv[1]-.5)<1e-10);
 const env=setup();let closed=0,requested;const result=await renderOrthophoto({origin:point,radius:1000,size:512,signal:new AbortController().signal,documentRef:env.dom.window.document,fetchImpl:async url=>{requested=url;return {ok:true,headers:new Headers({'content-type':'image/jpeg'}),blob:async()=>new Blob()};},decode:async()=>({width:512,height:512,close(){closed++;}})});
 assert.equal(requested,request.url);assert.deepEqual(result.bounds,request.bounds);assert.equal(result.canvas.width,512);assert.equal(closed,1);assert.equal(env.copied,1);env.dom.window.close();
});
test('orthophoto HTTP and non-image service errors are not accepted as a landscape',async()=>{
 const {renderOrthophoto}=await import('../terrain-map.mjs'),env=setup(),base={origin,radius:1000,signal:new AbortController().signal,documentRef:env.dom.window.document,decode(){throw Error('must not decode');}};
 await assert.rejects(renderOrthophoto({...base,fetchImpl:async()=>({ok:false,status:503})}),/HTTP 503/);
 await assert.rejects(renderOrthophoto({...base,fetchImpl:async()=>({ok:true,headers:new Headers({'content-type':'application/json'})})}),/obrazová data/);env.dom.window.close();
});
test('aborted orthophoto exports stop and decoded images are closed even on a wrong size',async()=>{
 const {renderOrthophoto}=await import('../terrain-map.mjs'),env=setup(),controller=new AbortController();controller.abort();let closed=0;
 const opts={origin,radius:1000,documentRef:env.dom.window.document,fetchImpl:async(_url,{signal})=>{signal.throwIfAborted();return {ok:true,headers:new Headers({'content-type':'image/jpeg'}),blob:async()=>new Blob()};},decode:async()=>({width:1,height:1,close(){closed++;}})};
 await assert.rejects(renderOrthophoto({...opts,signal:controller.signal}),{name:'AbortError'});await assert.rejects(renderOrthophoto({...opts,signal:new AbortController().signal}),/rozměr/);assert.equal(closed,1);env.dom.window.close();
});

test('local map renderer captures building and landcover vectors before removing its GPU owner',async()=>{const env=setup(),calls=[];env.MapMock.prototype.querySourceFeatures=function(source,options){calls.push([source,options.sourceLayer]);return [{id:1,sourceLayer:options.sourceLayer,geometry:{type:'Polygon',coordinates:[]},properties:{}}];};const result=await renderTerrainMap({origin,radius:2000,style:{version:8,sources:{},layers:[]},signal:new AbortController().signal,MapClass:env.MapMock,documentRef:env.dom.window.document,collectFeatures:true});assert.deepEqual(calls,[['openmaptiles','building'],['openmaptiles','landcover']]);assert.equal(result.features.length,2);assert.equal(env.removed,1);env.dom.window.close();});
