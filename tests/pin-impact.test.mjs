import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {initPinUI} from '../pin-ui.mjs';
test('landscape comparison offers current, future and split views without changing the observer',()=>{
 const dom=new JSDOM('<form id="search"></form>'),old=globalThis.document;globalThis.document=dom.window.document;
 try{const observer=[14.82,50.29],state={rangeKm:40,observer,lookHeading:320,fov:55},calls=[];
 initPinUI({state,data:{},compareView:k=>calls.push(k)});
 for(const b of document.querySelectorAll('[data-impact]'))b.click();
 assert.deepEqual(calls,['before','after','split']);assert.deepEqual(state.observer,observer);assert.equal(state.lookHeading,320);assert.equal(state.fov,55);
 assert.match(document.querySelector('#pin-panel').textContent,/nemají prostorový objem/);
 }finally{globalThis.document=old;dom.window.close();}
});

test('graphics selector invokes a style change without relocating the observer',()=>{const dom=new JSDOM('<form id="search"></form>'),old=globalThis.document;globalThis.document=dom.window.document;try{const state={rangeKm:40,observer:[14.82,50.29],visualStyle:'ortho'};let changed;initPinUI({state,data:{},changeStyle:s=>changed=s});const select=document.getElementById('pin-graphics');select.value='illustrated';select.dispatchEvent(new dom.window.Event('change'));assert.equal(changed,'illustrated');assert.deepEqual(state.observer,[14.82,50.29]);}finally{globalThis.document=old;dom.window.close();}});
