import assert from 'node:assert/strict';
import {frameAt} from '../src/conversionSequence.js';
assert.equal(frameAt(.3).sphere,false);
assert.equal(frameAt(1.5).plaque,false);
for(let t=0;t<=2.5;t+=.01){assert.equal(frameAt(t).curve,0);assert(frameAt(t).lines.every(x=>x===0));}
for(let t=0;t<4.8;t+=.01)assert.equal(frameAt(t).plaque,false);
assert.equal(frameAt(3.5).lines.filter(x=>x>0).length,13);
assert(frameAt(5.5).lines.every(x=>x===1));
assert(frameAt(5.5).count>0 && frameAt(5.5).count<1);
assert.equal(frameAt(6.3).count,1);
assert.equal(frameAt(30).curve,1);
assert.equal(frameAt(30).sphere,true);
assert.equal(frameAt(30).card,1);
console.log('Conversion timeline gates and persistent final state passed.');
